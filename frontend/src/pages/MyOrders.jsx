import React, { useEffect, useState, useContext } from 'react'
import PublicLayout from '../components/PublicLayout'
import { Link, useNavigate } from 'react-router-dom';
import axiosInstance from '../utils/axiosInstance';
import { AuthContext } from '../utils/AuthProvider';

import {
    ShoppingBag,
    PackageCheck,
    Clock3,
    CalendarDays,
    ChevronRight,
    UtensilsCrossed
} from "lucide-react";


const MyOrders = () => {
    const { isLoggedIn } = useContext(AuthContext);
    const [orders, setOrders] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {

        if (!isLoggedIn) {
            navigate('/login');
            return;
        }

        const fetchOrders = async () => {
            try {
                const response = await axiosInstance.get("/orders/");
                const data = response.data;
                setOrders(data)
            } catch (error) {
                console.error("Failed to fetch your Orders:", error);
                toast.error(error.response?.data?.message || error.response?.data?.error || "Failed to load your Orders");
            }
        }
        fetchOrders();
    }, [isLoggedIn, navigate]);

    return (
        <PublicLayout>
            <section className="min-h-screen bg-gray-50 py-14">

                <div className="max-w-6xl mx-auto px-6">

                    {/* HEADING */}
                    <div className="flex items-center gap-4 mb-12">

                        <div className="bg-red-100 p-4 rounded-2xl">

                            <ShoppingBag
                                className="text-red-500"
                                size={30}
                            />

                        </div>

                        <div>

                            <h1 className="text-4xl font-extrabold text-gray-800">
                                My Orders
                            </h1>

                            <p className="text-gray-500 mt-2">
                                View and track your recent orders
                            </p>

                        </div>

                    </div>

                    {/* EMPTY */}
                    {orders.length === 0 ? (

                        <div className="bg-white rounded-3xl shadow-lg py-24 text-center">

                            <UtensilsCrossed
                                size={90}
                                className="mx-auto text-red-300"
                            />

                            <h2 className="text-3xl font-bold text-gray-700 mt-6">
                                No Orders Found
                            </h2>

                            <p className="text-gray-500 mt-3 mb-10">
                                You haven't placed any orders yet.
                            </p>

                            <Link
                                to="/"
                                className="bg-red-500 hover:bg-red-600 text-white px-8 py-4 rounded-2xl font-bold transition duration-300"
                            >
                                Explore Foods
                            </Link>

                        </div>

                    ) : (

                        <div className="space-y-8">

                            {orders.map((item, index) => (

                                <div
                                    key={index}
                                    className="bg-white rounded-3xl shadow-lg p-8"
                                >

                                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">

                                        {/* LEFT */}
                                        <div>

                                            <div className="flex items-center gap-3">

                                                <PackageCheck
                                                    className="text-red-500"
                                                    size={28}
                                                />

                                                <h2 className="text-2xl font-bold text-gray-800">
                                                    Order #{item.order_number}
                                                </h2>

                                            </div>

                                            <div className="mt-5 space-y-3">

                                                <div className="flex items-center gap-3 text-gray-500">

                                                    <CalendarDays size={18} />

                                                    <span>
                                                        {new Date(item.order_time).toLocaleString('en-IN', {
                                                            day: 'numeric',
                                                            month: 'long',
                                                            year: 'numeric',
                                                            hour: 'numeric',
                                                            minute: 'numeric',
                                                            hour12: true
                                                        })}
                                                    </span>

                                                </div>

                                                <div className="flex items-center gap-3">

                                                    <Clock3
                                                        className="text-yellow-500"
                                                        size={18}
                                                    />

                                                    <span className="text-gray-600 font-medium">

                                                        {item.order_final_status}

                                                    </span>

                                                </div>

                                            </div>

                                        </div>


                                        <div className="flex flex-col sm:flex-row gap-4">

                                            {/* TRACK */}
                                            <Link
                                                className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-4 rounded-2xl font-bold transition duration-300" to={`/track-order/${item.order_number}`}
                                            >
                                                Track Order
                                            </Link>

                                            {/* VIEW DETAILS */}
                                            <Link
                                                className="bg-red-500 hover:bg-red-600 text-white px-6 py-4 rounded-2xl font-bold flex items-center gap-2 transition duration-300" to={`/order-details/${item.order_number}`}
                                            >
                                                View Details
                                                <ChevronRight size={20} />
                                            </Link>

                                        </div>

                                    </div>

                                </div>

                            ))}

                        </div>

                    )}

                </div>

            </section>
        </PublicLayout>
    )
}

export default MyOrders
