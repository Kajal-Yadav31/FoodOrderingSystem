FOOD_TOOLS = [
    {
    "type": "function",
    "function": {
        "name": "search_food",
        "description": (
            "Search the food menu, find the cheapest or most expensive "
                "available items, retrieve food details, or retrieve reviews. "
                "Use database results only. Use details to check a specific "
                "food item's current availability."
        ),
        "parameters": {
            "type": "object",
            "properties": {
                "action": {
                    "type": "string",
                    "enum": ["search","cheapest","expensive", "details", "reviews"],
                    "description": (
                        "Choose search for normal results, cheapest for "
                        "lowest prices, expensive for highest prices, "
                        "details for one food ID, or reviews for reviews."
                    )
                },
                "query": {
                    "type": ["string", "null"],
                    "description": (
                        "Food name or keyword. Example: burger or pizza."
                    )
                },
                "max_price": {
                    "type": ["number", "null"],
                    "description": (
                        "Optional maximum price in the menu currency."
                    )
                },
                "min_price": {
                    "type": ["number", "null"],
                    "description": (
                        "Optional minimum price in the menu currency."
                    )
                },
                "category": {
                    "type": ["string", "null"],
                    "description": (
                        "Optional category name, such as Pizza or Desserts."
                    )
                },
                 "food_type": {
                        "type": ["string", "null"],
                        "enum": ["veg", "non_veg", None],
                        "description": (
                            "Use veg for vegetarian, non_veg for non-vegetarian, "
                            "or null when no dietary filter is requested."
                        ),
                    },
                "food_id": {
                        "type": ["integer", "null"],
                        "description": (
                            "Actual database food ID returned by a previous "
                            "tool result. Required for details and reviews."
                        ),
                    },
                    "limit": {
                        "type": "integer",
                        "minimum": 1,
                        "maximum": 20,
                        "description": "Maximum number of results to return.",
                    },
            },
            "required": ["action"]
        }
    }
},
    {
        "type": "function",
        "function": {
            "name": "cart",
            "description":(
                "Manage the authenticated customer's cart. "
                "Use get to view cart items. "
                "Use add with food_id and quantity to add food. "
                "Use update with order_id and quantity to update a cart item. "
                "Use remove with order_id to remove a cart item. "
                "Never provide user or customer ID. "
                "Do not call this tool for food searches."
            ),
            "parameters": {
                "type": "object",
                "properties": {
                    "action": {
                        "type": "string",
                        "enum": ["get", "add", "update", "remove"],
                    },
                     "food_id": {
                        "type": "integer",
                        "description": "Database ID of a food item; required for add.",
                    },
                    "quantity": {
                        "type": "integer",
                        "minimum": 1,
                        "description": "Required for add and update.",
                    },
                    "order_id": {
                        "type": "integer",
                        "description": (
                             "Database ID of the existing cart row required for update and remove."
                        ),
                    },
                },

                "required": ["action"]
            }
        }
    },
    {
        "type": "function",
        "function": {
            "name": "wishlist",
            "description": (
                "Read or modify the authenticated customer's wishlist. "
                "Never provide a user; the server supplies it."
            ),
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
                        "description": "Food database ID for add or remove.",
                    }
                },
                "required": ["action"]
            }
        }
    },
    {
    "type": "function",
    "function": {
        "name": "order",
        "description": (
            "Retrieve the authenticated customer's order history, "
            "view order details, track order status, or cancel an order. "
            "This tool does not process payments or refunds."
        ),
        "parameters": {
            "type": "object",
            "properties": {
                "action": {
                    "type": "string",
                    "enum": [
                        "get_order_history",
                        "get_order_details",
                        "track_order",
                        "cancel_order",
                    ],
                    "description": (
                        "The order-management action to perform."
                    ),
                },
                "order_number": {
                    "type": "string",
                    "description": (
                        "The exact order number for details, "
                        "tracking, or cancellation. Not required "
                        "for order history."
                    ),
                },
                "limit": {
                    "type": "integer",
                    "description": (
                        "Maximum number of orders to return "
                        "in order history. Default is 10; maximum is 20."
                    ),
                },
            },
            "required": ["action"],
        },
    },
},
 {
    "type": "function",
    "function": {
        "name": "search_knowledge_base",
        "description": (
            "Search the Food Online customer-support knowledge base for "
            "documented information about refund eligibility, refund review "
            "timelines, order cancellation, delivery delays, food quality "
            "complaints, missing or incorrect food, and customer-support FAQs. "
            "Use this tool when the customer asks about Food Online policies "
            "or procedures that require accurate documentation. "
            "Do not use it for live order status, current refund status, "
            "cart operations, wishlist operations, placing orders, or other "
            "actions that require backend tools. "
            "Do not use it for unrelated questions such as writing code, "
            " general programming, mathematics, or general "
            "knowledge. For unrelated questions, politely explain that you "
            "are the Food Online assistant and can help with food ordering "
            "and Food Online support."
        ),
        "parameters": {
            "type": "object",
            "properties": {
                "query": {
                    "type": "string",
                    "description": (
                        "A specific search query about a Food Online policy "
                        "or support procedure. Include the customer's actual "
                        "issue and relevant details, for example "
                        "'refund eligibility for a cancelled order' or "
                        "'reporting a missing food item after delivery'."
                    )
                }
            },
            "required": ["query"]
        }
    }
}

]



