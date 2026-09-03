from django.shortcuts import render
import json
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse

from ..models import Conversation, Message
from .agents import run_food_agent



# Create your views here.
