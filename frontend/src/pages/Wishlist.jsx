import React, { useEffect, useState, useContext } from 'react'
import PublicLayout from '../components/PublicLayout'
import { Link, } from 'react-router-dom';
import {
    ShoppingCart, Ban, Heart
} from "lucide-react";
import { toast } from 'react-toastify';
import axiosInstance from '../utils/axiosInstance';
import { AuthContext } from '../utils/AuthProvider';
import { useWishlist } from "../context/WishlistContext";
import FoodTypeBadge from "../components/FoodTypeBadge";

const Wishlist = () => {
    const [wishlist, setWishlist] = useState([])
    const { setWishlistCount } = useWishlist();

    const { isLoggedIn } = useContext(AuthContext);

    const fetchWishlist = async () => {
        if (!isLoggedIn) {
            setWishlist([])
            setWishlistCount(0)
            return;
        }
        try {
            const response = await axiosInstance.get("/wishlist/");
            const data = response.data;
            setWishlist(data);
            setWishlistCount(data.length)
        } catch (error) {
            console.error("Failed to fetch wishlist:", error);
            toast.error(error.response?.data?.message || error.response?.data?.error || "Failed to load wishlist");
        }
    }

    const removeFromWishlist = async (e, foodId) => {
        e.preventDefault();
        e.stopPropagation();

        if (!isLoggedIn) {
            toast.info("Please log in to use wishlist")
            return
        }
        try {
            const response = await axiosInstance.post("wishlist/remove/", { food_id: Number(foodId), });

            const updated = wishlist.filter((item) => {
                const currentFoodId = Number(item.food_id ?? item.food?.id ?? item.id)
                return currentFoodId != Number(foodId)
            })
            setWishlist(updated)
            setWishlistCount(updated.length)
            toast.success(response.data.message || "Removed from  wishlist");
        } catch (error) {
            console.error("Failed to remove wishlist item:", error);
            toast.error(error.response?.data?.message || error.response?.data?.error || "Failed to update wishlist");
        }
    };

    useEffect(() => {
        fetchWishlist()
    }, [isLoggedIn]);



    return (
        <PublicLayout>
            <div>

                {/* FEATURED MENU */}
                <section className="bg-gray-50 py-20">

                    <div className="max-w-7xl mx-auto px-6">

                        {/* Heading */}
                        <div className="text-center mb-14">

                            <h2 className="text-4xl font-extrabold text-gray-800">
                                My Wishlist
                            </h2>

                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            {wishlist.length === 0 ? (
                                <div className="col-span-full text-center py-20">

                                    <h2 className="text-3xl font-bold text-gray-700">
                                        No Item Found
                                    </h2>

                                </div>

                            ) : (
                                wishlist.map((item, id) => (

                                    <Link
                                        to={`/food/${item.food_id}`}
                                        key={item.id}
                                        className="bg-white rounded-3xl shadow-md overflow-hidden hover:shadow-2xl transition duration-300 group"
                                    >

                                        {/* Image */}
                                        <div className="relative overflow-hidden">
                                            <div className="absolute top-4 left-4 z-10">
                                                <FoodTypeBadge foodType={item.food_type} />
                                            </div>

                                            <img
                                                src={`http://127.0.0.1:8000${item.image}`}
                                                alt={item.item_name}
                                                className="w-full h-56 object-cover group-hover:scale-110 transition duration-500"
                                            />

                                            {/* Wishlist Button */}

                                            <button
                                                type="button"
                                                onClick={(e) => removeFromWishlist(e, item.food_id)}
                                                className="absolute top-4 right-4 z-10 flex items-center justify-center w-12 h-12 rounded-full bg-red-500 text-white shadow-xl transition-all duration-300 hover:scale-110"
                                                aria-label={`Remove ${item.item_name} from wishlist`}
                                            >
                                                <Heart size={22} fill="currentColor" />
                                            </button>
                                        </div>

                                        {/* Content */}
                                        <div className="p-5">

                                            {/* Name */}
                                            <h3 className="text-2xl font-bold text-gray-800">
                                                {item.item_name}
                                            </h3>
                                            <p className='text-sm '>{item.item_description?.slice(0, 30)}...</p>

                                            <div className="flex items-center justify-between mt-6">

                                                <span className="text-2xl font-extrabold text-red-500">
                                                    ₹{item.item_price}
                                                </span>
                                                {item.is_available ? (<button className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl transition duration-300">

                                                    <ShoppingCart size={18} />
                                                    Order Now

                                                </button>
                                                ) : (
                                                    <button
                                                        disabled
                                                        className="flex items-center gap-2 bg-gray-400 text-white px-4 py-2 rounded-xl cursor-not-allowed opacity-80"
                                                    >
                                                        <Ban size={18} />
                                                        Unavailable
                                                    </button>
                                                )}


                                            </div>

                                        </div>

                                    </Link>
                                ))

                            )}




                        </div>

                    </div>

                </section>

            </div>
        </PublicLayout>
    )
}

export default Wishlist
