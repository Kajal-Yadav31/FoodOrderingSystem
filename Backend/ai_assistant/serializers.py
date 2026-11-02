from rest_framework import serializers
from .models import *



class MessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = Message
        fields = ["id", "role", "content", "food_data", "create_at",]


class AgentLogSerializer(serializers.ModelSerializer):
    class Meta:
        model = AgentLog
        fields = ["id", "event_type", "message", "create_at",]


class ConversationDetailSerializer(serializers.ModelSerializer):
    customer_name = serializers.SerializerMethodField()
    customer_email = serializers.EmailField(source="user.email", read_only=True)
    messages = MessageSerializer(many=True, read_only=True)
    agentlogs = AgentLogSerializer(source="agent_logs", many=True, read_only=True)
    message_count = serializers.SerializerMethodField()
    event_count = serializers.SerializerMethodField()

    class Meta:
        model = Conversation
        fields = ["id", "customer_name", "customer_email", "created_at", "is_active", "messages", "agentlogs", "message_count", "event_count",]

    def get_customer_name(self, obj):
        return obj.user.get_full_name() or obj.user.username

    def get_message_count(self, obj):
        return len(obj.messages.all())

    def get_event_count(self, obj):
        return len(obj.agent_logs.all())
    

class ConversationListSerializer(serializers.ModelSerializer):
    customer_name = serializers.SerializerMethodField()
    customer_email = serializers.EmailField(source="user.email", read_only=True)
    message_count = serializers.IntegerField(read_only=True)
    last_activity = serializers.DateTimeField(read_only=True)
    support_involved = serializers.BooleanField(read_only=True)
    manager_involved = serializers.BooleanField(read_only=True)
    risk_assessed = serializers.BooleanField(read_only=True)

    class Meta:
        model = Conversation
        fields = ["id", "customer_name", "customer_email", "message_count", "last_activity", "support_involved", "manager_involved", "risk_assessed", "created_at", "is_active",]

    def get_customer_name(self, obj):
        return obj.user.get_full_name() or obj.user.username
    