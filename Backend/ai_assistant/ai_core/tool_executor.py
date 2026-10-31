from .tools import search_food, cart, wishlist, order

from .rag import search_knowledge_base
    


def execute_tool(tool_name, tool_input, user):
    if not isinstance(tool_input, dict):
        return {"status": "error", "message": "Invalid tool arguments."}

    if "user" in tool_input:
        return {"status": "error", "message": "Invalid tool arguments."}

    if tool_name == "search_food":
        return search_food(**tool_input)

    if tool_name == "cart":
        action = tool_input.get("action")

        if action not in {"get", "add", "update", "remove"}:
            return {"status": "error", "message": "Invalid cart action."}

        if action == "add":
            if not tool_input.get("food_id") or not tool_input.get("quantity"):
                return {
                    "status": "error",
                    "message": "Food ID and quantity are required."
                }

        if action == "update":
            if not tool_input.get("order_id") or not tool_input.get("quantity"):
                return {
                    "status": "error",
                    "message": "Cart item ID and quantity are required."
                }

        if action == "remove" and not tool_input.get("order_id"):
            return {
                "status": "error",
                "message": "Cart item ID is required."
            }
        return cart(user=user, **tool_input)

    if tool_name == "wishlist":
        action = tool_input.get("action", "get")

        if action not in {"get", "add", "remove"}:
            return {"status": "error", "message": "Invalid wishlist action."}

        if action in {"add", "remove"} and not tool_input.get("food_id"):
            return {
                "status": "error",
                "message": "Food ID is required."
            }
        return wishlist(user=user, **tool_input)

    if tool_name == "order":
        action = tool_input.get("action")

        allowed_actions = {
            "get_order_history",
            "get_order_details",
            "track_order",
            "cancel_order",
        }

        if action not in allowed_actions:
            return {
                "status": "error",
                "message": "Invalid order action."
            }
        return order(user=user, **tool_input)


    if tool_name == "search_knowledge_base":
        return search_knowledge_base(tool_input["query"])

    return {"status": "error", "message": "Unknown tool requested."}

   