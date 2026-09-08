FOOD_TOOLS = [
    {
    "type": "function",
    "function": {
        "name": "search_food",
        "description": (
            "Use this tool for all food searches, food details, and food reviews. "
            "For general food searches, use action='search' and put the user's "
            "food name, keyword, or description in query. "
            "For a specific food's details, use action='details' and provide "
            "the numeric food_id. "
            "For reviews of a specific food, use action='reviews' and provide "
            "the numeric food_id. "
            "Never put a user's natural-language request into food_id. "
            "food_id must always be an integer from a previous tool result."
        ),
        "parameters": {
            "type": "object",
            "properties": {
                "action": {
                    "type": "string",
                    "enum": ["search", "details", "reviews"],
                    "description": (
                        "Use 'search' to find foods by name, keyword, "
                        "description, price, or category. "
                        "Use 'details' only when you already know the numeric "
                        "food_id. "
                        "Use 'reviews' only when you already know the numeric "
                        "food_id."
                    )
                },
                "query": {
                    "type": "string",
                    "description": (
                        "Natural-language food search text. "
                        "Use ONLY when action='search'. "
                        "Examples: 'crispy food', 'paneer', "
                        "'spicy chicken', 'something under 200'."
                    )
                },
                "max_price": {
                    "type": "number",
                    "description": (
                        "Maximum price. Use only for food searches."
                    )
                },
                "min_price": {
                    "type": "number",
                    "description": (
                        "Minimum price. Use only for food searches."
                    )
                },
                "category": {
                    "type": "string",
                    "description": (
                        "Food category to search for. Use only for searches."
                    )
                },
                "food_id": {
                    "type": "integer",
                    "description": (
                        "Numeric ID of a specific food item. "
                        "Use only for action='details' or action='reviews'. "
                        "This must be an integer obtained from a previous "
                        "search_food result. Never put natural-language text here."
                    )
                }
            },
            "required": ["action"]
        }
    }
},
    {
        "type": "function",
        "function": {
            "name": "cart",
            "description": """
            Manage the user's shopping cart.
            Use action='get' to view the cart,
            action='add' to add food,
            action='update' to change quantity,
            and action='remove' to remove an item.
            """,
            "parameters": {
                "type": "object",
                "properties": {

                    "action": {
                        "type": "string",
                        "enum": [
                            "get",
                            "add",
                            "update",
                            "remove"
                        ],
                        "description": "Cart operation to perform."
                    },

                    "food_id": {
                        "type": "integer",
                        "description": "Food ID. Required when adding food."
                    },

                    "quantity": {
                        "type": "integer",
                        "description": "Quantity of food.",
                        "minimum": 1
                    },

                    "order_id": {
                        "type": "integer",
                        "description": "Cart item's order ID. Required for update or remove."
                    }
                },

                "required": ["action"]
            }
        }
    },
    {
        "type": "function",
        "function": {
            "name": "wishlist",
            "description": """
            Manage the user's wishlist.

            Use action='get' to view wishlist items,
            action='add' to add a food item to the wishlist,
            and action='remove' to remove a food item from the wishlist.
            """,
            "parameters": {
                "type": "object",
                "properties": {
                    "action": {
                        "type": "string",
                        "enum": ["get", "add", "remove"],
                        "description": "Wishlist operation to perform."
                    },
                    "food_id": {
                        "type": "integer",
                        "description": "ID of the food item."
                    }
                },
                "required": ["action"]
            }
        }
    }
]

