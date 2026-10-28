import React, { useState, useEffect, useRef, useContext, useCallback } from "react";
import PublicLayout from "../components/PublicLayout";
import { toast } from "react-toastify";
import FoodCard from "./FoodCart";
import axiosInstance from "../utils/axiosInstance";
import { AuthContext } from '../utils/AuthProvider';

const AIAssistant = () => {

    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([]);
    const [isTyping, setIsTyping] = useState(false);
    const [conversationId, setConversationId] = useState(null);
    const [isLoadingHistory, setIsLoadingHistory] = useState(false);

    const { isLoggedIn } = useContext(AuthContext);
    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);
    const isSendingRef = useRef(false);

    const suggestedPrompts = [
        {
            icon: "🌶️",
            text: "I want something spicy under ₹300"
        },
        {
            icon: "🍕",
            text: "Show me pizzas under ₹500"
        },
        {
            icon: "🍝",
            text: "Show me Italian food"
        },
        {
            icon: "🍰",
            text: "Show me desserts under ₹300"
        }
    ];

    const scrollToBottom = useCallback(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth", block: "end"
        });
    }, [])

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping, scrollToBottom]);

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping, scrollToBottom]);


    useEffect(() => {
        let cancelled = false;

        const loadConversation = async () => {
            if (!isLoggedIn) {
                setMessages([]);
                setConversationId(null);
                setMessage("");
                setIsTyping(false);
                setIsLoadingHistory(false);

                isSendingRef.current = false;

                localStorage.removeItem("conversation_id");
                return;
            }

            setIsLoadingHistory(true);

            try {
                const response = await axiosInstance.get("/ai-assistant/chat/");

                if (cancelled) return;

                const data = response.data;

                if (!Array.isArray(data.messages)) {
                    throw new Error(
                        "Invalid conversation history returned by the server."
                    );
                }

                const formattedMessages = data.messages.map((msg) => ({
                    id: msg.id,
                    role: msg.role,
                    text: msg.content,
                    type:
                        Array.isArray(msg.food_data) &&
                            msg.food_data.length > 0
                            ? "food_results"
                            : "text",
                    foods: Array.isArray(msg.food_data)
                        ? msg.food_data
                        : [],
                }));

                setConversationId(data.conversation_id);
                setMessages(formattedMessages);

                if (data.conversation_id != null) {
                    localStorage.setItem(
                        "conversation_id",
                        String(data.conversation_id)
                    );
                }
            } catch (error) {
                if (cancelled) return;
                console.error("Error loading conversation:", error.response?.data || error.message);
                toast.error("Unable to load your chat history. Please refresh and try again.");
            } finally {
                if (!cancelled) {
                    setIsLoadingHistory(false);
                }
            }
        };

        loadConversation();

        return () => {
            cancelled = true;
        };
    }, [isLoggedIn]);

    const handlePromptClick = (prompt) => {
        setMessage(prompt);
        inputRef.current?.focus();
    };

    const handleSendMessage = async () => {
        const userMessage = message.trim();

        if (!userMessage) {
            toast.error("Please enter a message.");
            return;
        }
        if (!isLoggedIn) {
            toast.info("Please log in to use the AI assistant.");
            return;
        }
        if (isSendingRef.current) {
            return;
        }
        if (userMessage.length > 1000) {
            toast.error("Please keep your message under 1000 characters.");
            return;
        }
        isSendingRef.current = true;
        const temporaryUserMessage = {
            id: `user-${Date.now()}`,
            role: "user",
            type: "text",
            text: userMessage,
        };
        setMessages((previousMessages) => [
            ...previousMessages,
            temporaryUserMessage,
        ]);
        setMessage("");
        setIsTyping(true);
        try {
            const response = await axiosInstance.post("/ai-assistant/chat/",
                {
                    message: userMessage,
                    conversation_id: conversationId,
                }
            );
            const data = response.data;
            console.log("AI reply:", data.reply);
            console.log("Structured food items:", data.foods);
            if (data.conversation_id != null) {
                setConversationId(data.conversation_id);
                localStorage.setItem("conversation_id", String(data.conversation_id));
            }
            setMessages((previousMessages) => [
                ...previousMessages,
                {
                    id: `assistant-${Date.now()}`,
                    role: "assistant",
                    type:
                        Array.isArray(data.foods) &&
                            data.foods.length > 0
                            ? "food_results"
                            : "text",
                    text:
                        data.reply ||
                        "I couldn't process your request. Please try again.",
                    foods: Array.isArray(data.foods)
                        ? data.foods
                        : [],
                },
            ]);
        } catch (error) {
            console.error(
                "Error sending message:",
                error.response?.data || error.message
            );
            setMessages((previousMessages) =>
                previousMessages.filter(
                    (msg) => msg.id !== temporaryUserMessage.id
                )
            );
            setMessage(userMessage);

            const statusCode = error.response?.status;

            if (statusCode === 401) {
                toast.error("Your session has expired. Please log in again.");
            } else if (statusCode === 400) {
                const errorData = error.response?.data;
                const errorMessage =
                    errorData?.error ||
                    errorData?.detail ||
                    "Please check your message and try again.";

                toast.error(errorMessage);
            } else {
                toast.error(
                    "Unable to connect to the AI assistant. Please try again."
                );
            }
        } finally {
            isSendingRef.current = false;
            setIsTyping(false);
        }
    };

    const handleKeyDown = (event) => {
        if (
            event.key === "Enter" &&
            !event.shiftKey &&
            !event.nativeEvent?.isComposing
        ) {
            event.preventDefault();
            handleSendMessage();
        }
    };

    return (
        <PublicLayout>
            <div className="h-[calc(100vh-64px)] bg-gray-50 px-4 md:px-6 py-4 md:py-6">
                <div className="max-w-7xl mx-auto h-full flex gap-6">

                    {/* Left sidebar */}
                    <aside className="hidden lg:flex w-64 bg-white rounded-2xl shadow-sm border border-gray-100 flex-col h-full">
                        <div className="p-6 border-b border-gray-100">
                            <div className="flex items-center gap-3">
                                <div className="w-11 h-11 rounded-full bg-red-100 flex items-center justify-center text-xl">
                                    ✨
                                </div>

                                <div>
                                    <h2 className="font-bold text-gray-800 text-lg">
                                        AI Assistant
                                    </h2>

                                    <p className="text-xs text-gray-400">
                                        Food companion
                                    </p>
                                </div>
                            </div>

                            <p className="text-sm text-gray-500 mt-4 leading-6">
                                Your smart food companion. Ask me about
                                dishes, prices, categories and more.
                            </p>
                        </div>

                        <div className="p-5">
                            <h3 className="text-sm font-semibold text-gray-800 mb-4">
                                Try asking
                            </h3>

                            <div className="space-y-3">
                                {suggestedPrompts.map((prompt) => (
                                    <button
                                        key={prompt.text}
                                        type="button"
                                        onClick={() =>
                                            handlePromptClick(prompt.text)
                                        }
                                        disabled={isTyping || isLoadingHistory}
                                        className="w-full text-left flex items-center gap-3 px-3 py-3 rounded-xl border border-gray-100 hover:border-red-200 hover:bg-red-50 transition group disabled:opacity-50"
                                    >
                                        <span className="text-lg">
                                            {prompt.icon}
                                        </span>

                                        <span className="text-xs text-gray-600 group-hover:text-gray-800 leading-5">
                                            {prompt.text}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </aside>

                    {/* Main chat */}
                    <main className="flex-1 h-full bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col overflow-hidden">

                        {/* Header */}
                        <div className="bg-gradient-to-r from-red-50 via-white to-white px-5 md:px-8 py-5 border-b border-gray-100">
                            {messages.length === 0 ? (
                                <div className="flex items-center gap-4">
                                    <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-red-100 flex items-center justify-center text-3xl md:text-4xl shadow-sm">
                                        🤖
                                    </div>

                                    <div>
                                        <h1 className="text-xl md:text-2xl font-bold text-gray-800">
                                            Hi! 👋
                                        </h1>

                                        <p className="text-sm text-gray-500 mt-1">
                                            I'm your AI food assistant.
                                            Tell me what you're craving.
                                        </p>
                                    </div>
                                </div>
                            ) : (
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center">
                                        🤖
                                    </div>

                                    <div>
                                        <h2 className="font-semibold text-gray-800">
                                            AI Food Assistant
                                        </h2>

                                        <p className="text-xs text-green-500">
                                            ● Online
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto px-4 md:px-8 py-6 space-y-6">

                            {isLoadingHistory && messages.length === 0 && (
                                <div className="text-center text-sm text-gray-400 py-6">
                                    Loading your conversation...
                                </div>
                            )}

                            {!isLoadingHistory &&
                                messages.length === 0 && (
                                    <div className="text-center text-sm text-gray-400 py-6">
                                        Ask me to find food, compare prices,
                                        or suggest dishes.
                                    </div>
                                )}

                            {messages.map((msg) => (
                                <div key={msg.id}>
                                    {/* User message */}
                                    {msg.role === "user" && (
                                        <div className="flex justify-end">
                                            <div className="max-w-[80%] md:max-w-md">
                                                <div className="bg-red-500 text-white px-5 py-3 rounded-2xl rounded-br-md shadow-sm">
                                                    <p className="text-sm leading-6 whitespace-pre-wrap break-words">
                                                        {msg.text}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Assistant message */}
                                    {msg.role === "assistant" && (
                                        <div className="flex items-start gap-3">
                                            <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-xl flex-shrink-0">
                                                🤖
                                            </div>

                                            <div className="flex-1 min-w-0 max-w-5xl">
                                                <div className="bg-gray-50 border border-gray-100 rounded-2xl rounded-tl-md px-5 py-4 shadow-sm">
                                                    <p className="text-sm text-gray-700 leading-6 whitespace-pre-wrap break-words">
                                                        {msg.text}
                                                    </p>
                                                </div>

                                                {msg.type === "food_results" &&
                                                    msg.foods.length > 0 && (
                                                        <div className="mt-4">
                                                            <div className="flex items-center justify-between mb-3">
                                                                <h3 className="text-sm font-semibold text-gray-800">
                                                                    Food suggestions
                                                                </h3>

                                                                <span className="text-xs text-gray-400">
                                                                    {msg.foods.length}{" "}
                                                                    {msg.foods.length === 1
                                                                        ? "item"
                                                                        : "items"}
                                                                </span>
                                                            </div>

                                                            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                                                {msg.foods.map(
                                                                    (food, index) => (
                                                                        <FoodCard
                                                                            key={
                                                                                food.id ??
                                                                                `${msg.id}-food-${index}`
                                                                            }
                                                                            food={food}
                                                                        />
                                                                    )
                                                                )}
                                                            </div>
                                                        </div>
                                                    )}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}

                            {/* Assistant typing indicator */}
                            {isTyping && (
                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-xl flex-shrink-0">
                                        🤖
                                    </div>

                                    <div className="bg-gray-50 border border-gray-100 shadow-sm rounded-2xl rounded-tl-md px-5 py-4">
                                        <div className="flex items-center gap-3">
                                            <span className="text-sm text-gray-500">
                                                Finding something delicious
                                            </span>

                                            <div className="flex gap-1">
                                                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" />
                                                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:150ms]" />
                                                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:300ms]" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div ref={messagesEndRef} />
                        </div>

                        {/* Message input */}
                        <div className="px-4 md:px-6 pb-4 pt-2 bg-white border-t border-gray-50">
                            <div className="flex items-center gap-3 border border-gray-200 rounded-2xl px-4 py-2 shadow-sm focus-within:border-red-300 focus-within:ring-2 focus-within:ring-red-50 transition">
                                <input
                                    ref={inputRef}
                                    type="text"
                                    value={message}
                                    onChange={(event) =>
                                        setMessage(event.target.value)
                                    }
                                    onKeyDown={handleKeyDown}
                                    disabled={
                                        isTyping ||
                                        isLoadingHistory ||
                                        !isLoggedIn
                                    }
                                    maxLength={1000}
                                    placeholder={
                                        isLoggedIn
                                            ? "Ask me about food, dishes, prices..."
                                            : "Please log in to chat..."
                                    }
                                    className="flex-1 outline-none text-sm text-gray-700 bg-transparent py-2.5 disabled:cursor-not-allowed"
                                />

                                <button
                                    type="button"
                                    onClick={handleSendMessage}
                                    disabled={
                                        isTyping ||
                                        isLoadingHistory ||
                                        !message.trim() ||
                                        !isLoggedIn
                                    }
                                    aria-label="Send message"
                                    className="w-11 h-11 rounded-xl bg-red-500 text-white flex items-center justify-center hover:bg-red-600 active:scale-95 transition shadow-sm disabled:opacity-40 disabled:cursor-not-allowed"
                                >
                                    ➤
                                </button>
                            </div>

                            <p className="text-center text-xs text-gray-400 mt-2">
                                AI can make mistakes. Please verify important
                                information.
                            </p>
                        </div>
                    </main>
                </div>
            </div>
        </PublicLayout>
    );
};

export default AIAssistant;

