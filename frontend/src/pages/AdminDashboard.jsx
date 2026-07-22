import React, { useEffect, useState } from 'react'
import AdminLayout from '../components/AdminLayout'
import { useNavigate } from 'react-router-dom';


import {
    FaShoppingCart,
    FaCartPlus,
    FaCheckCircle,
    FaUtensils,
    FaMotorcycle,
    FaBoxOpen,
    FaTimesCircle,
    FaUsers,
    FaList,
    FaHeart,
    FaStar,
    FaCalendarWeek,
    FaCalendarAlt,
    FaCalendar,
    FaRupeeSign
} from "react-icons/fa";
import SalesBarChart from '../components/SalesBarChart';
import TopProducts from '../components/TopProducts';
import WeeklySalesChart from '../components/WeeklySalesChart';
import WeeklyUserChart from '../components/WeeklyUserChart';


const AdminDashboard = () => {
    const adminUser = localStorage.getItem('adminUser');
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);

    const [metrics, setMetrics] = useState({
        total_orders: 0, new_orders: 0, confirmed_orders: 0, food_preparing: 0, food_pickup: 0, food_delivered: 0, cancelled_orders: 0, total_users: 0, total_categories: 0, today_sales: 0, total_sales: 0, week_sales: 0, month_sales: 0, year_sales: 0, today_reviews: 0, today_wishlists: 0,
    })

    const cardData = [
        {
            title: "Total Orders",
            key: "total_orders",
            icon: FaShoppingCart,
            bg: "bg-blue-100",
            iconColor: "text-blue-600",
            border: "border-blue-300"
        },
        {
            title: "New Orders",
            key: "new_orders",
            icon: FaCartPlus,
            bg: "bg-yellow-100",
            iconColor: "text-yellow-600",
            border: "border-yellow-300"
        },
        {
            title: "Confirmed",
            key: "confirmed_orders",
            icon: FaCheckCircle,
            bg: "bg-green-100",
            iconColor: "text-green-600",
            border: "border-green-300"
        },
        {
            title: "Preparing",
            key: "food_preparing",
            icon: FaUtensils,
            bg: "bg-orange-100",
            iconColor: "text-orange-600",
            border: "border-orange-300"
        },
        {
            title: "Pickup",
            key: "food_pickup",
            icon: FaMotorcycle,
            bg: "bg-purple-100",
            iconColor: "text-purple-600",
            border: "border-purple-300"
        },
        {
            title: "Delivered",
            key: "food_delivered",
            icon: FaBoxOpen,
            bg: "bg-emerald-100",
            iconColor: "text-emerald-600",
            border: "border-emerald-300"
        },
        {
            title: "Cancelled",
            key: "cancelled_orders",
            icon: FaTimesCircle,
            bg: "bg-red-100",
            iconColor: "text-red-600",
            border: "border-red-300"
        },
        {
            title: "Users",
            key: "total_users",
            icon: FaUsers,
            bg: "bg-cyan-100",
            iconColor: "text-cyan-600",
            border: "border-cyan-300"
        },
        {
            title: "Categories",
            key: "total_categories",
            icon: FaList,
            bg: "bg-pink-100",
            iconColor: "text-pink-600",
            border: "border-pink-300"
        },
        {
            title: "Reviews",
            key: "total_reviews",
            icon: FaStar,
            bg: "bg-amber-100",
            iconColor: "text-amber-600",
            border: "border-amber-300"
        },
        {
            title: "Wishlists",
            key: "total_wishlists",
            icon: FaHeart,
            bg: "bg-rose-100",
            iconColor: "text-rose-600",
            border: "border-rose-300"
        },
        {
            title: "Today's Sales",
            key: "today_sales",
            icon: FaRupeeSign,
            bg: "bg-lime-100",
            iconColor: "text-lime-600",
            border: "border-lime-300"
        },
        {
            title: "This Week's Sales",
            key: "week_sales",
            icon: FaRupeeSign,
            bg: "bg-teal-300",
            iconColor: "text-teal-600",
            border: "border-teal-300"
        },
        {
            title: "This Month's Sales",
            key: "month_sales",
            icon: FaRupeeSign,
            bg: "bg-grey-100",
            iconColor: "text-grey-600",
            border: "border-grey-300"
        },
        {
            title: "This Year's Sales",
            key: "year_sales",
            icon: FaRupeeSign,
            bg: "bg-orange-100",
            iconColor: "text-orange-600",
            border: "border-orange-300"
        },
    ];

    useEffect(() => {

        if (!adminUser) {
            navigate('/admin-login');
            return;
        }
        fetch('http://127.0.0.1:8000/api/dashboard_metrics/').then(res => res.json()).then(data => {
            setMetrics(data)
        })
            .catch(err => {
                console.log(err);
            })
            .finally(() => {
                setLoading(false);
            });

    }, [adminUser, navigate]);

    if (loading) {
        return (
            <AdminLayout>
                <div className="flex items-center justify-center h-screen">
                    <div className="text-2xl font-semibold text-rose-600">
                        Loading Dashboard...
                    </div>
                </div>
            </AdminLayout>
        );
    }

    return (
        <AdminLayout>
            <div className="min-h-screen bg-gray-50 p-6">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
                    <div>
                        <h1 className="text-4xl font-bold text-gray-800">
                            Admin Dashboard
                        </h1>

                        <p className="text-gray-500 mt-2">
                            Welcome back 👋 Here's what's happening today.
                        </p>
                    </div>

                    <div className="mt-4 md:mt-0">
                        <span className="bg-rose-100 text-rose-600 px-4 py-2 rounded-xl font-semibold shadow">
                            Today's Sales ₹{metrics.today_sales}
                        </span>
                    </div>
                </div>

                {/* Order Cards */}
                <h2 className="text-xl font-bold text-gray-700 mb-4">
                    Orders Overview
                </h2>

                <div className="grid
grid-cols-1
sm:grid-cols-2
lg:grid-cols-3
xl:grid-cols-4
gap-6">
                    {cardData.map((item, index) => {

                        const Icon = item.icon;

                        return (

                            <div
                                key={index}
                                className={`bg-white border ${item.border}
                rounded-2xl
                p-6
                shadow-sm
                hover:shadow-xl
                hover:-translate-y-1
                transition-all
                duration-300`}
                            >

                                <div className="flex justify-between items-center">

                                    <div>

                                        <p className="text-gray-500 font-medium">
                                            {item.title}
                                        </p>

                                        <h2 className="text-3xl font-bold mt-3 text-gray-800">
                                            {item.key.includes("sales")
                                                ? `₹${metrics[item.key]}`
                                                : metrics[item.key]}
                                        </h2>

                                    </div>

                                    <div
                                        className={`${item.bg}
                        w-16
                        h-16
                        rounded-2xl
                        flex
                        items-center
                        justify-center`}
                                    >

                                        <Icon
                                            className={`${item.iconColor}
                            text-3xl`}
                                        />

                                    </div>

                                </div>

                            </div>

                        );

                    })}
                </div>

                {/* Sales Analytics */}
                <h2 className="text-xl font-bold text-gray-700 m-4">
                    Sales Analytics
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-6 mb-10">

                    <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white p-6 rounded-2xl shadow-lg">
                        <p>Today's Sales</p>
                        <h2 className="text-3xl font-bold mt-2">
                            ₹{metrics.today_sales}
                        </h2>
                    </div>

                    <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white p-6 rounded-2xl shadow-lg">
                        <p>Week Sales</p>
                        <h2 className="text-3xl font-bold mt-2">
                            ₹{metrics.week_sales}
                        </h2>
                    </div>

                    <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-6 rounded-2xl shadow-lg">
                        <p>Month Sales</p>
                        <h2 className="text-3xl font-bold mt-2">
                            ₹{metrics.month_sales}
                        </h2>
                    </div>

                    <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-6 rounded-2xl shadow-lg">
                        <p>Year Sales</p>
                        <h2 className="text-3xl font-bold mt-2">
                            ₹{metrics.year_sales}
                        </h2>
                    </div>

                    <div className="bg-gradient-to-r from-gray-700 to-gray-900 text-white p-6 rounded-2xl shadow-lg">
                        <p>Total Sales</p>
                        <h2 className="text-3xl font-bold mt-2">
                            ₹{metrics.total_sales}
                        </h2>
                    </div>
                    <div className="bg-gradient-to-r from-gray-700 to-gray-900 text-white p-6 rounded-2xl shadow-lg">
                        <p>Week Sales</p>
                        <h2 className="text-3xl font-bold mt-2">
                            ₹{metrics.week_sales}
                        </h2>
                    </div>
                    <div className="bg-gradient-to-r from-gray-700 to-gray-900 text-white p-6 rounded-2xl shadow-lg">
                        <p>Month Sales</p>
                        <h2 className="text-3xl font-bold mt-2">
                            ₹{metrics.month_sales}
                        </h2>
                    </div>
                    <div className="bg-gradient-to-r from-gray-700 to-gray-900 text-white p-6 rounded-2xl shadow-lg">
                        <p>Year Sales</p>
                        <h2 className="text-3xl font-bold mt-2">
                            ₹{metrics.year_sales}
                        </h2>
                    </div>
                </div>


                {/* Platform Stats */}
                <div className="bg-white rounded-2xl md:w-4/12 w-72 shadow-md p-6">
                    <h3 className="font-bold text-xl mb-5 text-gray-700">
                        Platform Stats
                    </h3>

                    <div className="space-y-4">

                        <div className="flex justify-between">
                            <span>Total Users</span>
                            <span className="font-bold text-rose-600">
                                {metrics.total_users}
                            </span>
                        </div>

                        <div className="flex justify-between">
                            <span>Total Categories</span>
                            <span className="font-bold text-rose-600">
                                {metrics.total_categories}
                            </span>
                        </div>

                        <div className="flex justify-between">
                            <span>Today's Reviews</span>
                            <span className="font-bold text-rose-600">
                                {metrics.today_reviews}
                            </span>
                        </div>

                        <div className="flex justify-between">
                            <span>Wishlists</span>
                            <span className="font-bold text-rose-600">
                                {metrics.today_wishlists}
                            </span>
                        </div>



                    </div>


                </div>
                <h2 className="text-xl font-bold text-gray-700 m-4">
                    Sales Chart
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-4 mb-10">
                    <SalesBarChart></SalesBarChart>
                    <TopProducts></TopProducts>
                    <WeeklySalesChart></WeeklySalesChart>
                    <WeeklyUserChart></WeeklyUserChart>
                </div>
            </div>
        </AdminLayout>
    );

};

export default AdminDashboard;