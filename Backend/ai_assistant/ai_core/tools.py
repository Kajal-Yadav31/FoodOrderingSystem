from collections import defaultdict
from django.db import transaction
from django.utils import timezone
from django.db.models import Avg, Q
from foodordering.models import Food, Review, Wishlist, Order, OrderAddress, FoodTracking
from decimal import Decimal, InvalidOperation
from foodordering.serializers import CartOrderSerializer, FoodSerializer
from .rag import search_knowledge_base as rag_search


def search_food(action="search", query=None, max_price=None, min_price=None, category=None, food_type=None, food_id=None, limit=10):

    allowed_actions = ["search", "cheapest", "expensive", "details", "reviews"]

    if action not in allowed_actions:
        return {"status": "error", "message": "Unsupported food search action.", "foods": [],}

    try:
        if isinstance(limit, bool):
            raise ValueError
        limit = int(limit)
    except (TypeError, ValueError):
        limit = 10

    limit = max(1, min(limit, 20))

    if food_type not in (None, "veg", "non_veg"):
        return { "status": "error", "message": "food_type must be 'veg' or 'non_veg'", "foods": [] }

    try:
        if max_price is not None:
            max_price = Decimal(str(max_price))

        if min_price is not None:
            min_price = Decimal(str(min_price))

        for price in (min_price, max_price):
            if price is not None and (not price.is_finite() or price < 0):
                raise InvalidOperation
    
        if (min_price is not None and max_price is not None and min_price > max_price):
            return {"status": "error", "message":"min_price cannot exceed max_price.", "foods": []}     
    except (InvalidOperation, TypeError, ValueError):
            return { "status": "error", "message":"Please provide valid, non-negative prices.", "foods": []}


    if action in ("details", "reviews"):
        if isinstance(food_id, bool) or not isinstance(food_id, int):
            return { "status": "error", "message":"A valid numeric food_id is required", "foods": []}
        food_exists = Food.objects.filter(id=food_id).exists()

        if not food_exists:
            return { "status": "not_found", "message":"This food item does not exist on the menu", "foods": []}

    if action == "reviews":
        reviews = Review.objects.filter(food_id=food_id)
        average_rating = reviews.aggregate(average=Avg("rating"))["average"] or 0

        review_data = list(reviews.order_by("-created_at").values("user__first_name", "rating", "comment")[:limit])

        return {"status": "ok", "food_id": food_id, "average_rating": round(average_rating, 1), "reviews": review_data, "foods": [],}

    if action == "details":
        food = (
            Food.objects.filter(id=food_id).annotate(average_rating=Avg("review__rating")).values("id", "item_name", "item_price", "item_description", "image", "is_available", "item_quantity", "food_type", "category__category_name", "average_rating",).first()
        )
        if not food["is_available"] or food["item_quantity"] <= 0:
            return { "status": "out_of_stock", "message":"This food exists but is currently unavailable", "foods": [food],}
        
        return { "status": "ok", "message": "Food details found.", "foods": [food],}

    candidate_foods = Food.objects.annotate(average_rating=Avg("review__rating"))

    if query:
        candidate_foods = candidate_foods.filter(
            Q(item_name__icontains=query) | Q(item_description__icontains=query) | Q(category__category_name__icontains=query)
        )

    if category:
        candidate_foods = candidate_foods.filter( category__category_name__icontains=category )

    if food_type:
        candidate_foods = candidate_foods.filter(food_type=food_type)

    if not candidate_foods.exists():
        return { "status": "not_found", "message":"No matching food was found on the current menu", "foods": []}

    matching_foods = candidate_foods

    if min_price is not None:
        matching_foods = matching_foods.filter(item_price__gte=min_price)

    if max_price is not None:
        matching_foods = matching_foods.filter(item_price__lte=max_price)

    if not matching_foods.exists():
        return { "status": "no_filter_match", "message":"Food exists, but none matches the requested price range.", "foods": []}

    available_foods = matching_foods.filter(is_available=True, item_quantity__gt=0)

    if not available_foods.exists():
        unavailable = list(
            matching_foods.order_by("item_name").values("id", "item_name", "item_price","is_available", "item_quantity", "food_type", "category__category_name",)[:limit]
        )
        return { "status": "out_of_stock", "message":"Matching food exists, but it is unavailable or out of stock", "foods": unavailable,}

    if action == "cheapest":
        available_foods = available_foods.order_by("item_price", "item_name")

    elif action == "expensive":
        available_foods = available_foods.order_by("-item_price", "item_name")
    else:
        available_foods = available_foods.order_by("item_name")

    results = list(
        available_foods.values("id", "item_name", "item_price", "item_description", "image", "is_available", "item_quantity", "food_type", "category__category_name", "average_rating",)[:limit]
    )

    return { "status": "ok", "message":"Matching available food found", "foods": results ,}
        


def cart(action="get", user=None, food_id=None, quantity=None, order_id=None):

    if user is None or not getattr(user, "is_authenticated", False):
        return {
            "success": False,
            "error": "Authentication is required.",
        }

    if action not in {"get", "add", "update", "remove"}:
        return {"success": False, "error": "Invalid cart action."}

    if action in {"add", "update"}:
        if ( isinstance(quantity, bool) or not isinstance(quantity, int) or quantity < 1 ):
            return {"success": False, "error": "Quantity must be a positive integer."}
        
    if action == "get":
        orders = list(Order.objects.filter(user=user, is_order_placed=False).select_related("food"))
        serializer = CartOrderSerializer(orders, many=True)
        item_count = len(orders)
        total_quantity = sum(order.quantity for order in orders)
        cart_total = sum((order.food.item_price * order.quantity for order in orders), Decimal("0.00"))
        return {"success": True, "items": serializer.data, "item_count": item_count, "total_quantity": total_quantity, "cart_total": str(cart_total),}


    if action == "add":
        if isinstance(food_id, bool) or not isinstance(food_id, int): 
            return {"success": False,"error": "A valid food ID is required"}

        try:
            food = Food.objects.get(id=food_id)
        except Food.DoesNotExist:
            return {"success": False, "error": "Food item not found"}

        if not food.is_available or food.item_quantity <= 0:
            return { "success": False, "error": f"{food.item_name} is currently unavailable"}
        
        order = Order.objects.filter(user=user, food=food, is_order_placed=False).first()

        existing_quantity = order.quantity if order else 0
        new_quantity = existing_quantity + quantity

        if new_quantity > food.item_quantity:
            return {
                "success": False,
                "error": "Not enough stock for the requested quantity.",
                "food_name": food.item_name,
                "available_stock": food.item_quantity,
                "already_in_cart": existing_quantity,
                "requested_quantity": quantity,
            }

        if order:
            order.quantity = new_quantity
            order.save(update_fields=["quantity"])
        else:
            order = Order.objects.create(user=user, food=food, quantity=quantity, is_order_placed=False) 
      
        return{
            "success": True,
            "message": f"{food.item_name} added to cart",
            "food_id": food.id,
            "food_name": food.item_name,
            "quantity": order.quantity
        }
    

    if action == "update":
        if isinstance(order_id, bool) or not isinstance(order_id, int):
            return { "success": False, "error": "A valid cart item ID is required." }
        try:
            order = Order.objects.select_related("food").get( id=order_id, user=user, is_order_placed=False  )
        except Order.DoesNotExist:
            return {"success": False, "error": "Cart item not found." }

        food = order.food

        if not food.is_available or food.item_quantity <= 0:
            return {
                "success": False,
                "error": f"{food.item_name} is currently unavailable."
            }

        if quantity > food.item_quantity:
            return {
                "success": False,
                "error": "Requested quantity exceeds available stock.",
                "food_name": food.item_name,
                "available_stock": food.item_quantity,
            }

        order.quantity = quantity
        order.save(update_fields=["quantity"])

        return {
            "success": True,
            "message": f"{food.item_name} quantity updated.",
            "food_name": food.item_name,
            "quantity": order.quantity,
        }

   
    if action == "remove":
        if isinstance(order_id, bool) or not isinstance(order_id, int):
            return {
                "success": False,
                "error": "A valid cart item ID is required."
            }

        try:
            order = Order.objects.select_related("food").get(
                id=order_id,
                user=user,
                is_order_placed=False
            )
        except Order.DoesNotExist:
            return {
                "success": False,
                "error": "Cart item not found."
            }

        food_name = order.food.item_name
        order.delete()

        return {
            "success": True,
            "message": f"{food_name} removed from cart.",
            "food_name": food_name,
        }



def wishlist(action="get", user=None, food_id=None):

    if user is None or not getattr(user, "is_authenticated", False):
        return {
            "success": False,
            "error": "Authentication is required.",
        }
    
    if action not in {"get", "add", "remove"}:
        return {"success": False, "error": "Invalid wishlist action."}

    if action == "get":
        wishlist_items = (
            Wishlist.objects.filter(user=user).select_related("food").order_by("-added_on")
        )
        foods = [item.food for item in wishlist_items]
        serializer = FoodSerializer(foods, many=True)

        return {"success": True, "items": serializer.data, "total_items": len(foods)}

    if isinstance(food_id, bool) or not isinstance(food_id, int):
        return {"success": False, "error": "A valid food ID is required."}

    if action == "add":
        try:
            food = Food.objects.get(id=food_id)
        except Food.DoesNotExist:
            return {"success": False, "error": "Food item not found."}
        item, created = Wishlist.objects.get_or_create(user=user, food=food)
        if not created:
            return {
                "success": True, 
                "already_exists": True,
                "message": f"{food.item_name} is already in your wishlist.",
                "food_id": food.id,
                "food_name": food.item_name
            }
        return {
            "success": True, 
            "already_exists": False,
            "message": f"{food.item_name} added in your wishlist.",
            "food_id": food.id,
            "food_name": food.item_name
        }
       
    if action == "remove":
        try:
            item = Wishlist.objects.get(user=user, food_id=food_id)
        except Wishlist.DoesNotExist:
            return {"success": False, "error": "Food item not in your wishlist."}
                
        food_name = item.food.item_name
        item.delete()
        return {
            "success": True, 
            "message": f"{food_name} removed from your wishlist.",
            "food_id": food_id,
            "food_name": food_name
        }
        
 

def order(action, user=None, order_number=None, limit=10):
    print("ORDER FUNCTION HIT")
    print("USER:", repr(user))
    print("USER TYPE:", type(user))
    print("USER PK:", getattr(user, "pk", None))
    print("IS AUTHENTICATED:", getattr(user, "is_authenticated", None))

    allowed_actions = {"get_order_history", "get_order_details", "track_order", "cancel_order"}
    
    if action not in allowed_actions:
        return {"status": "error", "message": "Unsupported order action."}

    if user is None or not getattr(user, "is_authenticated", False):
        return {
            "status": "error",
            "message": "Authentication is required.",
        }

    if action == "get_order_history":
        try:
            if isinstance(limit, bool):
                raise ValueError
            limit = int(limit)
        except (TypeError, ValueError, OverflowError):
            limit = 10
        limit = max(1, min(limit, 20))

        order_addresses = list(OrderAddress.objects.filter(user=user).order_by("-order_time", "-id")[:limit])

        if not order_addresses:
            return { "status": "ok", "message": "You don't have any order yet.", "orders": []}

        order_numbers = [address.order_number for address in order_addresses if address.order_number]

        food_rows = ( Order.objects.filter(user=user, order_number__in=order_numbers, is_order_placed=True).select_related("food").order_by("id"))

        foods_by_order = defaultdict(list)

        for item in food_rows:
            foods_by_order[item.order_number].append({
                "food_id": item.food_id,
                "food_name": item.food.item_name,
                "quantity": item.quantity,
                "price": str(item.food.item_price),
                "total_price": str(item.food.item_price * item.quantity)
            })

        order_data = []
        for address in order_addresses:
            order_data.append({
                "order_number": address.order_number,
                "order_time": ( address.order_time.isoformat() if address.order_time else None),
                "status": ( address.order_final_status or "Waiting for Restaurant confirmation"),
                "items": foods_by_order.get(address.order_number, [])
            })

        return { "status": "ok", "message": "Order history retrieved successfully.", "orders": order_data}

    if (not isinstance(order_number, str) or not order_number.strip()):
        return { "status": "error", "message": "Please provide a valid order number"}

    order_number = order_number.strip()


    if action == "cancel_order":

        with transaction.atomic():
            try:
                address = ( OrderAddress.objects.select_for_update().get( user=user, order_number=order_number,))
            except OrderAddress.DoesNotExist:
                return {"status": "not_found", "message": "Order not found.", }
            except OrderAddress.MultipleObjectsReturned:
                return {"status": "error", "message": "Order data is ambiguous.Please contact support."}

            current_status = address.order_final_status

            if current_status == "Order Cancelled":
                return { "status": "error", "message": "This order is already cancelled.", "order_number": order_number, "order_status": current_status, }

            if current_status == "Food Delivered":
                return { "status": "error", "message": "Delivered orders cannot be cancelled.", "order_number": order_number, "order_status": current_status, }

            sample_order = (Order.objects.filter(user=user, order_number=order_number, is_order_placed=True,).order_by("id").first())

            if sample_order is None:
                return {"status": "not_found","message": "No placed food items were found for this order."}

            FoodTracking.objects.create(order=sample_order,remark="Order cancelled by user",status="Order Cancelled",order_cancelled_by_user=True,)

            address.order_final_status = "Order Cancelled"
            address.save(update_fields=["order_final_status"])

        return {"status": "ok", "message": "Order cancelled successfully.", "order_number": order_number, "order_status": "Order Cancelled", }

    try:
        address = ( OrderAddress.objects.get(user=user,order_number=order_number,))
    except OrderAddress.DoesNotExist:
        return {"status": "not_found", "message": "Order not found.",}

    except OrderAddress.MultipleObjectsReturned:
        return { "status": "error", "message": "Order data is ambiguous. Please contact support."}


    if action == "get_order_details":

        food_rows = list(Order.objects.filter(user=user,order_number=order_number,is_order_placed=True,).select_related("food").order_by("id"))

        if not food_rows:
            return {"status": "not_found","message": "No placed food items were found for this order."}

        items = []
        grand_total = Decimal("0.00")

        for item in food_rows:
            unit_price = item.food.item_price
            total_price = unit_price * item.quantity

            grand_total += total_price

            items.append({
                "food_id": item.food_id,
                "food_name": item.food.item_name,
                "quantity": item.quantity,
                "price": str(unit_price),
                "total_price": str(total_price),
            })

        return {
            "status": "ok",
            "message": "Order details retrieved successfully.",
            "order": {
                "order_number": address.order_number,
                "order_time": (
                    address.order_time.isoformat()
                    if address.order_time else None
                ),
                "status": (
                    address.order_final_status
                    or "Waiting for Restaurant confirmation"
                ),
                "delivery_address": address.address,
                "items": items,
                "grand_total": str(grand_total),
            },
        }


    if action == "track_order":

        has_placed_items = Order.objects.filter(user=user,order_number=order_number,is_order_placed=True,).exists()

        if not has_placed_items:
            return {"status": "not_found","message": "No placed food items were found for this order." }

        tracking_entries = (FoodTracking.objects.filter(order__user=user,order__order_number=order_number,order__is_order_placed=True,).order_by("status_time", "id"))

        tracking_data = [
            {
                "status": entry.status,
                "remark": entry.remark,
                "status_time": (
                    entry.status_time.isoformat()
                    if entry.status_time else None
                ),
                "cancelled_by_user": (
                    entry.order_cancelled_by_user
                ),
            }
            for entry in tracking_entries
        ]

        return {
            "status": "ok",
            "message": "Order tracking retrieved successfully.",
            "order_number": order_number,
            "current_status": (
                address.order_final_status
                or "Waiting for Restaurant confirmation"
            ),
            "tracking": tracking_data,
        }

    return {
        "status": "error",
        "message": "Unable to process this order action.",
    }


def search_knowledge_base(query):
    result = rag_search(query)
    return {"result": result}