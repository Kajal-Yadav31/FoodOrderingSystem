import React, { useState, useContext, useEffect } from 'react';
import PublicLayout from '../components/PublicLayout';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from "../utils/AuthProvider";
import axiosInstance from "../utils/axiosInstance";
import { useCart } from "../context/CartContext";

import {
    CreditCard,
    Wallet,
    Landmark,
    Smartphone,
    ShieldCheck,
    ArrowLeft,
    CheckCircle2,
    Truck,
    MapPin,
    User,
    Phone,
} from "lucide-react";

import { toast } from 'react-toastify';

const PaymentsPage = () => {

    const navigate = useNavigate();
    const [cartItems, setCartItems] = useState([]);
    const { isLoggedIn } = useContext(AuthContext);
    const { setCartCount } = useCart();
    const [paymentMode, setPaymentMode] = useState('');
    const [address, setAddress] = useState({
        fullName: '',
        phone: '',
        address: ''
    });

    const [cardDetails, setCardDetails] = useState({
        cardNumber: '',
        cardHolder: '',
        expiry: '',
        cvv: ''
    });

    const handlePlaceOrder = async () => {
        if (!isLoggedIn) {
            setCartItems([]);
            return;
        }
        if (
            !address.fullName.trim() ||
            !address.phone.trim() ||
            !address.address.trim()
        ) {
            toast.error("Please fill delivery details");
            return;
        }
        if (!paymentMode) {
            toast.error("Please select payment method");
            return;
        }
        if (paymentMode === 'online') {
            if (
                !cardDetails.cardNumber ||
                !cardDetails.cardHolder ||
                !cardDetails.expiry ||
                !cardDetails.cvv
            ) {
                toast.error("Please fill all card details");
                return;
            }
            toast.success("Online Payment Successful");
        } else {
            toast.success("Order Placed With Cash On Delivery");
        }
        try {
            const response = await axiosInstance.post("place_order/", {
                fullName: address.fullName.trim(),
                phone: address.phone.trim(),
                address: address.address.trim(),
                paymentMode: "cod",
            });
            setCartItems([])
            setCartCount(0)
            toast.success(response.data.message || "Your order has been placed successfully!")
            navigate("/my-orders", { replace: true })

        } catch (error) {
            console.error("Place order failed:", error.response?.status, error.response?.data || error.message);

            toast.error("Error connecting to server");
        }
    };

    useEffect(() => {
        if (!isLoggedIn) {
            setCartItems([]);
            return;
        }
        const fetchCartItems = async () => {
            try {
                const response = await axiosInstance.get("cart/");
                console.log("Cart API response:", response.data);

                const items = Array.isArray(response.data)
                    ? response.data
                    : response.data?.cart_items ??
                    response.data?.cart ??
                    response.data?.results ??
                    [];

                console.log("Cart items:", items);

                setCartItems(items);
            } catch (error) {
                console.error("Error fetching cart items:", error);
                toast.error("Failed to load cart items.");
            }
        };

        fetchCartItems();
    }, [isLoggedIn, navigate]);

    const totalPrice = cartItems.reduce((total, item) => {
        const price = Number(
            item.food?.item_price ?? item.item_price ?? 0
        );

        const quantity = Number(item.quantity ?? 0);

        return total + price * quantity;
    }, 0);

    const deliveryFee = totalPrice > 0 ? 40 : 0;
    const taxes = totalPrice > 0 ? 20 : 0;
    const grandTotal = totalPrice + deliveryFee + taxes;

    return (

        <PublicLayout>

            <div className="min-h-screen bg-gray-50 py-14 px-6">

                <div className="max-w-7xl mx-auto">

                    {/* HEADER */}
                    <div className="flex items-center gap-4 mb-10">

                        <button
                            onClick={() => navigate(-1)}
                            className="bg-white shadow-md p-3 rounded-2xl hover:bg-red-50 transition duration-300"
                        >

                            <ArrowLeft
                                className="text-red-500"
                                size={24}
                            />

                        </button>

                        <div>

                            <h1 className="text-4xl font-extrabold text-gray-800">
                                Checkout
                            </h1>

                            <p className="text-gray-500 mt-2">
                                Delivery details & payment
                            </p>

                        </div>

                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

                        {/* LEFT SIDE */}
                        <div className="lg:col-span-2 space-y-8">

                            {/* DELIVERY ADDRESS */}
                            <div className="bg-white rounded-3xl shadow-lg p-8">

                                <div className="flex items-center gap-4">

                                    <div className="bg-red-100 p-4 rounded-2xl">

                                        <MapPin
                                            className="text-red-500"
                                            size={28}
                                        />

                                    </div>

                                    <div>

                                        <h2 className="text-2xl font-bold text-gray-800">
                                            Delivery Address
                                        </h2>

                                        <p className="text-gray-500 mt-1">
                                            Enter delivery information
                                        </p>

                                    </div>

                                </div>

                                <div className="mt-8 space-y-6">

                                    {/* NAME */}
                                    <div>

                                        <label className="block text-gray-700 font-semibold mb-3">
                                            Full Name *
                                        </label>

                                        <div className="relative">

                                            <User
                                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                                size={20}
                                            />

                                            <input
                                                type="text"
                                                placeholder="Enter full name"
                                                value={address.fullName}
                                                onChange={(e) =>
                                                    setAddress({
                                                        ...address,
                                                        fullName: e.target.value
                                                    })
                                                }
                                                className="w-full border border-gray-200 rounded-2xl pl-12 pr-5 py-4 outline-none focus:ring-2 focus:ring-red-400"
                                            />

                                        </div>

                                    </div>

                                    {/* PHONE */}
                                    <div>

                                        <label className="block text-gray-700 font-semibold mb-3">
                                            Phone Number *
                                        </label>

                                        <div className="relative">

                                            <Phone
                                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                                size={20}
                                            />

                                            <input
                                                type="text"
                                                placeholder="Enter phone number"
                                                value={address.phone}
                                                onChange={(e) =>
                                                    setAddress({
                                                        ...address,
                                                        phone: e.target.value
                                                    })
                                                }
                                                className="w-full border border-gray-200 rounded-2xl pl-12 pr-5 py-4 outline-none focus:ring-2 focus:ring-red-400"
                                            />

                                        </div>

                                    </div>

                                    {/* ADDRESS */}
                                    <div>

                                        <label className="block text-gray-700 font-semibold mb-3">
                                            Full Address *
                                        </label>

                                        <textarea
                                            rows="4"
                                            placeholder="Enter complete address"
                                            value={address.address}
                                            onChange={(e) =>
                                                setAddress({
                                                    ...address,
                                                    address: e.target.value
                                                })
                                            }
                                            className="w-full border border-gray-200 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-red-400 resize-none"
                                        ></textarea>

                                    </div>

                                </div>

                            </div>

                            {/* PAYMENT METHODS */}
                            <div className="bg-white rounded-3xl shadow-lg p-8">

                                <h2 className="text-2xl font-bold text-gray-800">
                                    Select Payment Method *
                                </h2>

                                <div className="space-y-6 mt-8">

                                    {/* COD */}
                                    <label className="block cursor-pointer">

                                        <div className={`border-2 rounded-3xl p-6 transition duration-300 hover:shadow-lg
                                            
                                            ${paymentMode === 'cod'
                                                ? 'border-green-500 bg-green-50'
                                                : 'border-gray-200 bg-white'
                                            }
                                        `}>

                                            <div className="flex items-center justify-between">

                                                <div className="flex items-center gap-5">

                                                    <div className="bg-green-100 p-4 rounded-2xl">

                                                        <Truck
                                                            className="text-green-600"
                                                            size={30}
                                                        />

                                                    </div>

                                                    <div>

                                                        <h3 className="text-2xl font-bold text-gray-800">
                                                            Cash On Delivery
                                                        </h3>

                                                        <p className="text-gray-500 mt-1">
                                                            Pay after delivery
                                                        </p>

                                                    </div>

                                                </div>

                                                <input
                                                    type="radio"
                                                    name="payment"
                                                    checked={paymentMode === 'cod'}
                                                    onChange={() =>
                                                        setPaymentMode('cod')
                                                    }
                                                    className="w-5 h-5 accent-red-500"
                                                />

                                            </div>

                                        </div>

                                    </label>

                                    {/* ONLINE PAYMENT */}
                                    <label className="block cursor-pointer">

                                        <div className={`border-2 rounded-3xl p-6 transition duration-300 hover:shadow-lg
                                            
                                            ${paymentMode === 'online'
                                                ? 'border-red-500 bg-red-50'
                                                : 'border-gray-200 bg-white'
                                            }
                                        `}>

                                            <div className="flex items-center justify-between">

                                                <div className="flex items-center gap-5">

                                                    <div className="bg-red-500 p-4 rounded-2xl">

                                                        <CreditCard
                                                            className="text-white"
                                                            size={30}
                                                        />

                                                    </div>

                                                    <div>

                                                        <h3 className="text-2xl font-bold text-gray-800">
                                                            Online Payment
                                                        </h3>

                                                        <p className="text-gray-500 mt-1">
                                                            Cards, UPI & Wallets
                                                        </p>

                                                    </div>

                                                </div>

                                                <input
                                                    type="radio"
                                                    name="payment"
                                                    checked={paymentMode === 'online'}
                                                    onChange={() =>
                                                        setPaymentMode('online')
                                                    }
                                                    className="w-5 h-5 accent-red-500"
                                                />

                                            </div>

                                        </div>

                                    </label>

                                    {/* SHOW ONLY FOR ONLINE */}
                                    {paymentMode === 'online' && (

                                        <div className="border border-red-100 rounded-3xl p-8 bg-red-50/40">

                                            {/* PAYMENT OPTIONS */}
                                            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

                                                {/* UPI */}
                                                <div className="bg-white rounded-2xl p-5 border hover:border-red-500 transition duration-300 cursor-pointer">

                                                    <div className="flex flex-col items-center text-center">

                                                        <div className="bg-red-100 p-4 rounded-2xl">

                                                            <Smartphone
                                                                className="text-red-500"
                                                                size={28}
                                                            />

                                                        </div>

                                                        <h3 className="font-bold text-gray-800 mt-4">
                                                            UPI
                                                        </h3>

                                                        <p className="text-gray-500 text-sm mt-1">
                                                            Google Pay, PhonePe
                                                        </p>

                                                    </div>

                                                </div>

                                                {/* WALLET */}
                                                <div className="bg-white rounded-2xl p-5 border hover:border-red-500 transition duration-300 cursor-pointer">

                                                    <div className="flex flex-col items-center text-center">

                                                        <div className="bg-red-100 p-4 rounded-2xl">

                                                            <Wallet
                                                                className="text-red-500"
                                                                size={28}
                                                            />

                                                        </div>

                                                        <h3 className="font-bold text-gray-800 mt-4">
                                                            Wallet
                                                        </h3>

                                                        <p className="text-gray-500 text-sm mt-1">
                                                            Paytm & Wallets
                                                        </p>

                                                    </div>

                                                </div>

                                                {/* BANK */}
                                                <div className="bg-white rounded-2xl p-5 border hover:border-red-500 transition duration-300 cursor-pointer">

                                                    <div className="flex flex-col items-center text-center">

                                                        <div className="bg-red-100 p-4 rounded-2xl">

                                                            <Landmark
                                                                className="text-red-500"
                                                                size={28}
                                                            />

                                                        </div>

                                                        <h3 className="font-bold text-gray-800 mt-4">
                                                            Net Banking
                                                        </h3>

                                                        <p className="text-gray-500 text-sm mt-1">
                                                            All Banks
                                                        </p>

                                                    </div>

                                                </div>

                                            </div>

                                            {/* CARD FORM */}
                                            <div className="mt-10 space-y-6">

                                                {/* CARD NUMBER */}
                                                <div>

                                                    <label className="block text-gray-700 font-semibold mb-3">
                                                        Card Number *
                                                    </label>

                                                    <input
                                                        type="text"
                                                        placeholder="1234 5678 9012 3456"
                                                        value={cardDetails.cardNumber}
                                                        onChange={(e) =>
                                                            setCardDetails({
                                                                ...cardDetails,
                                                                cardNumber: e.target.value
                                                            })
                                                        }
                                                        className="w-full border border-gray-200 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-red-400"
                                                    />

                                                </div>

                                                {/* CARD HOLDER */}
                                                <div>

                                                    <label className="block text-gray-700 font-semibold mb-3">
                                                        Card Holder Name *
                                                    </label>

                                                    <input
                                                        type="text"
                                                        placeholder="Enter card holder name"
                                                        value={cardDetails.cardHolder}
                                                        onChange={(e) =>
                                                            setCardDetails({
                                                                ...cardDetails,
                                                                cardHolder: e.target.value
                                                            })
                                                        }
                                                        className="w-full border border-gray-200 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-red-400"
                                                    />

                                                </div>

                                                {/* EXPIRY + CVV */}
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                                                    <div>

                                                        <label className="block text-gray-700 font-semibold mb-3">
                                                            Expiry Date *
                                                        </label>

                                                        <input
                                                            type="text"
                                                            placeholder="MM/YY"
                                                            value={cardDetails.expiry}
                                                            onChange={(e) =>
                                                                setCardDetails({
                                                                    ...cardDetails,
                                                                    expiry: e.target.value
                                                                })
                                                            }
                                                            className="w-full border border-gray-200 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-red-400"
                                                        />

                                                    </div>

                                                    <div>

                                                        <label className="block text-gray-700 font-semibold mb-3">
                                                            CVV *
                                                        </label>

                                                        <input
                                                            type="password"
                                                            placeholder="***"
                                                            value={cardDetails.cvv}
                                                            onChange={(e) =>
                                                                setCardDetails({
                                                                    ...cardDetails,
                                                                    cvv: e.target.value
                                                                })
                                                            }
                                                            className="w-full border border-gray-200 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-red-400"
                                                        />

                                                    </div>

                                                </div>

                                            </div>

                                        </div>

                                    )}
                                </div>

                            </div>

                        </div>

                        {/* RIGHT SIDE */}
                        <div>

                            <div className="bg-white rounded-3xl shadow-lg p-8 sticky top-28">

                                <h2 className="text-3xl font-bold text-gray-800">
                                    Order Summary
                                </h2>

                                <div className="mt-8 space-y-5">

                                    <div className="flex justify-between text-gray-600">

                                        <span>Subtotal</span>

                                        <span>₹{totalPrice.toFixed(2)}</span>

                                    </div>

                                    <div className="flex justify-between text-gray-600">

                                        <span>Delivery Fee</span>

                                        <span>₹40</span>

                                    </div>

                                    <div className="flex justify-between text-gray-600">

                                        <span>Taxes</span>

                                        <span>₹{taxes}</span>

                                    </div>

                                    <div className="border-t pt-5 flex justify-between text-2xl font-extrabold text-gray-800">

                                        <span>Total</span>

                                        <span className="text-red-500"> ₹{grandTotal.toFixed(2)}</span>
                                    </div>

                                </div>

                                {/* SECURITY */}
                                <div className="bg-green-50 border border-green-200 rounded-2xl p-5 mt-8">

                                    <div className="flex items-center gap-3">

                                        <ShieldCheck
                                            className="text-green-600"
                                            size={24}
                                        />

                                        <div>

                                            <h3 className="font-bold text-green-700">
                                                Secure Checkout
                                            </h3>

                                            <p className="text-sm text-green-600 mt-1">
                                                100% encrypted payment
                                            </p>

                                        </div>

                                    </div>

                                </div>

                                {/* BUTTON */}
                                <button
                                    onClick={handlePlaceOrder}
                                    className="w-full mt-10 bg-red-500 hover:bg-red-600 text-white py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition duration-300 shadow-lg" disabled={cartItems.length === 0}
                                >

                                    {paymentMode === 'cod'
                                        ? 'Place Order'
                                        : 'Pay Now'
                                    }

                                    <CheckCircle2 size={24} />

                                </button>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </PublicLayout>
    );
};

export default PaymentsPage;