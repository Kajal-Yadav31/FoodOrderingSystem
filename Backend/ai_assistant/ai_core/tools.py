from django.db.models import Avg
from foodordering.models import Food, Review

def search_food(action="search", query=None, max_price=None, min_price=None, category=None, food_id=None):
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
            foods.values("id", "item_name", "item_price", "item_description", "image", "is_available", "category__category_name", "average_rating")[:10]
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
            "reviews" : list(
                reviews.values(
                    "user__first_name",
                    "rating", 
                    "comment"
                )[:10]
            )
        }
    return {"error": "Invalid action"}