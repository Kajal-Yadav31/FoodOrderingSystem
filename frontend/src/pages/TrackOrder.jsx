import React, { useEffect, useState } from 'react'
import PublicLayout from '../components/PublicLayout'
import heroBg from "../assets/bg-image1.jpg";
import { Link, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';

const TrackOrder = () => {
    const [orderNumber, setOrderNumber] = useState('');
    const [trackingData, setTrackingData] = useState([])

    const { paramOrderNumber } = useParams()

    useEffect(() => {
        if (paramOrderNumber) {
            setOrderNumber(paramOrderNumber)
            handleTrack(paramOrderNumber);
        }

    }, [paramOrderNumber]);

    const handleTrack = async (orderNum) => {
        try {
            const response = await fetch(
                `http://127.0.0.1:8000/api/track_order/${orderNum}/`)
            if (response.ok) {
                const data = await response.json();
                console.log("API Response:", data);   // 👈 Check this
                setTrackingData(data);
            }
            else {
                toast.error("Order not Found or not placed yet.")
            }
        }
        catch (error) {
            console.error(error);
            toast.error("Something went wrong!")
        }
    }

    useEffect(() => {
        console.log("trackingData:", trackingData);
    }, [trackingData]);

    const statusColors = {
        "Order Confirmed": {
            circle: "bg-cyan-500",
            badge: "bg-cyan-500"
        },
        "Food being Prepared": {
            circle: "bg-yellow-500",
            badge: "bg-yellow-500"
        },
        "Food Pickup": {
            circle: "bg-blue-500",
            badge: "bg-blue-500"
        },
        "Food Delivered": {
            circle: "bg-green-600",
            badge: "bg-green-600"
        },
        "Order Cancelled": {
            circle: "bg-red-600",
            badge: "bg-red-600"
        }
    }

    return (
        <PublicLayout>

            <section className="bg-gray-100 min-h-screen py-12">

                <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-8">

                    {/* Heading */}
                    <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
                        📍 Track Your Order
                    </h1>

                    {/* Search */}
                    <div className="mt-8 flex flex-col md:flex-row gap-4">

                        <input
                            type="text"
                            value={orderNumber}
                            onChange={(e) => setOrderNumber(e.target.value)}
                            placeholder="Enter Order Number"
                            className="flex-1 border rounded-xl px-5 py-3 outline-none focus:ring-2 focus:ring-blue-400"
                        />

                        <button
                            onClick={() => handleTrack(orderNumber)}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-8 rounded-xl font-semibold"
                        >
                            Track
                        </button>

                    </div>

                    {/* Timeline */}
                    {trackingData.length > 0 && (

                        <>
                            <div className="mt-12">

                                <h2 className="text-xl font-bold text-blue-600 mb-10">
                                    ☰ Order Status Timeline
                                </h2>

                                <div className="relative">

                                    {/* Line */}
                                    <div className="absolute top-5 left-0 w-full h-1 bg-gray-300"></div>

                                    <div className="relative flex justify-between">

                                        {trackingData.map((item, index) => (

                                            <div
                                                key={index}
                                                className="flex flex-col items-center w-1/3"
                                            >

                                                <div
                                                    className={`w-12 h-12 rounded-full flex items-center justify-center text-white text-xl shadow-lg
                                                    ${item.status === "Order Confirmed"
                                                            ? "bg-cyan-400"
                                                            : item.status === "Food being Prepared"
                                                                ? "bg-yellow-400"
                                                                : item.status === "Food Pickup"
                                                                    ? "bg-purple-500"
                                                                    : item.status === "Food Delivered"
                                                                        ? "bg-green-600"
                                                                        : item.status === "Order Cancelled"
                                                                            ? "bg-red-500"
                                                                            : "bg-gray-400"
                                                        }`}
                                                >
                                                    ✓
                                                </div>

                                                <h3 className="mt-4 font-bold text-gray-700 text-center">
                                                    {item.status}
                                                </h3>

                                                <p className="text-gray-500 text-sm">
                                                    {new Date(item.status_time).toLocaleString()}
                                                </p>

                                            </div>

                                        ))}

                                    </div>

                                </div>

                            </div>

                            {/* History */}

                            <div className="mt-16">

                                <h2 className="text-xl font-bold mb-6">
                                    Detailed History
                                </h2>

                                <div className="space-y-4">

                                    {trackingData.map((item, index) => (

                                        <div
                                            key={index}
                                            className="flex items-center justify-between border rounded-xl p-4 hover:bg-gray-50"
                                        >

                                            <div>

                                                <span
                                                    className={`inline-block px-3 py-1 rounded-full text-xs text-white font-semibold
                                                    ${item.status === "Order Confirmed"
                                                            ? "bg-cyan-500"
                                                            : item.status === "Food being Prepared"
                                                                ? "bg-yellow-500"
                                                                : item.status === "Food Pickup"
                                                                    ? "bg-purple-500"
                                                                    : item.status === "Food Delivered"
                                                                        ? "bg-green-600"
                                                                        : item.status === "Order Cancelled"
                                                                            ? "bg-red-500"
                                                                            : "bg-gray-500"
                                                        }`}
                                                >
                                                    {item.status}
                                                </span>

                                                <p className="mt-2 text-gray-700">
                                                    {item.remark}
                                                </p>

                                            </div>

                                            <div className="text-gray-500 text-sm">
                                                {new Date(item.status_time).toLocaleString()}
                                            </div>

                                        </div>

                                    ))}

                                </div>

                            </div>

                        </>

                    )}

                </div>

            </section>

        </PublicLayout>
    );
}

export default TrackOrder
