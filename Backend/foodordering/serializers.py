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
        ]
    def get_payment_mode(self, obj):

        payment = PaymentDetail.objects.filter(
            order_number=obj.order_number
        ).first()

        if payment:
            return payment.payment_mode

        return "cod"