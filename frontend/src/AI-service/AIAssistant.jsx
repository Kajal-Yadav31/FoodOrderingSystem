import React, { useState, useEffect, useRef } from "react";
import PublicLayout from "../components/PublicLayout";
import { toast } from "react-toastify";
import FoodCard from "./FoodCart";

const AIAssistant = () => {

    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([]);
    const [isTyping, setIsTyping] = useState(false);
    const [conversationId, setConversationId] = useState(null);

    const messagesEndRef = useRef(null);

    const userId = localStorage.getItem("userId");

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
            icon: "🥘",
            text: "Show me Punjabi dishes"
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

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth"
        });
    };

    useEffect(() => {
        const storedConversationId =
            localStorage.getItem("conversation_id");

        if (!storedConversationId || !userId) {
            return;
        }

        fetch(
            `http://127.0.0.1:8000/ai-assistant/chat/?conversation_id=${storedConversationId}&user_id=${userId}`
        )
            .then(response => response.json())
            .then(data => {

                const formattedMessages = data.messages.map(msg => ({
                    id: msg.id,
                    role: msg.role,
                    text: msg.content,
                    type:
                        msg.food_data && msg.food_data.length > 0
                            ? "food_results"
                            : "text",
                    foods: msg.food_data || []
                }));

                setMessages(formattedMessages);

                setConversationId(Number(storedConversationId));
            })
            .catch(error => {
                console.error("Error loading conversation:", error);
            });

    }, []);

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const handlePromptClick = (prompt) => {
        setMessage(prompt);
    };

    const handleSendMessage = async () => {

        const userMessage = message.trim();

        if (!userMessage) {
            toast.error("Please enter a message");
            return;
        }

        // Add user message
        setMessages((prev) => [
            ...prev,
            {
                id: Date.now(),
                role: "user",
                type: "text",
                text: userMessage
            }
        ]);

        setMessage("");
        setIsTyping(true);

        try {

            const response = await fetch(
                "http://127.0.0.1:8000/ai-assistant/chat/",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        message: userMessage,
                        user_id: userId,
                        conversation_id: conversationId
                    })
                }
            );

            if (!response.ok) {
                throw new Error("Failed to get AI response");
            }

            const data = await response.json();

            console.log("AI response:", data);

            if (data.conversation_id) {
                setConversationId(data.conversation_id);
                localStorage.setItem(
                    "conversation_id",
                    data.conversation_id
                );
            }

            setMessages((prev) => [
                ...prev,
                {
                    id: Date.now() + 1,
                    role: "assistant",
                    type:
                        data.foods && data.foods.length > 0
                            ? "food_results"
                            : "text",
                    text: data.reply,
                    foods: data.foods || []
                }
            ]);

        } catch (error) {

            console.error(error);

            setMessages((prev) => [
                ...prev,
                {
                    id: Date.now() + 1,
                    role: "assistant",
                    type: "text",
                    text: "Sorry, something went wrong. Please try again."
                }
            ]);

            toast.error("Unable to connect to AI assistant");

        } finally {
            setIsTyping(false);
        }
    };

    const handleKeyDown = (e) => {

        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    const handleAddToCart = (food) => {
        console.log("Add to cart:", food);
        toast.success(`${food.item_name} selected`);
    };
    const handleWishlist = (food) => {
        console.log("Add to wishlist:", food);
        toast.success(`${food.item_name} added to wishlist`);
    };

    const handleNewConversation = () => {
        setMessages([]);
        setMessage("");
        setConversationId(null);

        localStorage.removeItem("conversation_id");
    };

    return (
        <PublicLayout>

            <div className="h-[calc(100vh-64px)] bg-gray-50 px-4 md:px-6 py-4 md:py-6">

                <div className="max-w-7xl mx-auto h-full flex gap-6">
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

                            <button
                                onClick={handleNewConversation}
                                className="w-full mt-5 py-2.5 rounded-xl border border-red-200 text-red-500 text-sm font-medium hover:bg-red-50 transition"
                            >
                                <span className="mr-2 text-lg">+</span>
                                New Conversation
                            </button>

                        </div>

                        <div className="p-5">

                            <h3 className="text-sm font-semibold text-gray-800 mb-4">
                                Try asking
                            </h3>

                            <div className="space-y-3">

                                {suggestedPrompts.map((prompt, index) => (

                                    <button
                                        key={index}
                                        onClick={() =>
                                            handlePromptClick(prompt.text)
                                        }
                                        className="w-full text-left flex items-center gap-3 px-3 py-3 rounded-xl border border-gray-100 hover:border-red-200 hover:bg-red-50 transition group"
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


                    {/* =================================================
                        MAIN CHAT
                    ================================================= */}

                    <main className="flex-1 h-full bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col overflow-hidden">
                        <div className="relative bg-gradient-to-r from-red-50 via-white to-white px-5 md:px-8 py-5 border-b border-gray-100">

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

                                <div className="flex items-center justify-between">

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

                                </div>

                            )}

                        </div>

                        <div className="flex-1 overflow-y-auto px-4 md:px-8 py-6 space-y-6">

                            {messages.map((msg) => (

                                <div key={msg.id}>
                                    {msg.role === "user" && (

                                        <div className="flex justify-end">

                                            <div className="max-w-[80%] md:max-w-md">

                                                <div className="bg-red-500 text-white px-5 py-3 rounded-2xl rounded-br-md shadow-sm">

                                                    <p className="text-sm leading-6">
                                                        {msg.text}
                                                    </p>

                                                </div>

                                                <div className="flex justify-end items-center gap-2 mt-2">

                                                    <span className="text-xs text-gray-400">
                                                        {new Date().toLocaleTimeString(
                                                            [],
                                                            {
                                                                hour: "2-digit",
                                                                minute: "2-digit"
                                                            }
                                                        )}
                                                    </span>

                                                    <span className="text-red-400 text-xs">
                                                        ✓✓
                                                    </span>

                                                </div>

                                            </div>

                                        </div>

                                    )}

                                    {msg.role === "assistant" && (

                                        <div className="flex items-start gap-3">

                                            <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-xl flex-shrink-0">
                                                🤖
                                            </div>


                                            <div className="flex-1 min-w-0 max-w-5xl">
                                                <div className="bg-gray-50 border border-gray-100 rounded-2xl rounded-tl-md px-5 py-4 shadow-sm">

                                                    <p className="text-sm text-gray-700 leading-6">
                                                        {msg.text}
                                                    </p>

                                                </div>

                                                {msg.type === "food_results" &&
                                                    msg.foods?.length > 0 && (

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

                                                                {msg.foods.map((food) => (

                                                                    <FoodCard
                                                                        key={food.id}
                                                                        food={food}
                                                                        onAddToCart={handleAddToCart}
                                                                        onWishlist={handleWishlist}
                                                                    />

                                                                ))}

                                                            </div>

                                                        </div>

                                                    )}

                                                <p className="text-xs text-gray-400 mt-2 ml-1">

                                                    {new Date().toLocaleTimeString(
                                                        [],
                                                        {
                                                            hour: "2-digit",
                                                            minute: "2-digit"
                                                        }
                                                    )}

                                                </p>

                                            </div>

                                        </div>

                                    )}

                                </div>

                            ))}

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

                                                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></span>

                                                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:150ms]"></span>

                                                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:300ms]"></span>

                                            </div>

                                        </div>

                                    </div>

                                </div>

                            )}


                            <div ref={messagesEndRef} />

                        </div>

                        <div className="px-4 md:px-6 pb-4 pt-2 bg-white border-t border-gray-50">

                            <div className="flex items-center gap-3 border border-gray-200 rounded-2xl px-4 py-2 shadow-sm focus-within:border-red-300 focus-within:ring-2 focus-within:ring-red-50 transition">

                                <input
                                    type="text"
                                    value={message}
                                    onChange={(e) =>
                                        setMessage(e.target.value)
                                    }
                                    onKeyDown={handleKeyDown}
                                    disabled={isTyping}
                                    placeholder="Ask me about food, dishes, prices..."
                                    className="flex-1 outline-none text-sm text-gray-700 bg-transparent py-2.5"
                                />

                                <button
                                    onClick={handleSendMessage}
                                    disabled={
                                        isTyping || !message.trim()
                                    }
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

