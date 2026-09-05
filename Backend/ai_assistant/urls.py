from django.urls import path
from .ai_core.views import AIAssistantView

urlpatterns = [
    path('chat/', AIAssistantView.as_view(), name="chat")
]