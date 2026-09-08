from .tools import search_food, cart, wishlist


def execute_tool(tool_name, tool_input, user_id):
    
    if tool_name == "search_food":

        action = tool_input.get("action")

        if action in ["details", "reviews"]:

            food_id = tool_input.get("food_id")

            if not isinstance(food_id, int):
                return {
                    "error": "A valid numeric food_id is required."
                }

        return search_food(**tool_input)

    if tool_name == "cart":
        return cart(user_id = user_id, **tool_input)

    if tool_name == "wishlist":
            return wishlist(user_id = user_id, **tool_input)

    raise ValueError(f"Unknown tool: {tool_input}")


