import React, { useEffect, useState, useContext } from 'react'
import PublicLayout from '../components/PublicLayout'
import { useNavigate, useParams } from 'react-router-dom';
import axiosInstance from '../utils/axiosInstance';
import { AuthContext } from '../utils/AuthProvider';
import FoodTypeBadge from "../components/FoodTypeBadge";

import {
    ArrowLeft,
    PackageCheck,
    MapPin,
    Phone,
    User,
    CreditCard,
    CalendarDays,
    Clock3,
    CircleCheckBig,
    ShoppingBag,
} from "lucide-react";
import CancelOrderModal from '../components/CancelOrderModal';
import { toast } from 'react-toastify';

const OrderDetails = () => {

    const { isLoggedIn } = useContext(AuthContext);

    const [orderItems, setOrderItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showCancelModal, setShowCancelModal] = useState(false);

    const firstOrder = orderItems[0];
    const handleCloseModal = () => {
        setShowCancelModal(false);
    };

    const status = (firstOrder?.order_final_status ?? "").toLowerCase();

    const canCancel =
        status === "" ||
        status === "order confirmed" ||
        status === "food being prepared";

    const navigate = useNavigate();
    const { order_number } = useParams();

    useEffect(() => {

        if (!isLoggedIn) {
            setLoading(false);
            navigate('/login');
            return;
        }
        const fetchOrderdetail = async () => {
            try {
                const response = await axiosInstance.get(`/orders/by_order_number/${order_number}/`);
                const data = response.data;
                setOrderItems(data);
                setLoading(false);
            } catch (error) {
                console.error("Failed to fetch your Orders:", error);
                toast.error(error.response?.data?.message || error.response?.data?.error || "Failed to load your Orders");
                setLoading(false);
            }
        }
        fetchOrderdetail();
    }, [isLoggedIn, order_number, navigate]);


    // TOTAL
    const subtotal = orderItems.reduce(
        (total, item) =>
            total + (item.food.item_price * item.quantity),
        0
    );

    const deliveryFee = subtotal > 0 ? 40 : 0;
    const taxes = subtotal > 0 ? 20 : 0;

    const grandTotal = subtotal + deliveryFee + taxes;

    // COMMON DETAILS


    // FORMAT DATE
    const formatDate = (dateString) => {

        return new Date(dateString).toLocaleString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
            hour: 'numeric',
            minute: '2-digit',
        });

    };

    return (

        <PublicLayout>

            <section className="min-h-screen bg-gray-50 py-14">

                <div className="max-w-7xl mx-auto px-6">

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
                                Order Details
                            </h1>

                            <p className="text-gray-500 mt-2">
                                Complete information about your order
                            </p>

                        </div>

                    </div>

                    {/* LOADING */}
                    {loading ? (

                        <div className="bg-white rounded-3xl shadow-lg py-24 text-center">

                            <h2 className="text-3xl font-bold text-gray-700">
                                Loading...
                            </h2>

                        </div>

                    ) : orderItems.length === 0 ? (

                        <div className="bg-white rounded-3xl shadow-lg py-24 text-center">

                            <ShoppingBag
                                size={90}
                                className="mx-auto text-red-300"
                            />

                            <h2 className="text-3xl font-bold text-gray-700 mt-6">
                                No Order Found
                            </h2>

                        </div>

                    ) : (

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

                            {/* LEFT */}
                            <div className="lg:col-span-2 space-y-8">

                                {/* ORDER INFO */}
                                <div className="bg-white rounded-3xl shadow-lg p-8">

                                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

                                        <div>

                                            <div className="flex items-center gap-3">

                                                <PackageCheck
                                                    className="text-red-500"
                                                    size={28}
                                                />

                                                <h2 className="text-3xl font-bold text-gray-800">
                                                    Order #{order_number}
                                                </h2>

                                            </div>

                                            <div className="flex flex-wrap gap-6 mt-5 text-gray-500">

                                                <div className="flex items-center gap-2">

                                                    <CalendarDays size={18} />

                                                    <span>
                                                        {formatDate(firstOrder.created_at)}
                                                    </span>

                                                </div>

                                                <div className="flex items-center gap-2">

                                                    <CreditCard size={18} />

                                                    <span className="capitalize">
                                                        {firstOrder.payment_mode}
                                                    </span>

                                                </div>

                                            </div>

                                        </div>

                                        {/* STATUS */}
                                        <div>

                                            {firstOrder.status === 'pending' ? (

                                                <div className="bg-yellow-100 text-yellow-700 px-6 py-3 rounded-2xl font-bold flex items-center gap-3">

                                                    <Clock3 size={22} />

                                                    Pending

                                                </div>

                                            ) : (

                                                <div className="bg-green-100 text-green-700 px-6 py-3 rounded-2xl font-bold flex items-center gap-3">

                                                    <CircleCheckBig size={22} />

                                                    Delivered

                                                </div>

                                            )}

                                        </div>

                                    </div>

                                </div>

                                {/* ORDER ITEMS */}
                                <div className="space-y-6">

                                    {orderItems.map((item, index) => (

                                        <div
                                            key={index}
                                            className="bg-white rounded-3xl shadow-lg p-6 relative"
                                        >
                                            <div className="absolute top-4 left-4 z-10">
                                                <FoodTypeBadge foodType={item.food.food_type} />
                                            </div>

                                            <div className=" flex flex-col md:flex-row gap-6">


                                                {/* IMAGE */}
                                                <img
                                                    src={`http://127.0.0.1:8000${item.food.image}`}
                                                    alt={item.food.item_name}
                                                    className="w-44 h-44 object-cover rounded-3xl"
                                                />

                                                {/* CONTENT */}
                                                <div className="flex-1">

                                                    <h2 className="text-3xl font-bold text-gray-800">
                                                        {item.food.item_name}
                                                    </h2>

                                                    <p className="text-gray-500 mt-3 leading-relaxed">
                                                        {item.food.item_description}
                                                    </p>

                                                    <div className="flex flex-wrap items-center justify-between gap-5 mt-10">

                                                        <div className="bg-gray-100 px-5 py-3 rounded-2xl">

                                                            <span className="text-gray-500">
                                                                Quantity :
                                                            </span>

                                                            <span className="font-bold text-gray-800 ml-2">
                                                                {item.quantity}
                                                            </span>

                                                        </div>

                                                        <div className="text-3xl font-extrabold text-red-500">

                                                            ₹{(
                                                                item.food.item_price * item.quantity
                                                            ).toFixed(2)}

                                                        </div>

                                                    </div>

                                                </div>

                                            </div>

                                        </div>

                                    ))}

                                </div>

                            </div>

                            {/* RIGHT */}
                            <div>

                                <div className="bg-white rounded-3xl shadow-lg p-8 sticky top-28">

                                    {/* DELIVERY */}
                                    <div>

                                        <h2 className="text-3xl font-bold text-gray-800 mb-8">
                                            Delivery Details
                                        </h2>

                                        <div className="space-y-7">

                                            {/* NAME */}
                                            <div className="flex items-start gap-4">

                                                <div className="bg-red-100 p-3 rounded-2xl">

                                                    <User
                                                        className="text-red-500"
                                                        size={22}
                                                    />

                                                </div>

                                                <div>

                                                    <p className="text-gray-500 text-sm">
                                                        Customer Name
                                                    </p>

                                                    <h3 className="text-lg font-bold text-gray-800 mt-1">
                                                        {firstOrder.full_name}
                                                    </h3>

                                                </div>

                                            </div>

                                            {/* PHONE */}
                                            <div className="flex items-start gap-4">

                                                <div className="bg-red-100 p-3 rounded-2xl">

                                                    <Phone
                                                        className="text-red-500"
                                                        size={22}
                                                    />

                                                </div>

                                                <div>

                                                    <p className="text-gray-500 text-sm">
                                                        Phone Number
                                                    </p>

                                                    <h3 className="text-lg font-bold text-gray-800 mt-1">
                                                        {firstOrder.phone_number}
                                                    </h3>

                                                </div>

                                            </div>

                                            {/* ADDRESS */}
                                            <div className="flex items-start gap-4">

                                                <div className="bg-red-100 p-3 rounded-2xl">

                                                    <MapPin
                                                        className="text-red-500"
                                                        size={22}
                                                    />

                                                </div>

                                                <div>

                                                    <p className="text-gray-500 text-sm">
                                                        Delivery Address
                                                    </p>

                                                    <h3 className="text-lg font-bold text-gray-800 mt-1 leading-relaxed">
                                                        {firstOrder.delivery_address}
                                                    </h3>

                                                </div>

                                            </div>

                                        </div>

                                    </div>

                                    {/* SUMMARY */}
                                    <div className="border-t mt-10 pt-8">

                                        <h2 className="text-3xl font-bold text-gray-800">
                                            Payment Summary
                                        </h2>

                                        <div className="space-y-5 mt-8">

                                            <div className="flex justify-between text-gray-600">

                                                <span>Subtotal</span>

                                                <span>
                                                    ₹{subtotal.toFixed(2)}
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

                                    </div>

                                    <div className="border-t mt-10 pt-8 space-y-4">

                                        {/* INVOICE BUTTON */}
                                        <a
                                            href={`http://127.0.0.1:8000/api/invoice/${order_number}/`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="block w-full text-center bg-gray-900 hover:bg-black text-white py-4 rounded-2xl font-bold text-lg transition duration-300"
                                        >
                                            Download Invoice
                                        </a>

                                        {/* CANCEL BUTTON */}
                                        {firstOrder && (
                                            <>
                                                <CancelOrderModal show={showCancelModal}
                                                    handleClose={handleCloseModal}
                                                    orderNumber={order_number}
                                                    paymentMode={firstOrder.payment_mode} />

                                                {canCancel ? (<button type="button"
                                                    onClick={() => setShowCancelModal(true)}
                                                    className="w-full py-4 rounded-2xl bg-red-500 hover:bg-red-600 text-white font-bold text-lg shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-95 cursor-pointer"
                                                >
                                                    Cancel Order
                                                </button>
                                                ) : (<div className="w-full rounded-2xl border border-red-200 bg-red-50 p-4 text-center">
                                                    <p className="text-red-600 font-semibold">
                                                        Order cannot be cancelled
                                                    </p>

                                                    <p className="mt-2 text-sm text-gray-600">
                                                        Current Status:
                                                        <span className="font-bold ml-1">
                                                            {firstOrder?.order_final_status}
                                                        </span>
                                                    </p>
                                                </div>


                                                )}
                                            </>

                                        )}

                                    </div>

                                </div>

                            </div>

                        </div>

                    )}

                </div>

            </section>

        </PublicLayout>
    )
}

export default OrderDetails