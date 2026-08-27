from django.db import models
from foodordering.models import User


class Conversation(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='ai_conversations')
    title = models.CharField(max_length=200, blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.user} - {self.title}"


class Message(models.Model):

    ROLE_CHOICES = [
        ('user', 'User'),
        ('assistant', 'Assistant'),
        ('tool', 'Tool'),
    ]

    conversation = models.ForeignKey(Conversation, on_delete=models.CASCADE, related_name='messages')
    role = models.CharField(max_length=20, choices=ROLE_CHOICES)
    content = models.TextField()
    create_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.role} - {self.conversation.id}"


class AgentLog(models.Model):

    EVENT_TYPES = [
        ('agent_start', 'Agent Start'),
        ('tool_call', 'Tool Call'),
        ('tool_result', 'Tool Result'),
        ('final', 'Final Response'),
        ('error', 'Error'),
    ]

    conversation = models.ForeignKey(Conversation, on_delete=models.CASCADE, related_name='agent_logs')
    event_type = models.CharField(max_length=30, choices=EVENT_TYPES)
    tool_name = models.CharField(max_length=100, blank=True, null=True)
    input_data = models.JSONField(blank=True, null=True)
    output_data = models.JSONField(blank=True, null=True)
    message = models.TextField(blank=True, null=True)
    create_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.event_type} - Converstation {self.conversation.id}"