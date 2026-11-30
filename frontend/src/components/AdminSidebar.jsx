import React, { useState } from 'react'
import AdminImage from "../assets/user-default.jpg";
import { Link } from 'react-router-dom';
import {
    FaThLarge,
    FaUsers,
    FaEdit,
    FaUtensils,
    FaSearch,
    FaSignOutAlt,
    FaPlus,
    FaList,
    FaChevronDown,
    FaChevronUp,
    FaClipboardCheck,
    FaClock,
    FaFire,
    FaMotorcycle,
    FaCheckCircle,
    FaTimesCircle,
    FaBoxes,
    FaFileAlt,
    FaShoppingBag
} from "react-icons/fa";

const AdminSidebar = () => {

    const [openMenus, setopenMenus] = useState({
        category: false,
        food: false,
        orders: false
    })

    const toggleMenu = (menu) => {
        setopenMenus((prev) => ({ ...prev, [menu]: !prev[menu] }));
    }

    return (
        <div className='bg-rose-700 text-white h-screen fixed top-0 left-0 z-50
        w-[250px] md:w-[250px] sm:w-[80px] 
        transition-all duration-300'>
            <div className='flex flex-col items-center justify-center p-4 font-bold border-b-2 mb-5'>
                <img src={AdminImage} alt="Admin" className="w-12 h-12 rounded-full object-cover mb-3"></img>
                <p className="text-lg font-bold hidden md:block">Admin Panel</p>
            </div>

            <div className='flex flex-col px-3 gap-2'>

                <Link
                    to="/admin-dashboard"
                    title="Dashboard"
                    className="group flex items-center gap-3 p-3 rounded-xl hover:bg-rose-900 transition"
                >
                    <FaThLarge className="text-xl md:text-base" />
                    <span className="hidden md:block">Dashboard</span>
                </Link>

                <Link
                    to="/manage-users"
                    title="Register User"
                    className="group flex items-center gap-3 p-3 rounded-xl hover:bg-rose-900 transition"
                >
                    <FaUsers className="text-xl md:text-base" />
                    <span className="hidden md:block">Register User</span>
                </Link>

                <button
                    onClick={() => toggleMenu("category")}
                    title="Food Category"
                    className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-rose-900 transition"
                >

                    <div className="flex items-center gap-3">
                        <FaEdit className="text-xl md:text-base" />
                        <span className="hidden md:block">Food Category</span>
                    </div>

                    <span className="hidden md:block">
                        {openMenus.category ? <FaChevronUp /> : <FaChevronDown />}
                    </span>
                </button>

                {openMenus.category && (

                    <div className="ml-2 md:ml-6 flex flex-col gap-2">
                        <Link
                            to="/add-category"
                            title="Add Category"
                            className="flex items-center gap-2 p-2 rounded-lg hover:bg-rose-900 transition"
                        >
                            <FaPlus className="text-xl md:text-base" />
                            <span className="hidden md:block text-sm">
                                Add Category
                            </span>
                        </Link>

                        <Link
                            to="/manage-category"
                            title="Manage Category"
                            className="flex items-center gap-2 p-2 rounded-lg hover:bg-rose-900 transition"
                        >
                            <FaUtensils className="text-xl md:text-base" />
                            <span className="hidden md:block text-sm">
                                Manage Category
                            </span>
                        </Link>
                    </div>
                )}

                <button
                    onClick={() => toggleMenu("food")}
                    title="food"
                    className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-rose-900 transition"
                >
                    <div className="flex items-center gap-3">
                        <FaList className="text-xl md:text-base" />
                        <span className="hidden md:block">Foods</span>
                    </div>

                    <span className="hidden md:block">
                        {openMenus.food ? <FaChevronUp /> : <FaChevronDown />}
                    </span>
                </button>

                {openMenus.food && (
                    <div className="ml-2 md:ml-6 flex flex-col gap-2">
                        <Link
                            to="/add-food"
                            title="Add Food"
                            className="flex items-center gap-2 p-2 rounded-lg hover:bg-rose-900 transition"
                        >
                            <FaPlus className="text-xl md:text-base" />
                            <span className="hidden md:block text-sm">
                                Add Food Item
                            </span>
                        </Link>

                        <Link
                            to="/manage-food"
                            title="Manage Food"
                            className="flex items-center gap-2 p-2 rounded-lg hover:bg-rose-900 transition"
                        >
                            <FaUtensils className="text-xl md:text-base" />
                            <span className="hidden md:block text-sm">
                                Manage Food Item
                            </span>
                        </Link>
                    </div>
                )}


                <button
                    onClick={() => toggleMenu("orders")}
                    title="Orders"
                    className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-rose-900 transition"
                >
                    <div className="flex items-center gap-3">
                        <FaShoppingBag className="text-xl md:text-base" />
                        <span className="hidden md:block">Orders</span>
                    </div>

                    <span className="hidden md:block">
                        {openMenus.orders ? <FaChevronUp /> : <FaChevronDown />}
                    </span>
                </button>

                {openMenus.orders && (
                    <div className="ml-2 md:ml-6 flex flex-col gap-2">
                        <Link
                            to="/order-not-confirmed"
                            title="Not Confirmed"
                            className="flex items-center gap-2 p-2 rounded-lg hover:bg-rose-900 transition"
                        >
                            <FaClock className="text-xl md:text-base" />
                            <span className="hidden md:block text-sm">
                                Not Confirmed
                            </span>
                        </Link>

                        <Link
                            to="/order-confirmed"
                            title="Confirmed"
                            className="flex items-center gap-2 p-2 rounded-lg hover:bg-rose-900 transition"
                        >
                            <FaClipboardCheck className="text-xl md:text-base" />
                            <span className="hidden md:block text-sm">
                                Confirmed
                            </span>
                        </Link>

                        <Link
                            to="/food-being-prepared"
                            title="Being Prepared"
                            className="flex items-center gap-2 p-2 rounded-lg hover:bg-rose-900 transition"
                        >
                            <FaFire className="text-xl md:text-base" />
                            <span className="hidden md:block text-sm">
                                Being Prepared
                            </span>
                        </Link>

                        <Link
                            to="/food-pickup"
                            title="Food Pickup"
                            className="flex items-center gap-2 p-2 rounded-lg hover:bg-rose-900 transition"
                        >
                            <FaMotorcycle className="text-xl md:text-base" />
                            <span className="hidden md:block text-sm">
                                Food Pickup
                            </span>
                        </Link>

                        <Link
                            to="/food-delivered"
                            title="Delivered"
                            className="flex items-center gap-2 p-2 rounded-lg hover:bg-rose-900 transition"
                        >
                            <FaCheckCircle className="text-xl md:text-base" />
                            <span className="hidden md:block text-sm">
                                Delivered
                            </span>
                        </Link>

                        <Link
                            to="/order-cancelled"
                            title="Cancelled"
                            className="flex items-center gap-2 p-2 rounded-lg hover:bg-rose-900 transition"
                        >
                            <FaTimesCircle className="text-xl md:text-base" />
                            <span className="hidden md:block text-sm">
                                Cancelled
                            </span>
                        </Link>

                        <Link
                            to="/all-orders"
                            title="All Orders"
                            className="flex items-center gap-2 p-2 rounded-lg hover:bg-rose-900 transition"
                        >
                            <FaBoxes className="text-xl md:text-base" />
                            <span className="hidden md:block text-sm">
                                All Orders
                            </span>
                        </Link>
                    </div>
                )}


                <Link
                    to="/order-report"
                    title="Search"
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-rose-900 transition"
                >
                    <FaFileAlt className="text-xl md:text-base" />
                    <span className="hidden md:block">B/w Dates Report</span>
                </Link>
                {/* Search */}
                <Link
                    to="/search-order"
                    title="Search"
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-rose-900 transition"
                >
                    <FaSearch className="text-xl md:text-base" />
                    <span className="hidden md:block">Search</span>
                </Link>
                <Link
                    to="/manage-reviews"
                    title="Manage-reviews"
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-rose-900 transition"
                >
                    <FaList className="text-xl md:text-base" />
                    <span className="hidden md:block">Manage Reviews</span>
                </Link>

                <Link
                    to="/admin/agent-logs"
                    title="agent-log-view"
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-rose-900 transition"
                >
                    <FaFileAlt className="text-xl md:text-base" />
                    <span className="hidden md:block">View AgentLogs</span>
                </Link>

                {/* Logout */}
                <Link
                    to="/logout"
                    title="Logout"
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-rose-900 transition"
                >
                    <FaSignOutAlt className="text-xl md:text-base" />
                    <span className="hidden md:block">Logout</span>
                </Link>

            </div>
        </div>
    );
};

export default AdminSidebar
