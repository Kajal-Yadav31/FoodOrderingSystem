import json
from django.conf import settings
from langchain_groq import ChatGroq
from langchain_core.messages import (
    SystemMessage,
    HumanMessage, 
    AIMessage,
    ToolMessage,
)
from ..models import Conversation
from .prompts import FOOD_SYSTEM_PROMPT
from .langchain_tools import build_food_tools


llm = ChatGroq(
    model=settings.GROQ_MODEL ,
    api_key=settings.GROQ_API_KEY,
    timeout=30, 
    max_tokens=1024,
)

MAX_TOOL_ROUNDS = 5


def run_langchain_food_agent(request, user_message, conversation_id, user):
    conversation = Conversation.objects.get(id=conversation_id,user=user,)

    messages = [SystemMessage(content=FOOD_SYSTEM_PROMPT)]

    for message in conversation.messages.order_by("created_at"):
        if message.role == "user":
            messages.append(HumanMessage(content=message.content))
        elif message.role == "assistant":
            messages.append(AIMessage(content=message.content))

    tools = build_food_tools(user=request.user)
    tool_map = {tool.name: tool for tool in tools}

    llm_with_tools = llm.bind_tools(tools)

    food_results = []

    for _ in range(MAX_TOOL_ROUNDS):
        response = llm_with_tools.invoke(messages)
        messages.append(response)

        if not response.tool_calls:
            reply = response.content
            return { "reply": reply, "foods": food_results,}

        for tool_call in response.tool_calls:
            tool_name = tool_call["name"]
            tool_args = tool_call["args"]
            tool_call_id = tool_call["id"]

            if tool_name not in tool_map:
                result = json.dumps({"status": "error", "message":"Unknown tool."})
            else:
                try:
                    result = tool_map[tool_name].invoke(tool_args)
                    if not isinstance(result, str):
                        result = json.dumps(result, default=str)
                except Exception:
                    result = json.dumps({ "status": "error", "message": "The tool could nt be completed",})

            messages.append(ToolMessage(content=result, tool_call_id=tool_call_id,))

            if tool_name == "search_food":
                try:
                    parsed = json.loads(result)
                    if parsed.get("status") == "ok":
                        food_results = parsed.get("foods", [])
                except (TypeError, ValueError):
                    pass

    return {
        "reply": "I couldn't complete the request in this attempt. Please try again.", "foods": food_results,
    }