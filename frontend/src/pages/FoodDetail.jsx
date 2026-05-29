import React, { useEffect, useState } from 'react'
import PublicLayout from '../components/PublicLayout'
import { Link, useParams, useNavigate } from 'react-router-dom';
import {
    ShoppingCart,
    Heart,
    Star,
    Minus,
    Plus,
    Ban
} from "lucide-react";
import { toast } from 'react-toastify';


const FoodDetail = () => {
    const navigate = useNavigate();
    const userId = localStorage.getItem('userId');
    const [food, setFood] = useState(null);
    const { id } = useParams();
    const [quantity, setQuantity] = useState(1);



    useEffect(() => {
        fetch(`http://127.0.0.1:8000/api/foods/${id}/`)
            .then(res => res.json())
            .then(data => {
                setFood(data)
            })
            .catch(error => console.log(error));
    }, [id])

    const handleAddToCart = async () => {
        if (!userId) {
            navigate('/login')
        }
        try {
            const response = await fetch('http://127.0.0.1:8000/api/cart-add/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    userId: userId,
                    foodId: food.id
                })
            })
            const result = await response.json();

            if (response.status === 200) {
                toast.success(result.message || 'Item added to cart');
                setTimeout(() => {
                    navigate('/cart');
                }, 2000);
            }
            else {
                toast.error(result.message || 'Something went wrong');
            }
        }
        catch (error) {
            console.error(error);
            toast.error("Error connecting to server")
        }
    }

    if (!food) {
        return (
            <PublicLayout>
                <div className="min-h-screen flex justify-center items-center text-3xl font-bold">
                    Loading...
                </div>
            </PublicLayout>
        )
    }

    return (
        <PublicLayout>

            <section className="bg-gray-50 min-h-screen py-14">

                <div className="max-w-7xl mx-auto px-6">

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

                        {/* IMAGE SECTION */}
                        <div className="overflow-hidden rounded-3xl bg-white shadow-xl group">

                            <img
                                src={`http://127.0.0.1:8000${food.image}`}
                                alt={food.item_name}
                                className="w-full h-[600px] object-cover transition duration-500 group-hover:scale-125 cursor-zoom-in"
                            />

                        </div>

                        {/* CONTENT */}
                        <div>

                            <p className="text-red-500 font-semibold text-lg">
                                {food.category_name}
                            </p>

                            <h1 className="text-5xl font-extrabold text-gray-800 mt-3">
                                {food.item_name}
                            </h1>

                            {/* Rating */}
                            <div className="flex items-center gap-2 mt-5">

                                <div className="flex items-center text-yellow-500">
                                    <Star fill="currentColor" size={22} />
                                    <Star fill="currentColor" size={22} />
                                    <Star fill="currentColor" size={22} />
                                    <Star fill="currentColor" size={22} />
                                    <Star fill="currentColor" size={22} />
                                </div>

                                <span className="text-gray-500">
                                    (4.9 Reviews)
                                </span>

                            </div>

                            {/* Price */}
                            <h2 className="text-4xl font-extrabold text-red-500 mt-8">
                                ₹{food.item_price}
                            </h2>

                            {/* Description */}
                            <p className="text-gray-600 leading-8 mt-8 text-lg">
                                {food.item_description}
                            </p>


                            {/* Buttons */}
                            <div className="flex flex-wrap gap-5 mt-10">

                                {food.is_available ? (<button onClick={handleAddToCart} className="flex items-center gap-3 bg-red-500 hover:bg-red-600 text-white px-10 py-4 rounded-2xl font-bold text-lg transition duration-300 shadow-lg">

                                    <ShoppingCart size={22} />
                                    Add To Cart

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




                                <button className="flex items-center gap-3 border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white px-10 py-4 rounded-2xl font-bold text-lg transition duration-300">

                                    <Heart size={22} />
                                    Wishlist

                                </button>

                            </div>

                            {/* Availability */}
                            <div className="mt-10">

                                {food.is_available ? (

                                    <span className="bg-green-100 text-green-700 px-5 py-2 rounded-full font-semibold">
                                        In Stock
                                    </span>

                                ) : (

                                    <span className="bg-red-100 text-red-700 px-5 py-2 rounded-full font-semibold">
                                        Currently Unavailable
                                    </span>

                                )}

                            </div>

                        </div>

                    </div>

                </div>

            </section>

        </PublicLayout>
    )
}

export default FoodDetail
