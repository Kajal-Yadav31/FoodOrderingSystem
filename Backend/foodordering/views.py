from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.decorators import parser_classes
from django.contrib.auth import authenticate
from rest_framework.response import Response
from rest_framework import status
from .models import *
from .serializers import *
from rest_framework.parsers import MultiPartParser, FormParser
import random
from django.shortcuts import get_object_or_404

# Create your views here.
class AdminLoginAPI(APIView):
    def post(self, request):
        username = request.data.get('username')
        password = request.data.get('password')

        user = authenticate(username=username, password=password)

        if user is not None and user.is_staff:
            return Response({"message":"Login Successful", "username":username}, status=status.HTTP_200_OK)
        return Response({"message":"Invalid Credentials"}, status=status.HTTP_401_UNAUTHORIZED)


class AddCategory(APIView):
    def post(self, request):
        category_name = request.data.get('category_name')

        if not category_name:
            return Response(
                {"message": "Category name is required"},
                status=status.HTTP_400_BAD_REQUEST
            )

        Category.objects.create(category_name=category_name)

        return Response({"message":"Category Added Successfully", }, status=status.HTTP_201_CREATED)
    
    def get(self, request):
        categories = Category.objects.all()
        serializers = CategorySerializer(categories, many=True)

        return Response(serializers.data, status=status.HTTP_200_OK)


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
    

from django.contrib.auth.hashers import make_password, check_password

class RegisterUser(APIView):
    def post(self, request):
        first_name = request.data.get('first_name')
        last_name = request.data.get('last_name')
        email = request.data.get('email')
        password = request.data.get('password')

        if User.objects.filter(email=email).exists():
            return Response({"message": "Email already registered"}, status=status.HTTP_400_BAD_REQUEST)
        
        User.objects.create(first_name=first_name, last_name=last_name, email=email, password=make_password(password))
        return Response({"message": "User Registered successfully"}, status=status.HTTP_201_CREATED)
    

class LoginUser(APIView):
    def post(self, request):
        email = request.data.get('email')
        password = request.data.get('password')

        try:
            user = User.objects.get(email=email)

            if check_password(password, user.password):
                return Response({"message": "Login successfully!", "userId":user.id, "userName":f"{user.first_name} {user.last_name}"}, status=status.HTTP_200_OK)
            else:
                return Response({"message": "Invalid Credentials"}, status=status.HTTP_401_UNAUTHORIZED)
        except User.DoesNotExist:           
            return Response({"message": "Invalid Credentials"}, status=status.HTTP_401_UNAUTHORIZED)


class FoodDetail(APIView):
    def get(self, request, id):
        food = get_object_or_404(Food, id=id)
        serializer = FoodSerializer(food)
        return Response(serializer.data, status=status.HTTP_200_OK)
    

class AddToCart(APIView):
    def post(self, request):
        user_id = request.data.get('userId')
        food_id = request.data.get('foodId')
        try:
            user = User.objects.get(id=user_id)
            food = Food.objects.get(id=food_id)

            
            order, created = Order.objects.get_or_create(
                user=user,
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
    def get(self, request, user_id):
        orders = Order.objects.filter(user_id=user_id, is_order_placed=False).select_related('food')
        serializer = CartOrderSerializer(orders, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)
    

class UpdateCartQuantity(APIView):
    def put(self, request):
        order_id = request.data.get('orderId')
        quantity = request.data.get('quantity')
        try:
            order = Order.objects.get(id=order_id, is_order_placed=False)
            order.quantity = quantity
            order.save()

            return Response({"message": "Quantity updated successfully"}, status=status.HTTP_200_OK)
        except:           
            return Response({"message": "Something went wrong!"}, status=status.HTTP_404_NOT_FOUND)
        
class DeleteCartItem(APIView):
    def delete(self, request, id):
        try:
            order = Order.objects.get(id=id, is_order_placed=False)
            order.delete()

            return Response({"message": "Item deleted from Cart"}, status=status.HTTP_200_OK)
        except Exception as e:
            print(e)           
            return Response({"message": "Something went wrong!"}, status=status.HTTP_404_NOT_FOUND)
        

def make_unique_order_number():
    while True:
        num = str(random.randint(100000000,999999999))
        if not OrderAddress.objects.filter(order_number=num).exists():
            return num

class PlaceOrder(APIView):
    def post(self, request):
        user_id = request.data.get('userId')
        full_name = request.data.get('fullName')
        phone_number = request.data.get('phone')
        address = request.data.get('address')
        payment_mode = request.data.get('paymentMode')
        card_number = request.data.get('cardNumber')
        card_holder = request.data.get('cardHolder')
        expiry = request.data.get('expiry')
        cvv = request.data.get('cvv')

        try:            
            orders = Order.objects.filter(user_id=user_id, is_order_placed=False)

            if not orders.exists():
                return Response({"message":"Cart is empty"}, status=status.HTTP_400_BAD_REQUEST)
            
            order_number = make_unique_order_number()

            orders.update(order_number=order_number, is_order_placed=True, full_name=full_name,phone_number=phone_number,delivery_address=address)

            OrderAddress.objects.create(
                user_id = user_id,
                order_number = order_number,
                address = address,
            )

            PaymentDetail.objects.create(
                user_id = user_id,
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
    def get(self, request, user_id):
        orders = OrderAddress.objects.filter(user_id=user_id).order_by('-id')
        serializer = MyOrdersListSerializers(orders, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK) 
        

class OrderByOrderNumber(APIView):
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




        
