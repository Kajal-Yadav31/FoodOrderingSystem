from django.urls import path
from .views import *

urlpatterns = [
    path('admin-login/', AdminLoginAPI.as_view()),
    path('add-category/', AddCategory.as_view(), name="add-category"),
    path('add-food-item/', AddFoodItem.as_view(), name="add-food-item"),
    path('food_search/', FoodSearch.as_view(), name="food_search"),
    path('random_foods/', RandomFoodDisplay.as_view(), name="random_foods"),
    path('register/', RegisterUser.as_view(), name="register"),
    path('login/', LoginUser.as_view(), name="login"),
    path('foods/<int:id>/', FoodDetail.as_view(), name="foods-detail"),
]