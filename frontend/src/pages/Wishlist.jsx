import React, { useEffect, useState } from 'react'
import PublicLayout from '../components/PublicLayout'
import heroBg from "../assets/bg-image1.jpg";
import { Link, useNavigate } from 'react-router-dom';
import {
    ShoppingCart, CircleOff, Ban, Heart
} from "lucide-react";
import { toast } from 'react-toastify';
import { useWishlist } from "../context/WishlistContext";

const Wishlist = () => {
    const [wishlist, setWishlist] = useState([])
    const { wishlistCount, setWishlistCount } = useWishlist();

    const userId = localStorage.getItem('userId');

    const fetchWishlist = async () => {
        if (userId) {
            const res = await fetch(`http://127.0.0.1:8000/api/wishlist/${userId}`);
            const data = await res.json();
            setWishlist(data);
        }
    }

    const removeFromWishlist = async (e, foodId) => {
        try {
            const response = await fetch(
                `http://127.0.0.1:8000/api/wishlist/remove/`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        user_id: userId,
                        food_id: foodId,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                toast.error(data.message || "Failed to update wishlist");
                return;
            }

            setWishlist((prev) => {
                let updated;

                if (isWishlisted) {
                    updated = prev.filter((id) => id !== foodId);
                    toast.success("Removed from wishlist");
                    fetchWishlist();
                } else {
                    updated = [...prev, foodId];
                    toast.success("Added to wishlist");
                }

                setWishlistCount(updated.length);

                return updated;
            });
        } catch (error) {
            console.error(error);
            toast.error("Something went wrong");
        }
    };

    useEffect(() => {
        fetchWishlist()
    }, [userId]);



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
                                wishlist.map((item, index) => (

                                    <Link
                                        to={`/food/${item.food_id}`}
                                        key={item.index}
                                        className="bg-white rounded-3xl shadow-md overflow-hidden hover:shadow-2xl transition duration-300 group"
                                    >

                                        {/* Image */}
                                        <div className="relative overflow-hidden">

                                            <img
                                                src={`http://127.0.0.1:8000${item.image}`}
                                                alt={item.item_name}
                                                className="w-full h-56 object-cover group-hover:scale-110 transition duration-500"
                                            />

                                            {/* Wishlist Button */}

                                            <button onClick={() => removeFromWishlist(item.food_id)}
                                                className="
                absolute
                top-4
                right-4
                flex
                items-center
                justify-center
                w-12
                h-12
                rounded-full
                backdrop-blur-lg
                shadow-xl
                transition-all
                duration-300
                hover:scale-110
                
                                                         bg-red-500 
                                                        bg-white/70 "
                                            >
                                                <Heart
                                                    size={22}

                                                />
                                            </button>

                                        </div>

                                        {/* Content */}
                                        <div className="p-5">

                                            {/* Name */}
                                            <h3 className="text-2xl font-bold text-gray-800">
                                                {item.item_name}
                                            </h3>
                                            <p className='text-sm '>{item.item_description?.slice(0, 30)}...</p>

                                            {/* Rating + Time
                                                <div className="flex items-center justify-between mt-4">
        
                                                    <div className="flex items-center gap-1 text-yellow-500 font-semibold">
        
                                                        <Star size={18} fill="currentColor" />
                                                        {food.rating}
        
                                                    </div>
        
                                                    <div className="flex items-center gap-2 text-gray-500 text-sm">
        
                                                        <Clock3 size={16} />
                                                        {food.time}
        
                                                    </div>
        
                                                </div> */}

                                            {/* Bottom */}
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
