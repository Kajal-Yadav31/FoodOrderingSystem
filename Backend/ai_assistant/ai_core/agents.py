import json
import logging

from groq import Groq, BadRequestError
from django.conf import settings

from .tools import search_food, cart, wishlist, order
from .tool_executor import execute_tool
from .tool_schemas import FOOD_TOOLS
from .prompts import FOOD_SYSTEM_PROMPT
from ..models import Conversation, Message, AgentLog


logger = logging.getLogger(__name__)

client=Groq(
        api_key=settings.GROQ_API_KEY, timeout=30.0,
    )
groq_model = settings.GROQ_MODEL

MAX_TOOL_ROUNDS = 5


def run_food_agent(user_message, conversation_id, user_id):
    try: 
        conv = Conversation.objects.get(id=conversation_id, user_id=user_id)
    except Conversation.DoesNotExist:
        return {"reply": "I couldn't access this conversation. Please start a new one", "foods": []}

    conversation_messages = []
    for message in conv.messages.order_by("create_at"):
        if message.role in ("user", "assistant"):
            conversation_messages.append({
                "role": message.role,
                "content": message.content
            })

    food_results = []
    tool_rounds = 0

    while True:
        messages = [{
            "role": "system",
            "content": FOOD_SYSTEM_PROMPT
        }]
        messages.extend(conversation_messages)

        try: 
            response = client.chat.completions.create(
            model=groq_model,
            messages=messages,
            tools=FOOD_TOOLS,
            tool_choice="auto",
            parallel_tool_calls=False,
            max_tokens=1024,
            )
        except BadRequestError:
            logger.exception("Groq rejected the food assistant request")
            return {
                "reply": "I couldn't process that request. Please try asking in a different way.",
                "foods": [],
            }
        except Exception:
            logger.exception("Food assistant provider request failed")
            return {
                "reply": "I'm having trouble checking the menu right now.Please try again shortly.",
                "foods": [],
            }
        assistant_message = response.choices[0].message
        if assistant_message.tool_calls:
            if tool_rounds >= MAX_TOOL_ROUNDS:
                logger.warning("Food assistant exceeded its tool-round limit")
                return { "reply": "I couldn't complete that request in one attempt. Please try a simpler food search", "foods": []}
            tool_rounds += 1
            conversation_messages.append({
                "role": "assistant",
                "content": assistant_message.content or "",
                "tool_calls":[
                    {
                        "id": tool_call.id,
                        "type": "function",
                        "function": {
                            "name": tool_call.function.name,
                            "arguments": tool_call.function.arguments
                        }
                    }
                    for tool_call in assistant_message.tool_calls
                ]
            })

            for tool_call in assistant_message.tool_calls:
                tool_name = tool_call.function.name
                try:
                    tool_input = json.loads(tool_call.function.arguments)
                    result = execute_tool(tool_name=tool_name, tool_input=tool_input, user_id=user_id)
                except (json.JSONDecodeError, TypeError, ValueError):
                    logger.warning("Invalid arguments for tool %s", tool_name)
                    result = {
                        "status": "error", "message": "The tool arguments were invalid", "foods": []
                    }
                except Exception:
                    logger.exception( "Food assistant tool execution failed: %s", tool_name, )
                    result = {  "status": "error", "message": "The requested operation could not be completed.", "foods": [], }
                if tool_name == "search_food" and isinstance(result, dict):
                    if result.get("status") == "ok":
                        food_results = result.get("foods", [])
                    else:
                        food_results = []
                conversation_messages.append({
                    "role": "tool",
                    "tool_call_id": tool_call.id,
                    "content": json.dumps(result, default=str)
                })
            continue
        
        reply = assistant_message.content
        if not reply:
            reply = "I couldn't generate a response just now, Please try again"
        return {
            "reply": reply,
            "foods": food_results
        }