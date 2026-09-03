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


def run_food_agent():
    pass