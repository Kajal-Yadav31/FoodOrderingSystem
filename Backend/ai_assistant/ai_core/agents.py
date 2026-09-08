from groq import Groq
from groq import BadRequestError
from django.conf import settings
from .tools import search_food
from .tool_executor import execute_tool
from .tool_schemas import FOOD_TOOLS
from .prompts import FOOD_SYSTEM_PROMPT
from ..models import Conversation, Message, AgentLog
import json

client=Groq(
        api_key=settings.GROQ_API_KEY
    )

groq_model = settings.GROQ_MODEL


def run_food_agent(user_message, conversation_id, user_id):
    conv = Conversation.objects.get(id=conversation_id)
    food_results = []
    conversation_messages = []

    for msg in conv.messages.order_by("create_at"):
        conversation_messages.append({
            "role": msg.role,
            "content": msg.content
        })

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
        except BadRequestError as e:
            print(e)

            return {
                "reply": (
                    "I'm sorry, I ran into a problem while checking the menu. "
                    "Please try asking again."
                ),
                "foods": []
            }

        assistant_message = response.choices[0].message

        print("=" * 80)
        print("Assistant:", assistant_message)
        print("=" * 80)

        if assistant_message.tool_calls:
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
                tool_input = json.loads(tool_call.function.arguments)

                print("Tool: ", tool_name)
                print("Input: ", tool_input)

                result = execute_tool(tool_name, tool_input, user_id)
                print("Result : ", result)

                if tool_name == "search_food":

                    if isinstance(result, list):
                        food_results = result

                    elif isinstance(result, dict):
                        food_results = [result]

                conversation_messages.append({
                    "role": "tool",
                    "tool_call_id": tool_call.id,
                    "content": json.dumps(result, default=str)
                })
            continue
        
        final_reply = assistant_message.content
        return {
            "reply": final_reply,
            "foods": food_results
        }