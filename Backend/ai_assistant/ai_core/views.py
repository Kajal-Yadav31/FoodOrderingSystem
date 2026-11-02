import json
from rest_framework.views import APIView
from django.shortcuts import get_object_or_404
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, IsAdminUser
from django.contrib.admin.views.decorators import staff_member_required
from ..pagination import ConversationPagination
from ..models import Conversation, Message, AgentLog
from .agents import run_food_agent
from rest_framework import status
from decimal import Decimal
from .langchain_agent import run_langchain_food_agent
from django.db.models import Count, Max, Exists, OuterRef, Q
from ..serializers import *
from django.http import StreamingHttpResponse, JsonResponse
from django.contrib.auth.decorators import login_required
from django.views.decorators.http import require_GET
from .event_queue import *



def make_json_serializable(value):
    if isinstance(value, Decimal):
        return float(value)

    if isinstance(value, dict):
        return {
            key: make_json_serializable(item)
            for key, item in value.items()
        }

    if isinstance(value, list):
        return [make_json_serializable(item) for item in value]

    if isinstance(value, tuple):
        return [make_json_serializable(item) for item in value]

    return value



class AIAssistantView(APIView):
   
    permission_classes = [IsAuthenticated]
    
    def get(self, request):
        user = request.user

        conversation = (Conversation.objects.filter(user=user, is_active=True).order_by("-created_at").first())

        if conversation is None:
            conversation = Conversation.objects.create(user=user, is_active=True)

        messages = (Message.objects.filter(conversation=conversation).order_by("create_at"))

        message_data = [
            {
                "id": msg.id,
                "role": msg.role,
                "content": msg.content,
                "food_data": msg.food_data,
            }
            for msg in messages
        ]
        return Response({"conversation_id": conversation.id, "messages": message_data}, status=status.HTTP_200_OK)


    def post(self, request):
        user_message = request.data.get("message")
        user = request.user

        if  not user_message:
            return Response({"error": "Message is required"}, status=status.HTTP_400_BAD_REQUEST)

        user_message = str(user_message).strip()

        if not user_message:
            return Response({"error": "message is required"}, status=status.HTTP_400_BAD_REQUEST)
        
        if len(user_message) > 1000:
            return Response({"error": "Your message is too long, Please keep it under 1000 characters"}, status=status.HTTP_400_BAD_REQUEST)
        
        conversation = (Conversation.objects.filter(user=user, is_active=True).order_by("-created_at").first())

        if conversation is None:
            conversation = Conversation.objects.create(user=user, is_active=True)

        Message.objects.create(conversation=conversation, role="user", content=user_message )

        agent_result = run_food_agent(user_message=user_message, conversation_id=conversation.id, user=user,)

        # agent_result = run_langchain_food_agent(user_message=user_message, conversation_id=conversation.id, user=user,)

        reply = agent_result.get("reply", "I couldn't process your request")
        foods = agent_result.get("foods", [])

        foods = make_json_serializable(foods)

        Message.objects.create(conversation=conversation, role="assistant", content=reply, food_data=foods )

        return Response({ "reply": reply, "foods": foods, "conversation_id": conversation.id }, status=status.HTTP_200_OK)


class ViewAgentLogs(APIView):

    def get(self, request):
        conversations = (Conversation.objects.select_related("user").annotate(message_count=Count("messages", distinct=True),
                last_activity=Max("messages__create_at"),
                support_involved=Exists(
                    AgentLog.objects.filter(
                        conversation=OuterRef("pk"),
                        event_type="support"
                    )
                ),
                manager_involved=Exists(
                    AgentLog.objects.filter(
                        conversation=OuterRef("pk"),
                        event_type="manager"
                    )
                ),

                risk_assessed=Exists(
                    AgentLog.objects.filter(
                        conversation=OuterRef("pk"),
                        event_type="risk"
                    )
                )
            )
            .order_by("-created_at")
        )

        search = request.query_params.get("search", "").strip()

        if search:
            conversations = conversations.filter(
                Q(user__username__icontains=search) |
                Q(user__email__icontains=search) |
                Q(user__first_name__icontains=search) |
                Q(user__last_name__icontains=search)
            )

        paginator = ConversationPagination()
        page = paginator.paginate_queryset(conversations, request)

        serializer = ConversationListSerializer(page, many=True)
        return paginator.get_paginated_response(serializer.data)


class AgentLogDetail(APIView):
    def get(self, request, conversation_id):
        conversation = get_object_or_404(Conversation.objects.select_related("user").prefetch_related("messages", "agent_logs"), id=conversation_id)

        serializers = ConversationDetailSerializer(conversation)

        return Response(serializers.data)
    

@require_GET
def conversation_stream(request, conversation_id):
    q = subscribe(conversation_id)

    def event_stream(conversation_id):
        try:
            while True:
                event = q.get()

                yield f"data: {json.dumps(event)}\n\n"

                if event == DONE:
                    break
        finally:
            unsubscribe(conversation_id, q)

    response =  StreamingHttpResponse(event_stream(conversation_id), content_type="text/event-stream")

    response["Cache-Control"] = "no-cache"
    response["X-Accel-Buffering"] = "no"

    return response