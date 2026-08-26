from django.urls import path
from .views import *

urlpatterns = [
    path('admin-login/', AdminLoginAPI.as_view()),
    path('dashboard_metrics/', DashboardMatrics.as_view(), name="dashboard-metrix"),
    path('monthly_sales_summary/', MonthlySaleSummary.as_view(), name="monthly_sales_summary"),
    path('top_selling_foods/', TopSellingFoods.as_view(), name="top_selling_foods"),
    path('weekly_sales_summary/', WeeklySaleSummary.as_view(), name="weekly_sales_summary"),
    path('weekly_user_registration/', WeeklyUserRegisteration.as_view(), name="weekly_user_registration"),

    path('users/', ListUsers.as_view()),
    path('delete-user/<int:id>/', DeleteUsers.as_view()),
    path('all-reviews/', ViewAllReviews.as_view()),
    path('delete_review/<int:id>/', DeleteReview.as_view()),



    path('register/', RegisterUser.as_view(), name="register"),
    path('login/', LoginUser.as_view(), name="login"), 

    path('add-category/', AddCategory.as_view(), name="add-category"),
    path('category/<int:id>/', CategoryDetail.as_view(), name="category-detail"),

    path('add-food-item/', AddFoodItem.as_view(), name="add-food-item"),
    path('foods/<int:id>/', FoodDetail.as_view(), name="foods-detail"),
    path('edit-food/<int:id>/', EditFoodItem.as_view(), name="edit-food"),
    path('delete-food/<int:id>/', DeleteFoodItem.as_view(), name="delete-food-item"),
    path('food_search/', FoodSearch.as_view(), name="food_search"),
    path('random_foods/', RandomFoodDisplay.as_view(), name="random_foods"),

    path('cart-add/', AddToCart.as_view(), name="cart-add"),
    path('cart/<int:user_id>/', GetCartItems.as_view(), name="get-cart-items"),
    path('cart-update_quantity/', UpdateCartQuantity.as_view(), name="cart-update_quantity"),
    path('cart-remove/<int:id>/', DeleteCartItem.as_view(), name="cart-remove/"),
    path('place_order/', PlaceOrder.as_view(), name="place_order"),
    path('orders/<int:user_id>/', UserOrders.as_view(), name="user_orders"),
    path('orders/by_order_number/<str:order_number>/', OrderByOrderNumber.as_view(), name="view-ordersdetails"),
    path('invoice/<str:order_number>/', get_invoice, name="get-invoice"),

    path('user/<int:user_id>/', GetUserProfile.as_view(), name="get-user-profile"),
    path('user_update/<int:user_id>/', UpdateUserProfile.as_view(), name="update-user-profile"),
    path('change_password/<int:user_id>/', ChangePassword.as_view(), name="update-user-profile"),

    path('orders-not-confirmed/', OrderNotConfirmed.as_view(), name="orders-not-confirmed"),
    path('orders-confirmed/', OrderConfirmed.as_view(), name="orders-confirmed"),
    path('food_being_prepared/', FoodBeingPrepared.as_view(), name="food_being_prepared"),
    path('foodpickup/', FoodPickup.as_view(), name="foodpickup"),
    path('orders-delivered/', FoodDelivered.as_view(), name="orders-delivered"),
    path('orders-cancelled/', OrderCancelled.as_view(), name="orders-cancelled"),
    path('all-orders/', AllOrders.as_view(), name="all-orders"),
    path('order-between-dates/', OrderBetweenDates.as_view(), name="order-between-date"),

    path('cancel_order/<str:order_number>/', CancelOrder.as_view(), name="cancel-order"),
        
    path('track_order/<str:order_number>/', TrackOrders.as_view(), name="track-orders") ,

    path('admin-view-order-detail/<str:order_number>/', ViewOrderDetail.as_view(), name="view-order-detail"),
    path('update-order-status/', UpdateOrderStatus.as_view(), name="update-order-status"),
    path('search-order/', SearchOrders.as_view(), name="search-order"),

    path('wishlist/add/', AddToWishlist.as_view(), name="add-wishlist"),
    path('wishlist/remove/', RemoveToWishlist.as_view(), name="remove-wishlist"),
    path('wishlist/<int:user_id>/', GETWishlist.as_view(), name="get-wishlist"),

    path('reviews/add/<int:food_id>/', AddReview.as_view(), name="add-review"),
    path('reviews/<int:food_id>/', FoodReview.as_view(), name="food-review"),
    path('review_edit/<int:id>/', ReviewEditDelete.as_view(), name="review-edit-delete"),
    path('food_rating_summary/<int:food_id>/', FoodRatingSummary.as_view(), name="food_rating_summary"),
]

    



        

        
