import React, { useEffect, useState } from 'react'
import PublicLayout from '../components/PublicLayout'
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
    ShoppingCart, CircleOff, Ban
} from "lucide-react";

const SearchPage = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const query = new URLSearchParams(location.search).get('q') || '';

    const [foods, setFoods] = useState([]);
    const [searchTerm, setSearchTerm] = useState(query);

    useEffect(() => {

        if (query) {

            fetch(`http://127.0.0.1:8000/api/food_search/?q=${query}`)
                .then(res => res.json())
                .then(data => {
                    setFoods(data)
                })
                .catch(error => console.log(error));

        }

    }, [query]);

    const handleSearch = () => {

        if (searchTerm.trim()) {
            navigate(`/search?q=${searchTerm}`);
        }

    };


    return (
        <PublicLayout>

            {/* HEADER */}
            <section className="bg-gradient-to-r from-red-500 to-red-600 py-16">

                <div className="max-w-7xl mx-auto px-6 text-center">

                    <h1 className="text-4xl md:text-5xl font-extrabold text-white">
                        Search Results
                    </h1>

                    <p className="text-red-100 mt-4 text-lg">
                        Delicious food waiting for you 🍔🍕
                    </p>

                </div>

            </section>

            {/* SEARCH BAR */}
            <div className="max-w-4xl mx-auto px-6 -mt-8 relative z-20">

                <div className="bg-white shadow-2xl rounded-2xl p-4 flex flex-col md:flex-row gap-4">

                    <input
                        type="text" value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search food, restaurants..."
                        className="flex-1 px-5 py-4 rounded-xl border border-gray-200 outline-none focus:border-red-500"
                    />

                    <button onClick={handleSearch} className="bg-red-500 hover:bg-red-600 text-white px-8 py-4 rounded-xl font-semibold transition duration-300">
                        Search
                    </button>

                </div>

            </div>

            {/* FOOD ITEMS */}
            <section className="py-16 bg-gray-50 min-h-screen">

                <div className="max-w-7xl mx-auto px-6">

                    {/* Top */}
                    <div className="flex flex-col md:flex-row justify-between items-center mb-10">

                        <h2 className="text-3xl font-bold text-gray-800">
                            Results For: "{query}"
                        </h2>

                        <p className="text-gray-500 mt-3 md:mt-0">
                            Showing {foods.length} Results
                        </p>

                    </div>

                    {/* Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {foods.length === 0 ? (
                            <div className="col-span-full text-center py-20">

                                <h2 className="text-3xl font-bold text-gray-700">
                                    No Item Found
                                </h2>

                                <p className="text-gray-500 mt-3">
                                    Try searching for another food item.
                                </p>

                            </div>

                        ) : (
                            foods.map((food) => (

                                <div
                                    key={food.id}
                                    className="bg-white rounded-3xl shadow-md overflow-hidden hover:shadow-2xl transition duration-300 group"
                                >

                                    {/* Image */}
                                    <div className="overflow-hidden">

                                        <img
                                            src={`http://127.0.0.1:8000${food.image}`}
                                            alt={food.item_name}
                                            className="w-full h-56 object-cover group-hover:scale-110 transition duration-500"
                                        />

                                    </div>

                                    {/* Content */}
                                    <div className="p-5">

                                        {/* Name */}
                                        <h3 className="text-2xl font-bold text-gray-800">
                                            {food.item_name}
                                        </h3>
                                        <p className='text-sm '>{food.item_description?.slice(0, 30)}...</p>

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
                                                ₹{food.item_price}
                                            </span>
                                            {food.is_available ? (<button className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl transition duration-300">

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

                                </div>
                            ))

                        )}




                    </div>

                </div>

            </section>

        </PublicLayout>
    )
}

export default SearchPage