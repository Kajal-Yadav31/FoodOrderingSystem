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


def run_food_agent(user_message, conversation_id, user):
    try: 
        conv = Conversation.objects.get(id=conversation_id, user=user)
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

        logger.warning(
                "GROQ RESPONSE: content=%r tool_calls=%r",
                response.choices[0].message.content,
                response.choices[0].message.tool_calls,
            )
        if assistant_message.tool_calls:
            if tool_rounds >= MAX_TOOL_ROUNDS:
                 logger.warning(
                    "MODEL TOOL: %s | RAW ARGUMENTS: %s",
                    tool_call.function.name,
                    tool_call.function.arguments,
                )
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
                    if not isinstance(tool_input, dict):
                        raise ValueError(
                            "Tool arguments must be a JSON object."
                        )

                except (json.JSONDecodeError, TypeError):
                    logger.exception(
                        "Failed to parse arguments for tool %s. Raw arguments: %r",
                        tool_name,
                        tool_call.function.arguments,
                    )

                    result = {
                        "status": "error",
                        "message": "Invalid tool arguments.",
                        "foods": [],
                    }

                else:
                    logger.warning(
                        "TOOL CALL: name=%s arguments=%s",
                        tool_name,
                        tool_input,
                    )
                    logger.info("Executing tool: %s", tool_name)
                    logger.info("Tool input: %r", tool_input)
                    logger.info("Authenticated user: %s", getattr(user, "is_authenticated", False),)
                    
                    try:
                        AgentLog.objects.create(conversation=conv, event_type="tool_call", message=f"Calling tool {tool_name} with {tool_input}")
                        result = execute_tool(
                            tool_name=tool_name,
                            tool_input=tool_input,
                            user=user,
                        )
                        AgentLog.objects.create(conversation=conv, event_type="tool_result", message=f"{tool_name} returned : {str(result)[:200]}")


                        logger.warning( "TOOL DEBUG | name=%s | user_id=%s | authenticated=%s | result=%r", tool_name, getattr(user, "pk", None), getattr(user, "is_authenticated", False), result, )

                        logger.info("Tool result: %r", result)

                        logger.warning(
                            "ORDER RESULT: %r | order_function=%s | file=%s",
                            result,
                            order.__module__,
                            order.__code__.co_filename,
                        )

                        if tool_name == "search_food":
                            if isinstance(result, dict):
                                returned_foods = result.get(
                                    "foods",
                                    [],
                                )

                                if isinstance(returned_foods, list):
                                    food_results = returned_foods
                                else:
                                    food_results = []

                    except Exception:
                        logger.exception(
                            "Tool execution crashed for tool %s with input %r",
                            tool_name,
                            tool_input,
                        )

                        result = {
                            "status": "error",
                            "message": "The requested operation could not be completed.",
                            "foods": [],
                        }

                try:
                    tool_result_json = json.dumps(
                        result,
                        default=str,
                    )
                except (TypeError, ValueError):
                    logger.exception(
                        "Could not serialize tool result: %s",
                        tool_name,
                    )

                    tool_result_json = json.dumps({
                        "status": "error",
                        "message": "Could not process the tool result.",
                        "foods": [],
                    })

                conversation_messages.append({
                    "role": "tool",
                    "tool_call_id": tool_call.id,
                    "content": tool_result_json,
                })

            continue

        AgentLog.objects.create(conversation=conv, event_type="final", message=assistant_message.content)
        reply = assistant_message.content
        if not reply:
            reply = "I couldn't generate a response just now, Please try again"
        return {
            "reply": reply,
            "foods": food_results
        }