
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import {
    ArrowLeft,
    MessageSquare,
    Activity,
    User,
    Bot,
} from "lucide-react";

import AdminLayout from "../components/AdminLayout";

const AgentLogDetail = () => {
    const { conversation_id } = useParams();
    const navigate = useNavigate();

    const [conversation, setConversation] = useState(null);
    const [messages, setMessages] = useState([]);
    const [agentLogs, setAgentLogs] = useState([]);

    const [loading, setLoading] = useState(true);
    const [isAgentWorking, setIsAgentWorking] = useState(false);

    useEffect(() => {
        const fetchConversation = async () => {
            try {
                setLoading(true);

                const response = await fetch(
                    `http://127.0.0.1:8000/api/ai-assistant/agent-log-detail/${conversation_id}/`,
                    {
                        method: "GET",

                    }
                );

                if (!response.ok) {
                    throw new Error("Failed to load conversation");
                }

                const data = await response.json();

                setConversation(data);
                setMessages(data.messages || []);
                setAgentLogs(data.agentlogs || []);

            } catch (error) {
                console.error(error);
                toast.error("Unable to load conversation");
            } finally {
                setLoading(false);
            }
        };

        fetchConversation();
    }, [conversation_id]);


    // Listen for live agent events
    useEffect(() => {
        if (!conversation_id) return;

        const source = new EventSource(
            `http://127.0.0.1:8000/api/ai-assistant/dashboard/stream/${conversation_id}/`,

        );

        source.onmessage = (event) => {
            try {
                const data = JSON.parse(event.data);
                const currentTime = new Date().toISOString();

                // Agent finished working
                if (data.type === "done") {
                    setIsAgentWorking(false);
                    return;
                }

                // New customer message
                if (data.type === "message" && data.role === "user") {
                    setMessages((prev) => [
                        ...prev,
                        {
                            id: Date.now(),
                            role: "user",
                            content: data.message,
                            create_at: currentTime,
                        },
                    ]);

                    setIsAgentWorking(true);
                    return;
                }

                // Final AI response
                if (data.type === "final") {
                    setMessages((prev) => [
                        ...prev,
                        {
                            id: Date.now(),
                            role: "assistant",
                            content: data.message,
                            create_at: currentTime,
                        },
                    ]);

                    setAgentLogs((prev) => [
                        ...prev,
                        {
                            id: Date.now(),
                            event_type: "final",
                            message: data.message,
                            create_at: currentTime,
                        },
                    ]);

                    setIsAgentWorking(false);
                    return;
                }

                // Tool calls, tool results and other agent events
                setAgentLogs((prev) => [
                    ...prev,
                    {
                        id: Date.now(),
                        event_type: data.type,
                        message: data.message,
                        create_at: currentTime,
                    },
                ]);

                setIsAgentWorking(true);

            } catch (error) {
                console.error("SSE event error:", error);
            }
        };

        source.onerror = (error) => {
            // EventSource automatically tries to reconnect.
            console.error("SSE connection error:", error);
        };

        return () => {
            source.close();
        };

    }, [conversation_id]);


    // Format date
    const formatDate = (date) => {
        if (!date) return "-";

        return new Date(date).toLocaleString("en-IN");
    };


    // Agent activity colors
    const getAgentStyle = (type) => {
        switch (type) {
            case "tool_call":
                return "bg-blue-100 text-blue-700";

            case "tool_result":
                return "bg-green-100 text-green-700";

            case "manager":
                return "bg-purple-100 text-purple-700";

            case "risk":
                return "bg-orange-100 text-orange-700";

            case "final":
                return "bg-rose-100 text-rose-700";

            default:
                return "bg-gray-100 text-gray-700";
        }
    };


    if (loading) {
        return (
            <AdminLayout>
                <div className="flex justify-center items-center min-h-[400px]">
                    <p className="text-rose-600 font-medium">
                        Loading conversation...
                    </p>
                </div>
            </AdminLayout>
        );
    }


    if (!conversation) {
        return (
            <AdminLayout>
                <div className="p-6 text-center">
                    <p className="text-gray-600">Conversation not found.</p>

                    <button
                        onClick={() => navigate(-1)}
                        className="mt-4 text-rose-600"
                    >
                        Go Back
                    </button>
                </div>
            </AdminLayout>
        );
    }


    return (
        <AdminLayout>
            <div className="p-4 md:p-6">

                {/* Header */}
                <div className="flex items-center gap-3 mb-6">

                    <button
                        onClick={() => navigate(-1)}
                        className="p-2 rounded-lg hover:bg-rose-50 text-rose-600"
                    >
                        <ArrowLeft size={20} />
                    </button>

                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">
                            Conversation Details
                        </h1>

                        <p className="text-sm text-gray-500">
                            Conversation ID: {conversation.id}
                        </p>
                    </div>
                </div>


                {/* Customer Information */}
                <div className="bg-white rounded-xl shadow-sm border border-rose-100 p-5 mb-6">

                    <div className="flex flex-col md:flex-row md:justify-between gap-4">

                        <div>
                            <h2 className="font-semibold text-gray-800">
                                {conversation.customer_name || "Customer"}
                            </h2>

                            <p className="text-sm text-gray-500">
                                {conversation.customer_email || ""}
                            </p>
                        </div>

                        <div>
                            <span className={`px-3 py-1 rounded-full text-sm ${conversation.is_active
                                ? "bg-green-100 text-green-700"
                                : "bg-gray-100 text-gray-600"
                                }`}>
                                {conversation.is_active ? "Active" : "Inactive"}
                            </span>
                        </div>

                    </div>

                    <p className="text-xs text-gray-400 mt-3">
                        Started: {formatDate(conversation.created_at)}
                    </p>
                </div>


                {/* Main Panels */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                    {/* Chat Transcript */}
                    <div className="bg-white rounded-xl shadow-sm border border-rose-100">

                        <div className="flex items-center gap-2 p-4 border-b border-rose-100">
                            <MessageSquare className="text-rose-600" size={20} />

                            <h2 className="font-semibold text-gray-800">
                                Chat Transcript ({messages.length})
                            </h2>
                        </div>


                        <div className="h-[550px] overflow-y-auto p-4 space-y-4">

                            {messages.map((message) => {
                                const isUser = message.role === "user";

                                return (
                                    <div
                                        key={message.id}
                                        className={`flex gap-2 ${isUser ? "justify-end" : "justify-start"
                                            }`}
                                    >

                                        {!isUser && (
                                            <div className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center">
                                                <Bot size={17} className="text-rose-600" />
                                            </div>
                                        )}

                                        <div className={`max-w-[80%] rounded-xl p-3 ${isUser
                                            ? "bg-rose-600 text-white"
                                            : "bg-gray-100 text-gray-800"
                                            }`}>

                                            <p className="text-sm whitespace-pre-wrap">
                                                {message.content}
                                            </p>

                                            <p className={`text-xs mt-2 ${isUser ? "text-rose-100" : "text-gray-400"
                                                }`}>
                                                {formatDate(message.create_at || message.created_at)}
                                            </p>

                                        </div>

                                        {isUser && (
                                            <div className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center">
                                                <User size={17} className="text-rose-600" />
                                            </div>
                                        )}

                                    </div>
                                );
                            })}

                        </div>
                    </div>


                    {/* Agent Activity */}
                    <div className="bg-white rounded-xl shadow-sm border border-rose-100">

                        <div className="flex items-center gap-2 p-4 border-b border-rose-100">
                            <Activity className="text-rose-600" size={20} />

                            <h2 className="font-semibold text-gray-800">
                                Agent Activity ({agentLogs.length})
                            </h2>
                        </div>


                        <div className="h-[550px] overflow-y-auto p-4">

                            <div className="space-y-4">

                                {agentLogs.map((log) => (
                                    <div
                                        key={log.id}
                                        className="border-l-2 border-rose-200 pl-4 relative"
                                    >

                                        <div className="absolute -left-[6px] top-1 w-3 h-3 rounded-full bg-rose-500"></div>

                                        <div className="flex flex-wrap items-center gap-2 mb-2">

                                            <span className={`px-2 py-1 rounded-md text-xs font-semibold ${getAgentStyle(log.event_type)}`}>
                                                {log.event_type}
                                            </span>

                                            <span className="text-xs text-gray-400">
                                                {formatDate(log.create_at || log.created_at)}
                                            </span>

                                        </div>

                                        <p className="text-sm text-gray-700 break-words">
                                            {log.message}
                                        </p>

                                    </div>
                                ))}


                                {/* Working indicator */}
                                {isAgentWorking && (
                                    <div className="flex items-center gap-2 py-3 text-rose-600">

                                        <div className="w-4 h-4 rounded-full border-2 border-rose-200 border-t-rose-600 animate-spin"></div>

                                        <span className="text-sm">
                                            Agent is working...
                                        </span>

                                    </div>
                                )}

                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </AdminLayout>
    );
};

export default AgentLogDetail;
