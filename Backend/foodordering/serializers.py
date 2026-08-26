from rest_framework import serializers
from .models import *

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'category_name', 'create_date']


class FoodSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.category_name', read_only=True)
    image = serializers.ImageField(required=False)
    class Meta:
        model = Food
        fields = ['id', 'category', 'category_name', 'item_name', 'item_price', 'item_description', 'image', 'item_quantity', 'is_available']


class CartOrderSerializer(serializers.ModelSerializer):
    food = FoodSerializer()

    class Meta:
        model = Order
        fields = ['id', 'food', 'quantity']


class MyOrdersListSerializers(serializers.ModelSerializer):
    order_final_status = serializers.SerializerMethodField()

    def get_order_final_status(self, obj):
        return obj.order_final_status or "Waiting for Restaurant confirmation"
    
    class Meta:
        model = OrderAddress
        fields = ['order_number', 'order_time', 'order_final_status']


class OrderSerializer(serializers.ModelSerializer):
    food = FoodSerializer()
    payment_mode = serializers.SerializerMethodField()
    order_final_status = serializers.SerializerMethodField()

    class Meta:
        model = Order
        fields = [
            'food',
            'quantity',
            'full_name',
            'phone_number',
            'delivery_address',
            'created_at',
            'status',
            'payment_mode',
            'order_final_status',
        ]
    def get_payment_mode(self, obj):

        payment = PaymentDetail.objects.filter(
            order_number=obj.order_number
        ).first()

        if payment:
            return payment.payment_mode

        return "cod"
    
    def get_order_final_status(self, obj):
        address = OrderAddress.objects.filter(
            order_number=obj.order_number
        ).first()

        if address:
            return address.order_final_status

        return None
    

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'first_name', 'last_name', 'email', 'reg_date']


class OrderSummarySerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderAddress
        fields = ['id', 'order_number', 'order_time']


class OrderDetailSerializer(serializers.ModelSerializer):
    user_first_name = serializers.CharField(source='user.first_name')
    user_last_name = serializers.CharField(source='user.last_name')
    user_email = serializers.CharField(source='user.email')

    mobile = serializers.SerializerMethodField()

    def get_mobile(self, obj):
        first_order = Order.objects.filter(order_number = obj.order_number).first()

        if first_order:
            return first_order.phone_number
        return ""

    class Meta:
        model = OrderAddress
        fields = ['id', 'order_number', 'order_time', 'order_final_status', 'address', 'user_first_name', 'user_last_name', 'user_email', 'mobile']


class OrderedFoodSerializer(serializers.ModelSerializer):
    item_name = serializers.CharField(source='food.item_name')
    item_price = serializers.DecimalField(source='food.item_price', max_digits=10, decimal_places=2)
    image = serializers.ImageField(source='food.image')
    total_price = serializers.SerializerMethodField()

    class Meta:
        model = Order
        fields = ['item_name', 'item_price', 'image', 'quantity', 'image', 'total_price']

    def get_total_price(self, obj):
        return obj.food.item_price * obj.quantity


class FoodTrackingSerializer(serializers.ModelSerializer):

    class Meta:
        model = FoodTracking

        fields = [
            'id',
            'remark',
            'status',
            'status_time',
        ]

class PaymentDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = PaymentDetail

        fields = ['payment_mode', 'payment_date']


class WishlistSerializer(serializers.ModelSerializer):
    item_name = serializers.CharField(source='food.item_name')
    item_price = serializers.DecimalField(source='food.item_price', max_digits=10, decimal_places=2)
    item_description = serializers.CharField(source='food.item_description')
    is_available = serializers.CharField(source='food.is_available')
    image = serializers.ImageField(source='food.image')

    class Meta:
        model = Wishlist
        fields = ['id','food_id','item_name', 'item_price','item_description', 'is_available', 'image']


class ReviewSerializer(serializers.ModelSerializer):
    user_name = serializers.SerializerMethodField()
    food_name = serializers.CharField(source='food.item_name', read_only=True)

    class Meta:
        model = Review
        fields = ['id', 'user', 'user_name', 'food', 'food_name', 'rating', 'comment', 'created_at']

    def get_user_name(self, obj):
        return f"{obj.user.first_name} {obj.user.last_name}"



