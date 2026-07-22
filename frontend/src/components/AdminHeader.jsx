import React from 'react'
import AdminImage from "../assets/user-default.jpg";
import SiteImage from "../assets/favicon.png";
import {
    FaSearch,
    FaBell,
    FaSignOutAlt,
} from "react-icons/fa";
import { useNavigate } from 'react-router-dom';

const AdminHeader = ({ newOrders }) => {
    const navigate = useNavigate()
    const handleLogout = () => {
        localStorage.removeItem("adminUser");
        navigate("/admin-login");
    }

    return (
        <div className="fixed top-0 right-0 z-40
        left-[80px] md:left-[250px]
        h-[80px] bg-white shadow-md
        flex items-center justify-between px-6
        transition-all duration-300">

            {/* Left Side */}
            <div className="flex items-center gap-4">
                <img
                    src={SiteImage}
                    alt="Website Logo"
                    className="w-12 h-12 object-cover rounded-full"
                />

                <h1 className="text-2xl font-bold text-gray-800">
                    Dashboard
                </h1>
            </div>

            {/* Right Side */}
            <div className="flex items-center gap-4">

                {/* Search Bar */}
                <div className="hidden md:flex items-center bg-gray-100 px-4 py-2 rounded-xl">
                    <FaSearch className="text-gray-500 mr-2" />
                    <input
                        type="text"
                        placeholder="Search here..."
                        className="bg-transparent outline-none w-[180px]"
                    />
                </div>

                <button className="relative cursor-pointer" onClick={() => {
                    if (newOrders > 0) {
                        navigate('/order-not-confirmed')
                    }
                }}
                    title={newOrders > 0 ? "View New Orders" : "No New Orders"}
                >

                    <FaBell className="text-2xl text-gray-700 hover:text-rose-600 transition duration-200" />

                    {newOrders > 0 && (
                        <span
                            className="absolute -top-2 -right-2
                       bg-red-500 text-white
                       text-[10px] font-bold
                       min-w-[20px] h-5
                       rounded-full
                       flex items-center justify-center
                       px-1 shadow-md"
                        >
                            {newOrders > 99 ? "99+" : newOrders}
                        </span>
                    )}

                </button>

                {/* Admin Profile Image */}
                <img
                    src={AdminImage}
                    alt="Admin"
                    className="w-12 h-12 rounded-full object-cover border-2 border-rose-500 cursor-pointer"
                />
                <button onClick={handleLogout} className="hidden md:flex items-center gap-2 bg-rose-700 text-white px-4 py-2 rounded-lg hover:bg-rose-800 transition">
                    <FaSignOutAlt />
                    Logout
                </button>
            </div>
        </div>
    );
}

export default AdminHeader
