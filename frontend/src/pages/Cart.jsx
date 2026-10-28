import React, { useEffect, useState, useContext } from 'react'
import PublicLayout from '../components/PublicLayout'
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from "../context/CartContext";
import { AuthContext } from "../utils/AuthProvider";
import axiosInstance from "../utils/axiosInstance";
import FoodTypeBadge from "../components/FoodTypeBadge";

import {
    Minus,
    Plus,
    Trash2,
    ShoppingBag,
    ArrowRight,
} from "lucide-react";

import { toast } from 'react-toastify';

const Cart = () => {

    const [cartItems, setCartItems] = useState([]);
    const { isLoggedIn } = useContext(AuthContext);
    const { setCartCount } = useCart()
    const navigate = useNavigate();

    const fetchCartItems = async () => {
        try {
            const response = await axiosInstance.get("cart/");
            setCartItems(response.data);
            setCartCount(response.data.length);
        } catch (error) {
            console.error(
                "Failed to fetch cart:",
                error.response?.data || error
            );
        }
    };

    useEffect(() => {

        if (!isLoggedIn) {
            setCartItems([])
            setCartCount(0)
            navigate('/login');
            return;
        }
        fetchCartItems()
    }, [isLoggedIn, navigate, setCartCount]);


    const updateQuantity = async (orderId, newQty) => {
        if (newQty < 1) return;

        try {
            await axiosInstance.put("cart-update_quantity/", { orderId: orderId, quantity: newQty, })

            setCartItems((previousItems) =>
                previousItems.map((item) =>
                    item.id === orderId ? { ...item, quantity: newQty } : item
                )
            )
            toast.success("Quantity updated successfully")
        } catch (error) {
            console.error(error);
            toast.error(error.response?.data?.message || error.response?.data?.detail || "Failed to update quantity");
        }
    };


    const removeItem = async (id) => {
        try {
            const response = await axiosInstance.delete(`cart-remove/${id}/`);
            setCartItems((previousItems) => {
                const updatedItems = previousItems.filter((item) => item.id != id)
                setCartCount(updatedItems.length)
                return updatedItems
            })
            toast.success(response.data.message || "Item removed from cart")
        } catch (error) {
            console.error(error);
            toast.error(error.response?.data?.message || error.response?.data?.detail || "Failed to remove item");
        }
    };

    // TOTAL PRICE
    const totalPrice = cartItems.reduce(
        (total, item) =>
            total + (Number(item.food.item_price) * item.quantity),
        0
    );

    const deliveryFee = totalPrice > 0 ? 40 : 0;
    const taxes = totalPrice > 0 ? 20 : 0;
    const grandTotal = totalPrice + deliveryFee + taxes;

    return (

        <PublicLayout>

            <section className="min-h-screen bg-gray-50 py-14">

                <div className="max-w-7xl mx-auto px-6">

                    {/* Heading */}
                    <div className="flex items-center gap-4 mb-10">

                        <div className="bg-red-100 p-4 rounded-2xl">
                            <ShoppingBag className="text-red-500" size={30} />
                        </div>

                        <div>

                            <h1 className="text-4xl font-extrabold text-gray-800">
                                Your Cart
                            </h1>

                            <p className="text-gray-500 mt-1">
                                {cartItems.length} Items Added
                            </p>

                        </div>

                    </div>

                    {cartItems.length === 0 ? (

                        <div className="bg-white rounded-3xl shadow-lg py-24 text-center">

                            <ShoppingBag
                                size={80}
                                className="mx-auto text-red-300"
                            />

                            <h2 className="text-3xl font-bold text-gray-700 mt-6">
                                Your Cart is Empty
                            </h2>

                            <p className="text-gray-500 mt-3 mb-8">
                                Looks like you haven't added anything yet.
                            </p>

                            <Link
                                to={'/'}
                                className="mt-8 bg-red-500 hover:bg-red-600 text-white px-8 py-4 rounded-2xl font-semibold transition duration-300"
                            >
                                Explore Foods
                            </Link>

                        </div>

                    ) : (

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

                            {/* LEFT SIDE */}
                            <div className="lg:col-span-2 space-y-6">

                                {cartItems.map((item) => (

                                    <div
                                        key={item.id}
                                        className="bg-white rounded-3xl shadow-md p-5 flex flex-col md:flex-row gap-6 items-center relative"
                                    >
                                        <div className="absolute top-4 left-4 z-10">
                                            <FoodTypeBadge foodType={item.food.food_type} />
                                        </div>

                                        {/* IMAGE */}
                                        <img
                                            src={`http://127.0.0.1:8000${item.food.image}`}
                                            alt={item.food.item_name}
                                            className="w-40 h-40 object-cover rounded-2xl"
                                        />

                                        {/* CONTENT */}
                                        <div className="flex-1 w-full">

                                            <div className="flex justify-between">

                                                <div>

                                                    <h2 className="text-2xl font-bold text-gray-800">
                                                        {item.food.item_name}
                                                    </h2>

                                                    <p className="text-gray-500 mt-2">
                                                        {item.food.item_description}
                                                    </p>

                                                </div>

                                                <button
                                                    onClick={() => removeItem(item.id)}
                                                    className="text-red-500 hover:bg-red-100 p-3 rounded-full transition duration-300"
                                                >
                                                    <Trash2 size={22} />
                                                </button>

                                            </div>

                                            {/* BOTTOM */}
                                            <div className="flex flex-col md:flex-row justify-between items-center mt-8 gap-5">

                                                {/* QUANTITY */}
                                                <div className="flex items-center border rounded-2xl overflow-hidden">

                                                    <button
                                                        onClick={() =>
                                                            updateQuantity(
                                                                item.id,
                                                                item.quantity - 1
                                                            )
                                                        }
                                                        className="px-5 py-3 bg-gray-100 hover:bg-gray-200 disabled:opacity-50"
                                                        disabled={item.quantity <= 1}
                                                    >
                                                        <Minus size={18} />
                                                    </button>

                                                    <span className="px-8 font-bold text-lg">
                                                        {item.quantity}
                                                    </span>

                                                    <button
                                                        onClick={() =>
                                                            updateQuantity(
                                                                item.id,
                                                                item.quantity + 1
                                                            )
                                                        }
                                                        className="px-5 py-3 bg-gray-100 hover:bg-gray-200"
                                                    >
                                                        <Plus size={18} />
                                                    </button>

                                                </div>

                                                {/* PRICE */}
                                                <div className="text-3xl font-extrabold text-red-500">

                                                    ₹{(
                                                        item.food.item_price * item.quantity
                                                    ).toFixed(2)}

                                                </div>

                                            </div>

                                        </div>

                                    </div>

                                ))}

                            </div>

                            {/* RIGHT SIDE */}
                            <div>

                                <div className="bg-white rounded-3xl shadow-lg p-8 sticky top-28">

                                    <h2 className="text-3xl font-bold text-gray-800">
                                        Order Summary
                                    </h2>

                                    {/* SUMMARY */}
                                    <div className="mt-8 space-y-5">

                                        <div className="flex justify-between text-gray-600">

                                            <span>Subtotal</span>

                                            <span>
                                                ₹{totalPrice.toFixed(2)}
                                            </span>

                                        </div>

                                        <div className="flex justify-between text-gray-600">

                                            <span>Delivery Fee</span>

                                            <span>
                                                ₹{deliveryFee}
                                            </span>

                                        </div>

                                        <div className="flex justify-between text-gray-600">

                                            <span>Taxes</span>

                                            <span>
                                                ₹{taxes}
                                            </span>

                                        </div>

                                        <div className="border-t pt-5 flex justify-between text-2xl font-extrabold text-gray-800">

                                            <span>Total</span>

                                            <span className="text-red-500">
                                                ₹{grandTotal.toFixed(2)}
                                            </span>

                                        </div>

                                    </div>

                                    {/* CHECKOUT BUTTON */}
                                    <button className="w-full mt-10 bg-red-500 hover:bg-red-600 text-white py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition duration-300 shadow-lg" onClick={() => navigate("/payment")}>

                                        Proceed To Checkout
                                        <ArrowRight size={22} />

                                    </button>

                                </div>

                            </div>

                        </div>

                    )}

                </div>

            </section>

        </PublicLayout>
    );
};

export default Cart;