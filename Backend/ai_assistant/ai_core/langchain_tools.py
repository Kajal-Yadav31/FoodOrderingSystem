import json
from typing import Literal, Optional
from langchain.tools import tool
from .tools import (
    search_food as _search_food,
    cart as _cart,
    wishlist as _wishlist,
    order as _order,
)


def build_food_tools(user_id: int):
    """
    Build tools for one authenticated customer.
    user_id is captures from trusted backend context. It is not part of any tool's LLM-visible arguments.
    """
    if (isinstance(user_id, bool) or not isinstance(user_id, int) or user_id <= 0):
        raise ValueError("A valid authenticated user is required.")

    @tool
    def search_food(
        action: Literal["search", "cheapest", "expensive", "details", "reviews"] = "search",
        query: Optional[str] = None,
        max_price: Optional[float] = None,
        min_price: Optional[float] = None,
        category: Optional[str] = None,
        food_type: Optional[Literal["veg", "non-veg"]] = None,
        food_id: Optional[int] = None,
        limit: int =10,
    ) -> str:
        """Search the food menu, find the cheapest or most expensive available items, retrieve food details, or retrieve reviews. Use database results only. Use details to check a specific food item's current availability."""
        result = _search_food(action=action, query=query, max_price=max_price, min_price=min_price, category=category, food_type=food_type, food_id=food_id, limit=limit,)
        return json.dumps(result, default=str)


    @tool
    def cart(
        action: Literal["get", "add", "update", "remove"],
        food_id: Optional[int] = None,
        quantity: Optional[int] = None,
        order_id: Optional[int] = None,
    ) -> str:
        """View or modify the authenticated customer's shopping cart.
        Use a real food ID to add an item and a cart row ID to update
        or remove an item. Never place an order merely by adding to cart."""
        result = _cart(user_id=user_id, action=action, food_id=food_id, quantity=quantity, order_id=order_id,)
        return json.dumps(result, default=str)


    @tool
    def wishlist(
        action: Literal["get", "add", "remove"],
        food_id: Optional[int] = None,
    ) -> str:
        """View or modify the authenticated customer's wishlist.
        Use a real food ID when adding or removing an item."""
        result = _wishlist(user_id=user_id, action=action, food_id=food_id,)
        return json.dump(result, default=str)

    @tool
    def order(
        action: Literal["get_order_history", "get_order_details", "track_ordder", "cancel_order"],
        order_number: Optional[str] = None,
        limit: int = 10,
    ) -> str:
        """Retrieve the customer's order history, view details,
        track an order, or cancel an eligible order. Use the exact
        order number for details, tracking, and cancellation.
        This tool does not process payments or refunds."""
        result = _order(user_id=user_id, action=action, order_number=order_number, limit=limit,)
        return json.dumps(result, default=str)
    
    return [search_food, cart, wishlist, order]
