from django.urls import path
from .ai_core.views import AIAssistantView, ViewAgentLogs, AgentLogDetail, conversation_stream

urlpatterns = [
    path('chat/', AIAssistantView.as_view(), name="chat"),
    path('view_agentLogs/', ViewAgentLogs.as_view(), name="view-agent-logs"), 
    path('agent-log-detail/<int:conversation_id>/', AgentLogDetail.as_view(), name="agent-logs-detail"), 
    path('dashboard/stream/<int:conversation_id>/', conversation_stream, name="conversation_stream"), 
]


