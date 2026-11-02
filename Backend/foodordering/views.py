from django.shortcuts import render, get_object_or_404
from rest_framework.views import APIView
from rest_framework.decorators import parser_classes
from django.contrib.auth import authenticate, login
from rest_framework.response import Response
from rest_framework import status
from accounts.models import *
from accounts.serializers import *
from .models import *
from .serializers import *
from rest_framework.parsers import MultiPartParser, FormParser
import random
from django.conf import settings
from django.contrib.auth.hashers import make_password, check_password
from rest_framework.permissions import IsAuthenticated, AllowAny

# Create your views here.
class AdminLoginAPI(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        email = request.data.get('email')
        password = request.data.get('password')

        if not email or not password:
            return Response({"message": "Email and password are required."}, status=status.HTTP_400_BAD_REQUEST)

        user = authenticate(email=email, password=password)

        if user is not None and user.is_staff:
            login(request, user)
            return Response({"message":"Login Successful", "email":email}, status=status.HTTP_200_OK)
        return Response({"message":"Invalid Credentials"}, status=status.HTTP_401_UNAUTHORIZED)
    

class ListUsers(APIView):
    def get(self, request):
        users = User.objects.all().order_by('-id')
        serializer = UserSerializer(users, many=True)

        return Response(serializer.data, status=status.HTTP_200_OK)
    
    
class DeleteUsers(APIView):
    def delete(self, request, id):
        try:
            user = User.objects.get(id=id)

        except User.DoesNotExist:
            return Response(
                {"error": "User not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        user.delete()

        return Response(
            {"message": "User deleted successfully!"},
            status=status.HTTP_200_OK
        )


class AddCategory(APIView):
    def post(self, request):
        category_name = request.data.get('category_name')

        if not category_name:
            return Response(
                {"message": "Category name is required"},
                status=status.HTTP_400_BAD_REQUEST
            )

        Category.objects.create(category_name=category_name)

        return Response({"message":"Category Added Successfully"}, status=status.HTTP_201_CREATED)
    
    def get(self, request):
        categories = Category.objects.all()
        serializers = CategorySerializer(categories, many=True)

        return Response(serializers.data, status=status.HTTP_200_OK)
    

class CategoryDetail(APIView):
    def get_object(self, id):
        try: 
            return Category.objects.get(id=id)
        except Category.DoesNotExist:
             return None
        
    def get(self, request, id):
        category = self.get_object(id)

        if not category:
            return Response({"error": "Category Not Found!"}, status=status.HTTP_404_NOT_FOUND)
        serializer = CategorySerializer(category)
        return Response(serializer.data)

    def put(self, request, id):
        category = self.get_object(id)

        if not category:
            return Response({"error": "Category Not Found!"}, status=status.HTTP_404_NOT_FOUND)
        serializer = CategorySerializer(category, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({
        "message": "Category Updated Successfully",
        "data": serializer.data
    })
        return Response(serializer.errors)
    
    def delete(self, request, id):
        category = self.get_object(id)

        if not category:
            return Response({"error": "Category Not Found!"}, status=status.HTTP_404_NOT_FOUND)
        
        category.delete()

        return Response({"message":"Category Deleted Successfully!!"},status=status.HTTP_200_OK)
    

@parser_classes([MultiPartParser, FormParser])   
class AddFoodItem(APIView):
    def post(self, request):
        serializer = FoodSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({"message": "Food item has been added"}, status=status.HTTP_201_CREATED)

        return Response({"message":"Something went wrong"},status=status.HTTP_400_BAD_REQUEST)
    
    
    def get(self, request):
        foods = Food.objects.all()
        serializers = FoodSerializer(foods, many=True)

        return Response(serializers.data, status=status.HTTP_200_OK)


@parser_classes([MultiPartParser, FormParser])     
class EditFoodItem(APIView):
    def get_object(self, id):
        try: 
            return Food.objects.get(id=id)
        except Food.DoesNotExist:
             return None
        
    def get(self, request, id):
        food = self.get_object(id)

        if not food:
            return Response({"error": "food Item Not Found!"}, status=status.HTTP_404_NOT_FOUND)
        serializer = FoodSerializer(food)
        return Response(serializer.data)

    def put(self, request, id):
        food = self.get_object(id)
        data = request.data.copy()

        if not food:
            return Response({"error": "food Not Found!"}, status=status.HTTP_404_NOT_FOUND)
        if 'image' not in request.FILES:
            data['image'] = food.image
        if 'is_available' in data:
            data['is_available'] = data['is_available'].lower() == 'true'

        serializer = FoodSerializer(food, data=data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response({
        "message": "Food Item Updated Successfully",
        "data": serializer.data
    })
        return Response(serializer.errors)
    

class DeleteFoodItem(APIView):
    def delete(self, request, id):
        try:
            food = Food.objects.get(id=id)

        except Food.DoesNotExist:
            return Response(
                {"error": "Food item not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        food.delete()

        return Response(
            {"message": "Food deleted successfully!"},
            status=status.HTTP_200_OK
        )



class FoodSearch(APIView):
    def get(self, request):
        query = request.GET.get('q', '').strip()
        foods = Food.objects.filter(item_name__icontains=query)
        serializers = FoodSerializer(foods, many=True)
        return Response(serializers.data, status=status.HTTP_200_OK)
    

class RandomFoodDisplay(APIView):
    def get(self, request):
        foods = list(Food.objects.all())
        random.shuffle(foods)
        limited_foods = foods[0:9]
        serializer = FoodSerializer(limited_foods, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)


class FoodDetail(APIView):
    def get(self, request, id):
        food = get_object_or_404(Food, id=id)
        serializer = FoodSerializer(food)
        return Response(serializer.data, status=status.HTTP_200_OK)
    

class AddToCart(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        food_id = request.data.get('food_id')
        if not food_id:
            return Response({"message": "Food ID is required."},status=status.HTTP_400_BAD_REQUEST)
        try:
            food = get_object_or_404(Food, id=food_id)
            if not food.is_available:
                return Response(
                {"message": "This food is currently unavailable."},
                status=status.HTTP_400_BAD_REQUEST
            )
            order, created = Order.objects.get_or_create(
                user=request.user,
                food=food,
                is_order_placed=False,
                defaults = {'quantity':1}
            )
            if not created:
                order.quantity += 1
                order.save()

            return Response({"message": "Food added to Cart successfully"}, status=status.HTTP_200_OK)
        except:           
            return Response({"message": "Something went wrong!"}, status=status.HTTP_400_BAD_REQUEST)
        

class GetCartItems(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        orders = Order.objects.filter(user=request.user, is_order_placed=False).select_related('food')
        serializer = CartOrderSerializer(orders, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)
    

class UpdateCartQuantity(APIView):
    permission_classes = [IsAuthenticated]

    def put(self, request):
        order_id = request.data.get('orderId')
        quantity = request.data.get('quantity')

        if not order_id or quantity is None:
            return Response(
                {"message": "Order ID and quantity are required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            quantity = int(quantity)

            if quantity < 1:
                return Response(
                    {"message": "Quantity must be at least 1."},
                    status=status.HTTP_400_BAD_REQUEST
                )

        except (TypeError, ValueError):
            return Response(
                {"message": "Please provide a valid quantity."},
                status=status.HTTP_400_BAD_REQUEST
            )

        
        try:
            order = get_object_or_404(Order, id=order_id, user=request.user, is_order_placed=False)
            order.quantity = quantity
            order.save(update_fields=["quantity"])

            return Response({"message": "Quantity updated successfully"}, status=status.HTTP_200_OK)
        except:           
            return Response({"message": "Something went wrong!"}, status=status.HTTP_404_NOT_FOUND)
        
class DeleteCartItem(APIView):
    permission_classes = [IsAuthenticated]

    def delete(self, request, id):
        order = get_object_or_404(Order, id=id, user=request.user, is_order_placed=False)
        order.delete()
        return Response({"message": "Item deleted from cart successfully"}, status=status.HTTP_200_OK)
        

def make_unique_order_number():
    while True:
        num = str(random.randint(100000000,999999999))
        if not OrderAddress.objects.filter(order_number=num).exists():
            return num

class PlaceOrder(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        user = request.user
        full_name = request.data.get('fullName')
        phone_number = request.data.get('phone')
        address = request.data.get('address')
        payment_mode = request.data.get('paymentMode')
        card_number = request.data.get('cardNumber')
        card_holder = request.data.get('cardHolder')
        expiry = request.data.get('expiry')
        cvv = request.data.get('cvv')

        try:            
            orders = Order.objects.filter(user=user, is_order_placed=False)

            if not orders.exists():
                return Response({"message":"Cart is empty"}, status=status.HTTP_400_BAD_REQUEST)
            
            order_number = make_unique_order_number()

            orders.update(order_number=order_number, is_order_placed=True, full_name=full_name,phone_number=phone_number,delivery_address=address)

            OrderAddress.objects.create(
                user = user,
                order_number = order_number,
                address = address,
            )

            PaymentDetail.objects.create(
                user = user,
                order_number = order_number,
                payment_mode = payment_mode,
                card_holder = card_holder if payment_mode == 'online' else None,
                card_number = card_number if payment_mode == 'online' else None,
                expiry_date = expiry if payment_mode == 'online' else None,
                cvv = cvv if payment_mode == 'online' else None,
            )

            return Response({"message": f'Order placed successfully! Order No: {order_number}'}, status=status.HTTP_201_CREATED)
        except Exception as e:
            print(e)           
            return Response({"message": "Something went wrong!"}, status=status.HTTP_400_BAD_REQUEST)
        

class UserOrders(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        orders = OrderAddress.objects.filter(user=request.user).order_by('-id')
        serializer = MyOrdersListSerializers(orders, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK) 
        

class OrderByOrderNumber(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, order_number):
        orders = Order.objects.filter(order_number=order_number, is_order_placed=True).select_related('food')
        serializer = OrderSerializer(orders, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)
    

def get_invoice(request, order_number):
    orders = Order.objects.filter(order_number=order_number, is_order_placed=True).select_related('food')
    address = OrderAddress.objects.get(order_number=order_number)
        
    grand_total = 0
    order_data = []

    for order in orders:
        total_price = order.food.item_price * order.quantity
        grand_total += total_price
        order_data.append({
            'food': order.food,
            'quantity': order.quantity,
            'total_price': total_price
        })

    first_order = orders.first()

    return render(request, 'invoice.html', {
        'order_number': order_number,
        'order_data': order_data,
        'address': address,
        'grand_total': grand_total,
        'first_order': first_order
    })


class GetUserProfile(APIView):
    def get(self, request, user_id):
        user = User.objects.get(id=user_id)
        serializer = UserSerializer(user)
        return Response(serializer.data, status=status.HTTP_200_OK)


class UpdateUserProfile(APIView):
    def put(self, request, user_id):
        user = User.objects.get(id=user_id)
        serializer = UserSerializer(user, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response({"message": "Profile updated successfully"}, status=status.HTTP_200_OK)       
        return Response({"message": "Something went wrong!"}, status=status.HTTP_400_BAD_REQUEST)
    

class ChangePassword(APIView):
    def post(self, request, user_id):
        current_password = request.data.get('current_password')
        new_password = request.data.get('new_password')
        try:
            user = User.objects.get(id=user_id)

        except User.DoesNotExist:
            return Response(
                {"message": "User not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        if not check_password(current_password, user.password):
            return Response({"message": "Current password is incorrect"}, status=status.HTTP_400_BAD_REQUEST)
        
        user.password = make_password(new_password)
        user.save()
        return Response({"message": "Password changed successfully"}, status=status.HTTP_200_OK)
    

class OrderNotConfirmed(APIView):
    def get(self, request):
        orders = OrderAddress.objects.filter(order_final_status__isnull=True).order_by('-order_time')
        serializer = OrderSummarySerializer(orders, many=True)
        return Response(serializer.data)


class OrderConfirmed(APIView):
    def get(self, request):
        orders = OrderAddress.objects.filter(order_final_status="Order Confirmed").order_by('-order_time')
        serializer = OrderSummarySerializer(orders, many=True)
        return Response(serializer.data)
    

class FoodBeingPrepared(APIView):
    def get(self, request):
        orders = OrderAddress.objects.filter(order_final_status="Food being prepared").order_by('-order_time')
        serializer = OrderSummarySerializer(orders, many=True)
        return Response(serializer.data)
    
class FoodPickup(APIView):
    def get(self, request):
        orders = OrderAddress.objects.filter(order_final_status="Food Pickup").order_by('-order_time')
        serializer = OrderSummarySerializer(orders, many=True)
        return Response(serializer.data)
    
class FoodDelivered(APIView):
    def get(self, request):
        orders = OrderAddress.objects.filter(order_final_status="Food Delivered").order_by('-order_time')
        serializer = OrderSummarySerializer(orders, many=True)
        return Response(serializer.data)
    
class OrderCancelled(APIView):
    def get(self, request):
        orders = OrderAddress.objects.filter(order_final_status="Order Cancelled").order_by('-order_time')
        serializer = OrderSummarySerializer(orders, many=True)
        return Response(serializer.data)

class AllOrders(APIView):
    def get(self, request):
        orders = OrderAddress.objects.all().order_by('-order_time')
        serializer = OrderSummarySerializer(orders, many=True)
        return Response(serializer.data)
        

class OrderBetweenDates(APIView):        
    def post(self, request):
        from_date = request.data.get('from_Date')
        to_date = request.data.get('to_date')
        status = request.data.get('status')

        orders = OrderAddress.objects.filter(order_time__date__range=[from_date,to_date])
        if status == 'not_confirmed':
            orders = orders.filter(order_final_status__isnull=True)
        elif status != 'all':
            orders = orders.filter(order_final_status=status)

        serializer = OrderSummarySerializer(orders.order_by('-order_time'), many=True)
        return Response(serializer.data)
    

class ViewOrderDetail(APIView):
    def get(self, request, order_number):
        try:
            order_address = OrderAddress.objects.select_related('user').get(order_number=order_number)

            ordered_food = Order.objects.filter(order_number=order_number).select_related('food')

            tracking = FoodTracking.objects.filter(order__order_number=order_number)

           
        except Exception as e:
            return Response({"message": "Something went wrong!"}, status=status.HTTP_404_NOT_FOUND)

        return Response({
             'order': OrderDetailSerializer(order_address).data,
            'foods': OrderedFoodSerializer(ordered_food, many=True).data,
            'tracking': FoodTrackingSerializer(tracking, many=True).data,
        })


class UpdateOrderStatus(APIView):
    def post(self, request):
        order_number = request.data.get('order_number')
        new_status = request.data.get('status')
        remark = request.data.get('remark')
        try:
            address = OrderAddress.objects.get(order_number=order_number)
            order = Order.objects.filter(order_number=order_number).first()
            if not order:
                return Response({'error':'Order not found'}, status=status.HTTP_404_NOT_FOUND)
            
            FoodTracking.objects.create(order=order, remark=remark, status=new_status, order_cancelled_by_user=False)
            
            address.order_final_status = new_status
            address.save()
            return Response({'message':'Order status updated successfull'})
        
        except OrderAddress.DoesNotExist:
            return Response({'error':'Invalid order number'}, status=status.HTTP_404_NOT_FOUND)
            

class SearchOrders(APIView):
    def get(self, request):
        query = request.GET.get('q', '')
        if query:
            orders = OrderAddress.objects.filter(order_number__icontains=query).order_by('-order_time')
        else:
            orders = []
        serializer = OrderSummarySerializer(orders, many=True)
        return Response(serializer.data)


from django.utils.timezone import now, timedelta, make_aware
from django.db.models import Sum, F, DecimalField
from datetime import datetime

class DashboardMatrics(APIView):
    def get(self, request):
        today = now().date()
        start_week = today - timedelta(days=today.weekday())
        start_month = today.replace(day=1)
        start_year = today.replace(month=1,day=1)
        
        def get_sales_total(start_date=None):
            payments = PaymentDetail.objects.all()

            if start_date:
                aware_start = make_aware(
                    datetime.combine(start_date, datetime.min.time())
                )

                payments = payments.filter(
                    payment_date__gte=aware_start
                )

            paid_orders = payments.values_list(
                "order_number",
                flat=True
            )

            total = (
                Order.objects.filter(order_number__in=paid_orders)
                .annotate(
                    total_price=F("quantity") * F("food__item_price")
                )
                .aggregate(
                    total=Sum("total_price")
                )["total"] or 0
            )
            return total

        data = {
            "total_orders" : OrderAddress.objects.count(),
            "new_orders": OrderAddress.objects.filter(order_final_status__isnull=True).count(),
            "confirmed_orders": OrderAddress.objects.filter(order_final_status="Order Confirmed").count(),
            "food_preparing": OrderAddress.objects.filter(order_final_status="Food being prepared").count(),
            "food_pickup": OrderAddress.objects.filter(order_final_status="Food pickup").count(),
            "food_delivered": OrderAddress.objects.filter(order_final_status="Food Delivered").count(),
            "cancelled_orders": OrderAddress.objects.filter(order_final_status="Order Cancelled").count(),
            "total_users": User.objects.count(),
            "total_categories": Category.objects.count(),
            "total_reviews": Review.objects.count(),
            "total_wishlists": Wishlist.objects.count(),

            "today_sales": get_sales_total(today),
            "week_sales": get_sales_total(start_week),
            "month_sales": get_sales_total(start_month),
            "year_sales": get_sales_total(start_year),
            "total_sales": get_sales_total(),
        }
        return Response(data)


from decimal import Decimal
from collections import defaultdict 
from django.db.models.functions import TruncMonth, Coalesce, TruncWeek

class MonthlySaleSummary(APIView):

    def get(self, request):
        orders = (
            Order.objects.filter(is_order_placed=True).values('order_number')
            .annotate(total_price=Coalesce(Sum(F('quantity') * F('food__item_price'),output_field=DecimalField(max_digits=12, decimal_places=2)), Decimal('0.00')))
            )
        
        order_price_map = {
            o['order_number']:o['total_price'] for o in orders
        }

        addresses = (
            OrderAddress.objects.filter(order_number__in=order_price_map.keys()).annotate(month=TruncMonth('order_time')).values('month', 'order_number')
        )

        month_totals = defaultdict(lambda: Decimal('0.00'))

        for addr in addresses:
            label = addr['month'].strftime('%b')
            month_totals[label] += order_price_map.get(addr['order_number'], Decimal('0.00'))

        result = [{"month":m, "sales":total} for m, total in month_totals.items()]
        return Response(result)
    

class TopSellingFoods(APIView):
    def get(self, request):
        top_foods = (
            Order.objects.filter(is_order_placed=True).values('food__item_name', "food__image")
            .annotate(total_sold=Sum('quantity')).order_by('-total_sold')[:5]
            )  
        data = []

        for item in top_foods:
            data.append({
                "item_name": item["food__item_name"],
                "image": request.build_absolute_uri(
                    settings.MEDIA_URL + str(item["food__image"])
                ),
                "total_sold": item["total_sold"],
            })
     
        return Response(top_foods)


class WeeklySaleSummary(APIView):
    def get(self, request):
        orders = (
            Order.objects.filter(is_order_placed=True).values('order_number')
            .annotate(total_price=Coalesce(Sum(F('quantity') * F('food__item_price'),output_field=DecimalField(max_digits=12, decimal_places=2)), Decimal('0.00')))
            )

        order_price_map = {
            o['order_number']:o['total_price'] for o in orders
        }

        addresses = (
            OrderAddress.objects.filter(order_number__in=order_price_map.keys()).annotate(week=TruncWeek('order_time')).values('week', 'order_number')
        )

        weekly_totals = defaultdict(lambda: Decimal('0.00'))

        for addr in addresses:
            label = addr['week'].strftime('Week %W')
            weekly_totals[label] += order_price_map.get(addr['order_number'], Decimal('0.00'))

        result = [{"week":w, "sales":total} for w, total in weekly_totals.items()]
        return Response(result)


from django.db.models import Count
class WeeklyUserRegisteration(APIView):
    def get(self, request):
        data = (
            User.objects.annotate(week=TruncWeek('reg_date')).values('week').annotate(new_users=Count('id')).order_by('week')
        )
        result = [
            {
                "week":entry["week"].strftime('Week %W'),
                "new_users": entry["new_users"]
            }
            for entry in data
        ]
        return Response(result)


class AddToWishlist(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        food_id = request.data.get('food_id')
        food = get_object_or_404(Food, id=int(food_id))
        item, created = Wishlist.objects.get_or_create(user=request.user, food=food)
        if created:
            return Response({"message":"Added to wishlist", "food_id": food.id}, status=status.HTTP_201_CREATED)
        else:
            return Response({"message":"Already in wishlist", "food_id": food.id},  status=status.HTTP_200_OK)
        

class RemoveToWishlist(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        food_id = request.data.get('food_id')
        
        try:
            deleted_count, _ = Wishlist.objects.filter(user=request.user, food_id=int(food_id)).delete()

            if deleted_count == 0:
                return Response({"message": "Item not found in wishlist"}, status=status.HTTP_404_NOT_FOUND)
            return Response({"message":"Remove to wishlist"}, status=status.HTTP_200_OK)
        except Wishlist.DoesNotExist:
            return Response({"message":"Item not found in wishlist"}, status=status.HTTP_404_NOT_FOUND)
        

class GETWishlist(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        wishlist_items = Wishlist.objects.filter(user=request.user).select_related("food").order_by("-added_on")
        serializer = WishlistSerializer(wishlist_items, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)
    

class TrackOrders(APIView):
    def get(self, request, order_number):
        sample_order = Order.objects.filter(order_number=order_number,is_order_placed=True).first()

        print(sample_order)

        if not sample_order:
            return Response({"message": "Order not found or not yet placed."}, status=status.HTTP_404_NOT_FOUND)
        
        tracking_entries = FoodTracking.objects.filter(order=sample_order)
        print(tracking_entries.count())
        print(tracking_entries)
        serializer = FoodTrackingSerializer(tracking_entries, many=True)
        print(serializer.data)
        return Response(serializer.data)
    

class CancelOrder(APIView):
    def post(self, request, order_number):
        remark = request.data.get('remark')
        address = OrderAddress.objects.get(order_number=order_number)

        sample_order = Order.objects.filter(order_number=order_number).first()
        FoodTracking.objects.create(
            order=sample_order,
            remark=remark,
            status="Order Cancelled",
            order_cancelled_by_user=True
        )
        address.order_final_status = "Order Cancelled"
        address.save()
        return Response({"message":"Order Cancelled successfully"}, status=status.HTTP_200_OK)
    

class AddReview(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, food_id):
        rating = request.data.get("rating")
        comment = request.data.get("comment")

        try:
            rating = int(rating)
        except (TypeError, ValueError):
            return Response(
                {"message": "Rating must be a number from 1 to 5"},
                status=status.HTTP_400_BAD_REQUEST
            )

        if rating < 1 or rating > 5:
            return Response(
                {"message": "Rating must be between 1 and 5"},
                status=status.HTTP_400_BAD_REQUEST
            )

        if not comment or not comment.strip():
            return Response(
                {"message": "Please write a comment"},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            food = Food.objects.get(id=food_id)
        except Food.DoesNotExist:
            return Response(
                {"message": "Food not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        review = Review.objects.create(
            user=request.user,
            food=food,
            rating=rating,
            comment=comment.strip()
        )

        return Response(
            {
                "message": "Review submitted successfully",
                "review_id": review.id
            },
            status=status.HTTP_201_CREATED
        )


class FoodReview(APIView):
    def get(self, request, food_id):
        reviews = Review.objects.filter(food_id=food_id).order_by('-created_at')
        serializer = ReviewSerializer(reviews, many=True)
        return Response(serializer.data)


class ReviewEditDelete(APIView):
    permission_classes = [IsAuthenticated]

    def get_object(self, id):
        try:
            return Review.objects.get(id=id)
        except Review.DoesNotExist:
            return None

    def delete(self, request, id):
        review = self.get_object(id, request.user)

        if review is None:
            return Response({"message": "Review not found"}, status=status.HTTP_404_NOT_FOUND)
        
        review.delete()
        return Response({"message":"Review delete successfully"}, status=status.HTTP_200_OK)

    def put(self, request, id):
        review = self.get_object(id, request.user)

        if review is None:
            return Response({"message": "Review not found"}, status=status.HTTP_404_NOT_FOUND)
        
        serializer = ReviewSerializer(
            review,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():
            serializer.save()
            return Response({"message": "Review Updated successfully"}, status=status.HTTP_200_OK)
        return Response(serializer.error, status=status.HTTP_404_NOT_FOUND)


from django.db.models import Count, Avg
class FoodRatingSummary(APIView):
    def get(self, request, food_id):
        reviews = Review.objects.filter(food_id=food_id)
        rating_summary = reviews.values('rating').annotate(count=Count('rating')).order_by('-rating')
        average = reviews.aggregate(avg=Avg('rating'))['avg'] or 0
        return Response({
            'average' : round(average,1),
            'total_reviews' : reviews.count(),
            'breakdown': {
                entry['rating']: entry['count']
                for entry in rating_summary
            }
        })


class ViewAllReviews(APIView):
    def get(self, request):
        reviews = Review.objects.select_related('user', 'food').order_by('-created_at')
        serializer = ReviewSerializer(reviews, many=True)
        return Response(serializer.data)


class  DeleteReview(APIView):
    def delete(self, request, id):
        try:
            review = Review.objects.get(id=id)
            review.delete()
            return Response({"message":"Review deleted successfully"}, status=status.HTTP_200_OK)
        except Review.DoesNotExist:
            return Response({"message":"Review not found"}, status=status.HTTP_404_NOT_FOUND)