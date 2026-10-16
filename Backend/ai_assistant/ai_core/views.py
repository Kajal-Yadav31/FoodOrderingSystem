from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from ..models import Conversation, Message
from .agents import run_food_agent
from rest_framework import status
from foodordering.models import User
import json
from decimal import Decimal
from .langchain_agent import run_langchain_food_agent


class AIAssistantView(APIView):
    # permission_classes = [IsAuthenticated]
    
    def get(self, request):
        conversation_id = request.query_params.get("conversation_id")
        user_id = request.query_params.get("user_id")

        if not conversation_id:
            return Response({"error": "conversation_id is required"},status=status.HTTP_400_BAD_REQUEST)
        try:
            user = User.objects.get(id=user_id)
        except user.DoesNotExist:
             return Response({"error": "Invalid user"},status=status.HTTP_401_UNAUTHORIZED)
        try:
            conversation = Conversation.objects.get(id=conversation_id,user=user)
        except Conversation.DoesNotExist:
            return Response({"error": "Conversation not found"},
                status=status.HTTP_404_NOT_FOUND)
        messages = Message.objects.filter(conversation=conversation).order_by("create_at")
        message_data = [
            {
                "id": message.id,
                "role": message.role,
                "content": message.content,
                "food_data": message.food_data
            }
            for message in messages
        ]
        return Response({"conversation_id": conversation.id, "messages": message_data})


    def post(self, request):
        user_message = request.data.get("message")
        conversation_id = request.data.get("conversation_id")
        user_id = request.data.get("user_id")

        if  not user_message:
            return Response({"error": "Message is required"}, status=status.HTTP_400_BAD_REQUEST)

        user_message = str(user_message).strip()
        if len(user_message) > 1000:
            return Response({"error": "Your message is too long, Please keep it under 1000 characters"}, status=status.HTTP_400_BAD_REQUEST)
        try:
            user = User.objects.get(id=user_id)
        except User.DoesNotExist:
            return Response({"error": "Invalid user"}, status=status.HTTP_401_UNAUTHORIZED)
        if not conversation_id:
            conversation = Conversation.objects.create(user=user)
        else:
            try:
                conversation = Conversation.objects.get( id=conversation_id, user=user )
            except Conversation.DoesNotExist:
                return Response( {"error": "Conversation not found"}, status=status.HTTP_404_NOT_FOUND )

        Message.objects.create(conversation=conversation, role="user", content=user_message )

        agent_result = run_food_agent(user_message=user_message, conversation_id=conversation.id, user_id=user.id,)

        # agent_result = run_langchain_food_agent(user_message=user_message, conversation_id=conversation_id, user_id=request.user.id,)

        reply = agent_result.get("reply", "I couldn't process your request")
        foods = agent_result.get("foods", [])

        Message.objects.create(conversation=conversation, role="assistant", content=reply, food_data=foods )

        return Response({ "reply": reply, "foods": foods, "conversation_id": conversation.id })
        