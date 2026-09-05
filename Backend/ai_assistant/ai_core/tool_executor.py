from .tools import search_food


def execute_tool(tool_name, tool_input):
    
    if tool_name == "search_food":
        return search_food(**tool_input)
    raise ValueError(f"Unknown tool: {tool_input}")

