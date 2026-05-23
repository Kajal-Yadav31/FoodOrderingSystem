from django.urls import path
from .views import *

urlpatterns = [
    path('admin-login/', AdminLoginAPI.as_view()),


    path('register/', RegisterUser.as_view(), name="register"),
    path('login/', LoginUser.as_view(), name="login"), 

    path('add-category/', AddCategory.as_view(), name="add-category"),
    path('add-food-item/', AddFoodItem.as_view(), name="add-food-item"),
    path('foods/<int:id>/', FoodDetail.as_view(), name="foods-detail"),

    path('food_search/', FoodSearch.as_view(), name="food_search"),
    path('random_foods/', RandomFoodDisplay.as_view(), name="random_foods"),

    path('cart-add/', AddToCart.as_view(), name="cart-add"),
    path('cart/<int:user_id>/', GetCartItems.as_view(), name="get-cart-items"),
    path('cart-update_quantity/', UpdateCartQuantity.as_view(), name="cart-update_quantity"),
    path('cart-remove/<int:id>/', DeleteCartItem.as_view(), name="cart-remove/"),
    
]