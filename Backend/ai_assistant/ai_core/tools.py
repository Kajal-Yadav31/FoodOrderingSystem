from django.db.models import Avg
from foodordering.models import Food, Review, Order, Wishlist
from foodordering.serializers import CartOrderSerializer, FoodSerializer


def search_food(action="search", query=None, max_price=None, min_price=None, category=None, food_id=None, limit=10):

    if action in ["details", "reviews"]:
        if food_id is None:
            return {
                "error": "food_id is required for this action."
            }

        if not isinstance(food_id, int):
            return {
                "error": "food_id must be a numeric food ID."
            }

    if action == 'search':
        foods = Food.objects.filter(is_available=True).annotate(average_rating=Avg("review__rating"))

        if query:
            foods = foods.filter(item_name__icontains=query)
        if max_price is not None:
            foods = foods.filter(item_price__lte=max_price)
        if min_price is not None:
            foods = foods.filter(item_price__gte=min_price)
        if category:
            foods = foods.filter(category__category_name__icontains=category)
        return list(
            foods.values("id", "item_name", "item_price", "item_description", "image", "is_available", "category__category_name", "average_rating")[:limit]
        )

    if action == 'details':
        food = Food.objects.filter(id=food_id).annotate(average_rating=Avg("review__rating")).values(
            "id", "item_name", "item_price", "item_description", "image", "is_available", "category__category_name", "average_rating"
        ).first()
        if not food:
            return {"error": "Food not found"}
        return food

    if action == 'reviews':
        reviews = Review.objects.filter(food_id=food_id).select_related("user")
        rating = reviews.aggregate(average=Avg("rating"))["average"] or 0
        return {
            "average_rating": round(rating, 1),
            "reviews" : list( reviews.values( "user__first_name", "rating",  "comment" )[:10]  )
        }
    
    return {"error": "Invalid action"}



def cart(action="get", user_id=None, food_id=None, quantity=None, order_id=None):

    if action == "get":
        orders = Order.objects.filter(user_id=user_id, is_order_placed=False).select_related("food")
        serializer = CartOrderSerializer(orders, many=True)
        return {"items": serializer.data, "total_items": sum(order.quantity for order in orders)}

    if action == "add":
        if quantity is None or quantity < 1:
            return {"success": False, "error": "Quantity must be at least 1."}
        try:
            food = Food.objects.get(id=food_id, is_available=True)
            order, created = Order.objects.get_or_create(user_id=user_id, food=food, is_order_placed=False, defaults={"quantity": quantity})
            if not created:
                order.quantity += quantity
                order.save(update_fields=["quantity"])
            return{
                "success": True,
                "message": f"{food.item_name} added to cart",
                "food_id": food.id,
                "food_name": food.item_name,
                "quantity": order.quantity
            }
        except Food.DoesNotExist:
            return {
                "success": False,
                "error": "Food item not found or unavailable."
            }

    if action == "update":
        if quantity is None or quantity < 1:
            return {"success": False, "error": "Quantity must be at least 1."}
        try:
            order = Order.objects.get(id=order_id, user_id=user_id, is_order_placed=False)
            order.quantity = quantity
            order.save(update_fields=["quantity"])
            return{
                "success": True,
                "message": f"{order.food.item_name} quantity updated",
                "food_name": order.food.item_name,
                "quantity": order.quantity
            }
        except Order.DoesNotExist:
            return {
                "success": False,
                "error": "Cart item not found or unavailable."
            }

    if action == "remove":
        try: 
            order = Order.objects.get(id=order_id, user_id=user_id, is_order_placed=False)
            food_name = order.food.item_name
            order.delete()
            return {
                "success": True,
                "message": f"{food_name} removed from cart.",
                "food_name" : food_name
            }
        except Order.DoesNotExist:
            return {"success": False, "error": "Cart item not found."}
        
    return{ "success": False, "error": "Invalid cart action." }



def wishlist(action="get", user_id=None, food_id=None):

    if action == "get":
        wishlist_items = (
            Wishlist.objects.filter(user_id=user_id).select_related("food").order_by("-added_on")
        )
        foods = [item.food for item in wishlist_items]

        serializer = FoodSerializer(foods, many=True)
        return {"items": serializer.data, "total_items": len(foods)}
    

    if action == "add":
        try:
            food = Food.objects.get(id=food_id, is_available=True)
            item, created = Wishlist.objects.get_or_create(user_id=user_id, food=food)
            if not created:
                return {
                    "success": False, 
                    "message": f"{food.item_name} is already in your wishlist.",
                    "food_id": food.id,
                    "food_name": food.item_name
                }
            return {
                "success": True, 
                "message": f"{food.item_name} added in your wishlist.",
                "food_id": food.id,
                "food_name": food.item_name
            }
        except Food.DoesNotExist:
            return {"success": False, "error": "Food item not found or unavailable."}


    if action == "remove":
        try:
            item = Wishlist.objects.get(user_id=user_id, food_id=food_id)
            food_name = item.food.item_name
            item.delete()
            return {
                "success": True, 
                "message": f"{food_name} removed from your wishlist.",
                "food_id": food_id,
                "food_name": food_name
            }
        except Wishlist.DoesNotExist:
            return {"success": False, "error": "Food item not is your wishlist."}
        
    return{ "success": False, "error": "Invalid wishlist action."}
        
