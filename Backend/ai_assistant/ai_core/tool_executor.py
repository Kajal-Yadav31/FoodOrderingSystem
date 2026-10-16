from .tools import search_food, cart, wishlist, order


def execute_tool(tool_name, tool_input, user_id):
    if not isinstance(tool_input, dict):
        return {"status": "error", "message": "Invalid tool arguments"}

    if "user_id" in tool_input:
        return {"status": "error", "message": "Customer identity cannot be supplied as a tool argument"}
    
    if tool_name == "search_food":
        allowed_args = {"action", "query", "max_price", "min_price", "category", "food_type", "food_id", "limit"}

        if set(tool_input) - allowed_args:
            return {"status": "error", "message": "Unexpected search argument", "foods": []}
        
        if tool_input.get("action") in ("details", "reviews"):
            food_id = tool_input.get("food_id")
            if isinstance(food_id, bool) or not isinstance(food_id, int):
                return {"status": "error", "message": "A valid numeric food_id is required.", "foods": []}

        return search_food(**tool_input)
        

    if tool_name == "cart":
        allowed_args = {"action", "food_id", "quantity", "order_id"}

        if set(tool_input) - allowed_args:
            return {"success": False, "error": "Unexpected cart arguments"}

        if tool_input.get("action") in ("add", "update"):
            quantity = tool_input.get("quantity")
            if (isinstance(quantity, bool) or not isinstance(quantity, int) or quantity < 1):
                return { "success": False, "error": "Quantity must be a positive integer"}
            
        if tool_input.get("action") == "add":
            food_id = tool_input.get("food_id")
            if isinstance(food_id, bool) or not isinstance(food_id, int):
                return { "success": False, "error": "A valid food_id is required"}

        if tool_input.get("action") in ("update", "remove"):
            order_id = tool_input.get("order_id")
            if isinstance(order_id, bool) or not isinstance(order_id, int):
                return { "success": False, "error" : "A valid cart item order_id is required"}
        return cart(user_id=user_id, **tool_input)


    if tool_name == "wishlist":
        allowed_args = {"action", "food_id"}

        if set(tool_input) - allowed_args:
            return {"success": False, "error": "Unexpected wishlist arguments"}
        if tool_input.get("action") in ("add", "remove"):
            food_id = tool_input.get("food_id")
            if isinstance(food_id, bool) or not isinstance(food_id, int):
                return {"success": False, "error": "A valid food_id is required"}
        return wishlist(user_id = user_id, **tool_input)


    if tool_name == "order":
            allowed_args = {"action", "order_number", "limit"}
    
            if set(tool_input) - allowed_args:
                return {"success": False, "error": "Unexpected order arguments"}

            allowed_actions = {"get_order_history", "get_order_details","track_order", "cancel_order"}

            action = tool_input.get("action")

            if action not in allowed_actions:
                return { "status": "error", "message": "Invalid order action"}

            if action != "get_order_history":
                order_number = tool_input.get("order_number")
                if ( not isinstance(order_number, str) or not order_number.strip()):
                    return { "status": "error", "message": "A valid order number is required"}

            if action == "get_order_history" and "limit" in tool_input:
                limit = tool_input["limit"]
                if (isinstance(limit, bool) or not isinstance(limit, int) or limit < 1 or limit > 20 ):
                    return{ "status": "error", "message": "Limit must be an interger between 1 and 20"}
            return order(user_id=user_id, **tool_input)
    
    return {"status": "error", "message": "Unknown tool requested."}





