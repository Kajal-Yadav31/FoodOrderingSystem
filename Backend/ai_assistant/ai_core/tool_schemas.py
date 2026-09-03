FOOD_TOOLS = [
    {
        "type": "function",
        "function": {
            "name": "search_food",
            "description": (
                "search foods, get details of a food, or get reviews and ratings."
            ),
            "parameters": {
                "type": "object",
                "properties": {
                    "action": {
                        "type": "string",
                        "enum": ["search", "details", "reviews"],
                        "description": "The operation to perform."
                    },
                    "query": {
                        "type": "string", 
                        "description": "Food name or search keyword."
                    },
                    "max_price": {
                        "type": "number",
                        "description": "Maximum food price."
                    },
                    "min_price": {
                        "type": "number",
                         "description": "Minimum food price."
                    },
                    "category": {
                        "type": "string",
                        "description": "Food category."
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

