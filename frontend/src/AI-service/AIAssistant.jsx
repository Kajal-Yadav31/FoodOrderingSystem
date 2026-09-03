import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import PublicLayout from '../components/PublicLayout'
import { toast } from 'react-toastify';

const AIAssistant = () => {

    const navigate = useNavigate();

    const [message, setMessage] = useState('');

    const suggestedPrompts = [
        {
            icon: "🌶️",
            text: "I want something spicy under ₹300"
        },
        {
            icon: "🍕",
            text: "Show me top rated pizzas"
        },
        {
            icon: "🌿",
            text: "Suggest healthy food options"
        },
        {
            icon: "🌙",
            text: "What's good for dinner tonight?"
        },
        {
            icon: "👥",
            text: "Vegetarian food for two people"
        }
    ];

    const recentConversations = [
        {
            title: "Spicy food under ₹300",
            time: "2 mins ago"
        },
        {
            title: "Dinner suggestions",
            time: "1 hour ago"
        },
        {
            title: "Healthy food options",
            time: "Yesterday"
        }
    ];

    const foodOptions = [
        {
            name: "Schezwan Noodles",
            restaurant: "China Town",
            price: "₹220",
            rating: "4.3",
            image: "/images/noodles.jpg"
        },
        {
            name: "Paneer Chilli",
            restaurant: "Spice Villa",
            price: "₹280",
            rating: "4.4",
            image: "/images/paneer-chilli.jpg"
        },
        {
            name: "Chicken 65",
            restaurant: "Hot Bites",
            price: "₹280",
            rating: "4.5",
            image: "/images/chicken-65.jpg"
        },
        {
            name: "Chilli Potato",
            restaurant: "Tasty Corner",
            price: "₹180",
            rating: "4.2",
            image: "/images/chilli-potato.jpg"
        }
    ];

    const handlePromptClick = (prompt) => {
        setMessage(prompt);
    };

    const handleSendMessage = () => {

        if (!message.trim()) {
            toast.error("Please enter a message");
            return;
        }

        console.log("User message:", message);

        // Later:
        // Send message to Django AI Agent API

        setMessage('');
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    return (
        <PublicLayout>

            <div className="h-[calc(100vh-64px)] bg-gray-50 px-6 py-6">

                <div className="max-w-7xl mx-auto flex gap-6">

                    {/* =====================================================
                        LEFT SIDEBAR
                    ====================================================== */}

                    <div className="hidden lg:flex w-64 bg-white rounded-2xl shadow-sm border border-gray-100 flex-col min-h-[calc(100vh-48px)]">

                        {/* AI Assistant Header */}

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
                                Your smart food companion. Ask anything about food,
                                restaurants or orders.
                            </p>

                            {/* New Conversation */}

                            <button
                                onClick={() => window.location.reload()}
                                className="w-full mt-5 py-2.5 rounded-full border border-red-400 text-red-500 text-sm font-medium hover:bg-red-50 transition"
                            >
                                <span className="mr-2 text-lg">+</span>
                                New Conversation
                            </button>

                        </div>


                        {/* Suggested Prompts */}

                        <div className="p-5">

                            <h3 className="text-sm font-semibold text-gray-800 mb-4">
                                Suggested Prompts
                            </h3>

                            <div className="space-y-3">

                                {suggestedPrompts.map((prompt, index) => (

                                    <button
                                        key={index}
                                        onClick={() => handlePromptClick(prompt.text)}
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


                        {/* Recent Conversations */}

                        <div className="px-5 pb-5">

                            <div className="border-t border-gray-100 pt-5">

                                <h3 className="text-sm font-semibold text-gray-800 mb-4">
                                    Recent Conversations
                                </h3>

                                <div className="space-y-0">

                                    {recentConversations.map((conversation, index) => (

                                        <button
                                            key={index}
                                            className="w-full text-left py-3 border-b border-gray-100 hover:bg-gray-50 transition"
                                        >

                                            <p className="text-sm text-gray-700">
                                                {conversation.title}
                                            </p>

                                            <p className="text-xs text-gray-400 mt-1">
                                                {conversation.time}
                                            </p>

                                        </button>

                                    ))}

                                </div>

                                <button className="w-full text-center text-sm text-red-500 mt-5 hover:text-red-600">
                                    View all conversations
                                </button>

                            </div>

                        </div>

                    </div>


                    {/* =====================================================
                        MAIN CHAT AREA
                    ====================================================== */}

                    <div className="flex-1 h-full bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col overflow-hidden">


                        {/* =================================================
                            AI HEADER
                        ================================================== */}

                        <div className="relative bg-gradient-to-r from-red-50 to-white px-8 py-6 border-b border-gray-100">

                            <div className="flex items-center gap-5">

                                {/* Robot */}

                                <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center text-5xl shadow-sm">
                                    🤖
                                </div>

                                <div>

                                    <h1 className="text-2xl font-bold text-red-500">
                                        Hi! 👋
                                    </h1>

                                    <p className="text-gray-600 mt-2 text-sm">
                                        I'm your AI food assistant. I can help you find
                                        the best dishes, restaurants and more.
                                    </p>

                                    <p className="text-gray-500 text-sm mt-1">
                                        What are you craving today?
                                    </p>

                                </div>

                            </div>

                        </div>


                        {/* =================================================
                            CHAT MESSAGES
                        ================================================== */}

                        <div className="flex-1 overflow-y-auto px-8 py-6 space-y-7">


                            {/* USER MESSAGE */}

                            <div className="flex justify-end">

                                <div className="max-w-md">

                                    <div className="bg-red-100 text-gray-800 px-5 py-3 rounded-2xl rounded-br-md">

                                        <p className="text-sm">
                                            I want something spicy under ₹300
                                        </p>

                                        <div className="flex items-center justify-end gap-2 mt-2">

                                            <span className="text-xs text-gray-400">
                                                11:30 AM
                                            </span>

                                            <span className="text-red-400 text-xs">
                                                ✓✓
                                            </span>

                                        </div>

                                    </div>

                                </div>

                            </div>


                            {/* ASSISTANT MESSAGE */}

                            <div className="flex items-start gap-3">

                                {/* Robot avatar */}

                                <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-xl flex-shrink-0">
                                    🤖
                                </div>


                                <div className="max-w-4xl">

                                    <div className="bg-white border border-gray-100 shadow-sm rounded-2xl rounded-tl-md p-5">

                                        <p className="text-sm text-gray-700 mb-4">
                                            Sure! 🔥 Here are some spicy dishes for you
                                            under ₹300.
                                        </p>



                                        {/* View More */}

                                        <button
                                            className="w-full mt-4 py-2 border border-red-100 rounded-full text-sm text-red-500 hover:bg-red-50 transition"
                                        >
                                            View more options →
                                        </button>

                                    </div>

                                    <p className="text-xs text-gray-400 mt-2">
                                        11:31 AM
                                    </p>

                                </div>

                            </div>


                            {/* =================================================
                                USER MESSAGE 2
                            ================================================== */}

                            <div className="flex justify-end">

                                <div className="max-w-md">

                                    <div className="bg-red-100 text-gray-800 px-5 py-3 rounded-2xl rounded-br-md">

                                        <p className="text-sm">
                                            Show me details of Paneer Chilli
                                        </p>

                                        <div className="flex items-center justify-end gap-2 mt-2">

                                            <span className="text-xs text-gray-400">
                                                11:32 AM
                                            </span>

                                            <span className="text-red-400 text-xs">
                                                ✓✓
                                            </span>

                                        </div>

                                    </div>

                                </div>

                            </div>


                            {/* =================================================
                                DETAILED FOOD RESPONSE
                            ================================================== */}

                            <div className="flex items-start gap-3">

                                <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-xl flex-shrink-0">
                                    🤖
                                </div>


                                <div>

                                    <div className="bg-white border border-gray-100 shadow-sm rounded-2xl rounded-tl-md overflow-hidden">

                                        <div className="flex flex-col md:flex-row max-w-2xl">

                                            {/* Food Image */}

                                            <div className="md:w-64 h-56 md:h-auto bg-gray-100">

                                                <img
                                                    src="/images/paneer-chilli.jpg"
                                                    alt="Paneer Chilli"
                                                    className="w-full h-full object-cover"
                                                />

                                            </div>


                                            {/* Details */}

                                            <div className="p-5 flex-1">

                                                <h3 className="text-xl font-bold text-gray-800">
                                                    Paneer Chilli
                                                </h3>

                                                <p className="text-sm text-gray-500 mt-1">
                                                    Spice Villa
                                                </p>

                                                <div className="flex items-center gap-2 mt-2">

                                                    <span className="text-yellow-500">
                                                        ⭐ 4.4
                                                    </span>

                                                    <span className="text-xs text-gray-400">
                                                        (512 reviews)
                                                    </span>

                                                </div>

                                                <p className="text-lg font-bold text-gray-800 mt-3">
                                                    ₹280
                                                </p>

                                                <p className="text-sm text-gray-500 leading-5 mt-2">
                                                    Crispy paneer cubes cooked in spicy
                                                    chilli sauce with bell peppers and onions.
                                                </p>


                                                {/* Tags */}

                                                <div className="flex flex-wrap gap-2 mt-3">

                                                    <span className="px-2.5 py-1 bg-red-50 text-red-500 text-xs rounded-full">
                                                        🌶️ Spicy
                                                    </span>

                                                    <span className="px-2.5 py-1 bg-green-50 text-green-600 text-xs rounded-full">
                                                        🌿 Veg
                                                    </span>

                                                    <span className="px-2.5 py-1 bg-gray-50 text-gray-500 text-xs rounded-full">
                                                        🕒 20-25 mins
                                                    </span>

                                                </div>


                                                {/* Buttons */}

                                                <div className="flex gap-2 mt-4">

                                                    <button
                                                        onClick={() => toast.success("Paneer Chilli added to cart")}
                                                        className="flex-1 py-2 px-3 border border-red-400 text-red-500 rounded-lg text-sm font-medium hover:bg-red-50 transition"
                                                    >
                                                        Add to Cart
                                                    </button>

                                                    <button
                                                        onClick={() => toast.info("Restaurant details")}
                                                        className="flex-1 py-2 px-3 bg-red-500 text-white rounded-lg text-sm font-medium hover:bg-red-600 transition"
                                                    >
                                                        View Restaurant
                                                    </button>

                                                </div>

                                            </div>

                                        </div>

                                    </div>

                                    <p className="text-xs text-gray-400 mt-2">
                                        11:33 AM
                                    </p>

                                </div>

                            </div>


                            {/* =================================================
                                USER MESSAGE 3
                            ================================================== */}

                            <div className="flex justify-end">

                                <div className="max-w-md">

                                    <div className="bg-red-100 text-gray-800 px-5 py-3 rounded-2xl rounded-br-md">

                                        <p className="text-sm">
                                            Add it to cart
                                        </p>

                                        <div className="flex items-center justify-end gap-2 mt-2">

                                            <span className="text-xs text-gray-400">
                                                11:34 AM
                                            </span>

                                            <span className="text-red-400 text-xs">
                                                ✓✓
                                            </span>

                                        </div>

                                    </div>

                                </div>

                            </div>


                            {/* =================================================
                                ASSISTANT CART CONFIRMATION
                            ================================================== */}

                            <div className="flex items-start gap-3">

                                <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-xl flex-shrink-0">
                                    🤖
                                </div>

                                <div>

                                    <div className="bg-white border border-gray-100 shadow-sm rounded-2xl rounded-tl-md px-5 py-4">

                                        <p className="text-sm text-gray-700">
                                            ✅ Done! Paneer Chilli has been added to
                                            your cart.
                                        </p>

                                        <button
                                            onClick={() => navigate('/cart')}
                                            className="w-full mt-3 py-2 border border-red-100 rounded-full text-sm text-red-500 hover:bg-red-50 transition"
                                        >
                                            🛒 View Cart
                                        </button>

                                    </div>

                                    <p className="text-xs text-gray-400 mt-2">
                                        11:34 AM
                                    </p>

                                </div>

                            </div>

                        </div>


                        {/* =================================================
                            MESSAGE INPUT
                        ================================================== */}

                        <div className="px-6 pb-5 pt-2 bg-white">

                            <div className="flex items-center gap-3 border border-gray-200 rounded-full px-5 py-2 shadow-sm focus-within:border-red-300 transition">

                                <input
                                    type="text"
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    onKeyDown={handleKeyDown}
                                    placeholder="Type your message..."
                                    className="flex-1 outline-none text-sm text-gray-700 bg-transparent py-2"
                                />

                                <button
                                    className="text-gray-400 hover:text-gray-600 text-xl"
                                    title="Attach"
                                >
                                    📎
                                </button>

                                <button
                                    onClick={handleSendMessage}
                                    className="w-11 h-11 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600 transition shadow-sm"
                                >
                                    ➤
                                </button>

                            </div>

                            <p className="text-center text-xs text-gray-400 mt-3">
                                AI Assistant can make mistakes. Please verify important information.
                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </PublicLayout>
    )
}

export default AIAssistant