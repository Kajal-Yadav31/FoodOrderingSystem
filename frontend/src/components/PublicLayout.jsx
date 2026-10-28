import React, { useState, useEffect, useContext } from 'react'
import foodOnline from "../assets/foodOnlineLogo.png";
import { Link, useNavigate } from 'react-router-dom';

import {
    House,
    UtensilsCrossed,
    MapPinned,
    ClipboardList,
    ShoppingCart,
    UserPlus,
    LogIn,
    ShieldCheck,
    Menu,
    X,
    Heart,
    User,
    ChevronDown,
    LogOut,
    KeyRound,
} from "lucide-react";
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { AuthContext } from '../utils/AuthProvider';
import axiosInstance from "../utils/axiosInstance";


const PublicLayout = ({ children }) => {
    const { isLoggedIn, setIsLoggedIn } = useContext(AuthContext)
    const [userName, setuserName] = useState("");
    const [open, setOpen] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const { cartCount, setCartCount } = useCart()
    const { wishlistCount, setWishlistCount } = useWishlist()


    const navigate = useNavigate();


    useEffect(() => {
        const loadCounts = async () => {
            if (!isLoggedIn) {
                setuserName("");
                setCartCount(0);
                setWishlistCount(0);
                return;
            }

            const savedName = localStorage.getItem("userName");
            const savedUserId = localStorage.getItem("userId");

            setuserName(savedName || "User");

            if (!savedUserId) {
                setCartCount(0);
                setWishlistCount(0);
                return;
            }

            // Fetch cart count
            try {
                const cartResponse = await axiosInstance.get("cart/");
                const cartData = cartResponse.data;

                setCartCount(
                    Array.isArray(cartData) ? cartData.length : 0
                );
            } catch (error) {
                console.error(
                    "Failed to fetch cart count:",
                    error.response?.data || error.message
                );
            }

            try {
                const wishlistResponse = await axiosInstance.get("wishlist/");

                const wishlistData = wishlistResponse.data;

                setWishlistCount(
                    Array.isArray(wishlistData) ? wishlistData.length : 0
                );
            } catch (error) {
                console.error(
                    "Failed to fetch wishlist count:",
                    error.response?.data || error.message
                );
            }
        };

        loadCounts();
    }, [
        isLoggedIn,
        setCartCount,
        setWishlistCount
    ]);



    const handleLogout = () => {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        localStorage.removeItem("conversation_id");
        localStorage.removeItem("userId");
        localStorage.removeItem("userName");
        localStorage.removeItem("adminUser");

        setIsLoggedIn(false);
        setCartCount(0);
        setWishlistCount(0);

        setDropdownOpen(false);
        navigate("/login");
    };

    return (
        <>
            <nav className="bg-white shadow-md sticky top-0 z-50 border-b border-red-100">

                <div className="max-w-7xl mx-auto px-5">

                    {/* Navbar */}
                    <div className="flex justify-between items-center h-20">

                        {/* Logo */}
                        <a
                            href="/"
                            className="flex items-center gap-3"
                        >
                            <img
                                src={foodOnline}
                                alt="Food Online Logo"
                                className="w-44 h-44 md:w-44 md:h-44 object-contain"
                            />
                        </a>

                        {/* Desktop Menu */}
                        <ul className="hidden lg:flex items-center gap-8">

                            <li className="group relative">
                                <Link
                                    to="/"
                                    className="flex items-center gap-2 text-gray-700 font-semibold hover:text-red-600 transition duration-300"
                                >
                                    <House size={18} />
                                    Home
                                </Link>

                                <span className="absolute left-0 -bottom-2 h-1 w-0 bg-red-500 rounded-full transition-all duration-300 group-hover:w-full"></span>
                            </li>

                            <li className="group relative">
                                <Link
                                    to="/food-menu"
                                    className="flex items-center gap-2 text-gray-700 font-semibold hover:text-red-600 transition duration-300"
                                >
                                    <UtensilsCrossed size={18} />
                                    Menu
                                </Link>

                                <span className="absolute left-0 -bottom-2 h-1 w-0 bg-red-500 rounded-full transition-all duration-300 group-hover:w-full"></span>
                            </li>

                            {isLoggedIn && (
                                <>
                                    <li className="group relative">
                                        <Link
                                            to="/track"
                                            className="flex items-center gap-2 text-gray-700 font-semibold hover:text-red-600 transition duration-300"
                                        >
                                            <MapPinned size={18} />
                                            Track
                                        </Link>

                                        <span className="absolute left-0 -bottom-2 h-1 w-0 bg-red-500 rounded-full transition-all duration-300 group-hover:w-full"></span>
                                    </li>

                                    <li className="group relative">
                                        <Link
                                            to="/my-orders"
                                            className="flex items-center gap-2 text-gray-700 font-semibold hover:text-red-600 transition duration-300"
                                        >
                                            <ClipboardList size={18} />
                                            Orders
                                        </Link>

                                        <span className="absolute left-0 -bottom-2 h-1 w-0 bg-red-500 rounded-full transition-all duration-300 group-hover:w-full"></span>
                                    </li>

                                    <li className="group relative">
                                        <Link
                                            to="/cart"
                                            className="relative flex items-center gap-2 text-gray-700 font-semibold hover:text-red-600 transition duration-300"
                                        >

                                            <div className="relative">

                                                <ShoppingCart size={22} />

                                                {cartCount > 0 && (

                                                    <span
                                                        className="
                    absolute
                    -top-2
                    -right-3
                    min-w-[20px]
                    h-5
                    px-1
                    rounded-full
                    bg-red-500
                    text-white
                    text-[11px]
                    font-bold
                    flex
                    items-center
                    justify-center
                    shadow-lg
                    border-2
                    border-white
                "
                                                    >
                                                        {cartCount > 99 ? "99+" : cartCount}
                                                    </span>

                                                )}

                                            </div>

                                            Cart

                                        </Link>



                                        <span className="absolute left-0 -bottom-2 h-1 w-0 bg-red-500 rounded-full transition-all duration-300 group-hover:w-full"></span>
                                    </li>

                                    <li className="group relative">
                                        <Link
                                            to="/wishlist"
                                            className="flex items-center gap-3 text-gray-700 font-semibold hover:text-red-600 transition"
                                        >
                                            <div className="relative">

                                                <Heart size={22} />
                                                {wishlistCount > 0 && (

                                                    <span
                                                        className="absolute
                    -top-2
                    -right-3
                    min-w-[20px]
                    h-5
                    px-1
                    rounded-full
                    bg-red-500
                    text-white
                    text-[11px]
                    font-bold
                    flex
                    items-center
                    justify-center
                    shadow-lg
                    border-2
                    border-white
                "
                                                    >
                                                        {wishlistCount > 99 ? "99+" : wishlistCount}
                                                    </span>

                                                )}

                                            </div>
                                            Wishlist
                                        </Link>



                                        <span className="absolute left-0 -bottom-2 h-1 w-0 bg-red-500 rounded-full transition-all duration-300 group-hover:w-full"></span>
                                    </li>



                                    <li className="group relative">
                                        <Link
                                            to="/changepassword"
                                            className="flex items-center gap-2 text-gray-700 font-semibold hover:text-red-600 transition duration-300"
                                        >
                                            <KeyRound size={18} />
                                            ChangePassword
                                        </Link>

                                        <span className="absolute left-0 -bottom-2 h-1 w-0 bg-red-500 rounded-full transition-all duration-300 group-hover:w-full"></span>
                                    </li>
                                </>
                            )}

                        </ul>

                        <div className="hidden lg:flex items-center gap-4">

                            {!isLoggedIn ? (

                                <>
                                    <Link
                                        to="/register"
                                        className="flex items-center gap-2 px-5 py-2 rounded-xl border border-red-500 text-red-500 font-semibold hover:bg-red-500 hover:text-white transition duration-300"
                                    >
                                        <UserPlus size={18} />
                                        Register
                                    </Link>

                                    <Link
                                        to="/login"
                                        className="flex items-center gap-2 px-5 py-2 rounded-xl bg-red-500 text-white font-semibold hover:bg-red-600 transition duration-300 shadow-md"
                                    >
                                        <LogIn size={18} />
                                        Login
                                    </Link>

                                    <Link
                                        to="/admin-login"
                                        className="flex items-center gap-2 px-5 py-2 rounded-xl bg-gray-900 text-white font-semibold hover:bg-red-600 transition duration-300 shadow-md"
                                    >
                                        <ShieldCheck size={18} />
                                        Admin
                                    </Link>
                                </>

                            ) : (

                                <div className="relative">

                                    {/* USER BUTTON */}
                                    <button
                                        onClick={() => setDropdownOpen(!dropdownOpen)}
                                        className="flex items-center gap-3 px-4 py-2 rounded-xl bg-red-50 hover:bg-red-100 transition duration-300"
                                    >
                                        <div className="w-10 h-10 rounded-full bg-red-500 text-white flex items-center justify-center font-bold">
                                            {userName?.charAt(0).toUpperCase()}
                                        </div>

                                        <div className="text-left">
                                            <p className="text-sm text-gray-500">
                                                Welcome
                                            </p>

                                            <h3 className="font-semibold text-gray-700">
                                                {userName}
                                            </h3>
                                        </div>
                                    </button>

                                    {/* DROPDOWN */}
                                    {dropdownOpen && (

                                        <div className="absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50">

                                            <Link
                                                to="/profile"
                                                className="flex items-center gap-3 px-5 py-4 hover:bg-red-50 transition"
                                            >
                                                <User size={18} />
                                                Profile
                                            </Link>

                                            <Link
                                                to="/my-orders"
                                                className="flex items-center gap-3 px-5 py-4 hover:bg-red-50 transition"
                                            >
                                                <ClipboardList size={18} />
                                                My Orders
                                            </Link>

                                            <Link
                                                to="/changepassword"
                                                className="flex items-center gap-3 px-5 py-4 hover:bg-red-50 transition"
                                            >
                                                <KeyRound size={18} />
                                                Change Password
                                            </Link>

                                            <button
                                                onClick={handleLogout}
                                                className="w-full flex items-center gap-3 px-5 py-4 text-left hover:bg-red-50 transition text-red-500"
                                            >
                                                <LogOut size={18} />
                                                Logout
                                            </button>

                                        </div>
                                    )}

                                </div>
                            )}

                        </div>
                        {/* Desktop Buttons */}


                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setOpen(!open)}
                            className="lg:hidden text-red-600"
                        >
                            {open ? <X size={30} /> : <Menu size={30} />}
                        </button>

                    </div>
                </div>

                {/* Mobile Menu */}
                {/* Mobile Menu */}
                {open && (

                    <div className="lg:hidden bg-white px-6 py-6 shadow-2xl border-t border-red-100">

                        {/* MENU LINKS */}
                        <div className="flex flex-col space-y-5">

                            <Link
                                to="/"
                                className="flex items-center gap-3 text-gray-700 font-semibold hover:text-red-600 transition"
                            >
                                <House size={20} />
                                Home
                            </Link>

                            <Link
                                to="/food-menu"
                                className="flex items-center gap-3 text-gray-700 font-semibold hover:text-red-600 transition"
                            >
                                <UtensilsCrossed size={20} />
                                Menu
                            </Link>

                            {isLoggedIn && (
                                <>
                                    <Link
                                        to="/track"
                                        className="flex items-center gap-3 text-gray-700 font-semibold hover:text-red-600 transition"
                                    >
                                        <MapPinned size={20} />
                                        Track
                                    </Link>

                                    <Link
                                        to="/my-orders"
                                        className="flex items-center gap-3 text-gray-700 font-semibold hover:text-red-600 transition"
                                    >
                                        <ClipboardList size={20} />
                                        Orders
                                    </Link>

                                    <Link
                                        to="/cart"
                                        className="relative flex items-center gap-2 text-gray-700 font-semibold hover:text-red-600 transition duration-300"
                                    >

                                        <div className="relative">

                                            <ShoppingCart size={22} />

                                            {cartCount > 0 && (

                                                <span
                                                    className="
                    absolute
                    -top-2
                    -right-3
                    min-w-[20px]
                    h-5
                    px-1
                    rounded-full
                    bg-red-500
                    text-white
                    text-[11px]
                    font-bold
                    flex
                    items-center
                    justify-center
                    shadow-lg
                    border-2
                    border-white
                "
                                                >
                                                    {cartCount > 99 ? "99+" : cartCount}
                                                </span>

                                            )}

                                        </div>

                                        Cart

                                    </Link>
                                    <Link
                                        to="/wishlist"
                                        className="flex items-center gap-3 text-gray-700 font-semibold hover:text-red-600 transition"
                                    >
                                        <div className="relative">

                                            <Heart size={22} />
                                            {wishlistCount > 0 && (

                                                <span
                                                    className="absolute
                    -top-2
                    -right-3
                    min-w-[20px]
                    h-5
                    px-1
                    rounded-full
                    bg-red-500
                    text-white
                    text-[11px]
                    font-bold
                    flex
                    items-center
                    justify-center
                    shadow-lg
                    border-2
                    border-white
                "
                                                >
                                                    {wishlistCount > 99 ? "99+" : wishlistCount}
                                                </span>

                                            )}

                                        </div>
                                        Wishlist
                                    </Link>
                                </>
                            )}

                        </div>

                        {/* MOBILE USER SECTION */}
                        <div className="mt-8 border-t border-gray-200 pt-6">

                            {!isLoggedIn ? (

                                <div className="flex flex-col gap-4">

                                    <Link
                                        to="/register"
                                        className="flex justify-center items-center gap-2 px-5 py-3 rounded-xl border border-red-500 text-red-500 font-semibold hover:bg-red-500 hover:text-white transition duration-300"
                                    >
                                        <UserPlus size={18} />
                                        Register
                                    </Link>

                                    <Link
                                        to="/login"
                                        className="flex justify-center items-center gap-2 px-5 py-3 rounded-xl bg-red-500 text-white font-semibold hover:bg-red-600 transition duration-300"
                                    >
                                        <LogIn size={18} />
                                        Login
                                    </Link>

                                    <Link
                                        to="/admin-login"
                                        className="flex justify-center items-center gap-2 px-5 py-3 rounded-xl bg-gray-900 text-white font-semibold hover:bg-red-600 transition duration-300"
                                    >
                                        <ShieldCheck size={18} />
                                        Admin
                                    </Link>

                                </div>

                            ) : (

                                <div>

                                    {/* USER INFO */}
                                    <div className="flex items-center gap-4 mb-6">

                                        <div className="w-12 h-12 rounded-full bg-red-500 text-white flex items-center justify-center font-bold text-lg">
                                            {userName?.charAt(0).toUpperCase()}
                                        </div>

                                        <div>
                                            <p className="text-sm text-gray-500">
                                                Logged in as
                                            </p>

                                            <h3 className="font-bold text-gray-800">
                                                {userName}
                                            </h3>
                                        </div>

                                    </div>

                                    {/* USER LINKS */}
                                    <div className="flex flex-col gap-4">

                                        <Link
                                            to="/profile"
                                            className="flex items-center gap-3 px-4 py-3 rounded-xl bg-gray-50 hover:bg-red-50 transition"
                                        >
                                            <User size={18} />
                                            Profile
                                        </Link>

                                        <Link
                                            to="/changepassword"
                                            className="flex items-center gap-3 px-4 py-3 rounded-xl bg-gray-50 hover:bg-red-50 transition"
                                        >
                                            <KeyRound size={18} />
                                            ChangePassword
                                        </Link>

                                        <button
                                            onClick={handleLogout}
                                            className="flex items-center gap-3 px-4 py-3 rounded-xl bg-red-500 text-white hover:bg-red-600 transition"
                                        >
                                            <LogOut size={18} />
                                            Logout
                                        </button>

                                    </div>

                                </div>

                            )}

                        </div>

                    </div>
                )}
            </nav>

            <div>{children}</div>

            {/* FOOTER */}
            <footer className="bg-gray-900 text-white pt-16 pb-8">

                <div className="max-w-7xl mx-auto px-6">

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

                        {/* Logo */}
                        <div>

                            <h2 className="text-3xl font-extrabold text-red-500">
                                FoodOnline
                            </h2>

                            <p className="text-gray-400 mt-4 leading-7">
                                Delicious food delivered fast at your doorstep.
                                Fresh meals from your favorite restaurants.
                            </p>

                        </div>

                        {/* Links */}
                        <div>

                            <h3 className="text-xl font-bold mb-5">
                                Quick Links
                            </h3>

                            <ul className="space-y-3 text-gray-400">

                                <li className="hover:text-red-500 cursor-pointer">
                                    Home
                                </li>

                                <li className="hover:text-red-500 cursor-pointer">
                                    Menu
                                </li>

                                <li className="hover:text-red-500 cursor-pointer">
                                    Orders
                                </li>

                                <li className="hover:text-red-500 cursor-pointer">
                                    Contact
                                </li>

                            </ul>

                        </div>

                        {/* Support */}
                        <div>

                            <h3 className="text-xl font-bold mb-5">
                                Support
                            </h3>

                            <ul className="space-y-3 text-gray-400">

                                <li className="hover:text-red-500 cursor-pointer">
                                    Help Center
                                </li>

                                <li className="hover:text-red-500 cursor-pointer">
                                    Privacy Policy
                                </li>

                                <li className="hover:text-red-500 cursor-pointer">
                                    Terms & Conditions
                                </li>

                            </ul>

                        </div>

                        {/* Contact */}
                        <div>

                            <h3 className="text-xl font-bold mb-5">
                                Contact
                            </h3>

                            <p className="text-gray-400 leading-7">
                                📍 Ghaziabad, India
                                <br />
                                📞 +91 9876543210
                                <br />
                                📧 foodonline@gmail.com
                            </p>

                        </div>

                    </div>

                    {/* Bottom */}
                    <div className="border-t border-gray-700 mt-14 pt-6 text-center text-gray-500">

                        © 2026 FoodOnline. All rights reserved.

                    </div>

                </div>

            </footer>
        </>
    )
}

export default PublicLayout
