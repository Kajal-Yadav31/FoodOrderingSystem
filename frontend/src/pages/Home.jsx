import React, { useEffect, useState, useContext } from 'react'
import PublicLayout from '../components/PublicLayout'
import heroBg from "../assets/bg-image1.jpg";
import { Link, useNavigate } from 'react-router-dom';
import {
    ShoppingCart, Ban, Heart, Star
} from "lucide-react";
import { toast } from 'react-toastify';
import axiosInstance from '../utils/axiosInstance';
import { AuthContext } from '../utils/AuthProvider';
import { useWishlist } from "../context/WishlistContext";
import FoodTypeBadge from "../components/FoodTypeBadge";


const Home = () => {
    const navigate = useNavigate();
    const [search, setSearch] = useState('');
    const [foods, setFoods] = useState([])
    const [wishlist, setWishlist] = useState([])

    const { setWishlistCount } = useWishlist();
    const { isLoggedIn } = useContext(AuthContext);

    const [ratings, setRatings] = useState({});
    const [hovered, setHovered] = useState(null)

    const handleSearch = (e) => {
        e.preventDefault();

        if (search.trim()) {
            navigate(`/search?q=${encodeURIComponent(search.trim())}`);
        }
    };


    useEffect(() => {
        const fetchRandomFoods = async () => {
            try {
                const response = await axiosInstance.get("random_foods");
                setFoods(response.data)
            } catch (error) {
                console.error("Failed to fetch random foods:", error)
                setFoods([])
                toast.error("Failed to load food items")
            }
        }
        fetchRandomFoods();
    }, [setFoods])


    useEffect(() => {
        const fetchAllRatings = async () => {
            try {
                const allRatings = {};
                for (const food of foods) {
                    const response = await axiosInstance.get(`food_rating_summary/${food.id}/`)
                    allRatings[food.id] = response.data;
                }
                setRatings(allRatings);
            } catch (error) {
                console.error("Failed to fetch food ratings:", error)
            }
        }
        if (foods.length > 0) {
            fetchAllRatings()
        }
    }, [foods])


    useEffect(() => {
        const fetchWishlist = async () => {
            if (!isLoggedIn) {
                setWishlist([])
                setWishlistCount(0)
                return;
            }
            try {
                const response = await axiosInstance.get("/wishlist/")
                const wishlistIds = response.data.map((food) => Number(food.id))
                setWishlist(wishlistIds)
                setWishlistCount(wishlistIds.length)
            } catch (error) {
                console.error("Failed to fetch wishlist:", error)
            }
        }
        fetchWishlist();
    }, [isLoggedIn, setWishlistCount]);


    const toggleWishlist = async (e, foodId) => {
        e.preventDefault();
        e.stopPropagation();

        if (!isLoggedIn) {
            toast.info("Please log in to use wishlist");
            return;
        }

        foodId = Number(foodId);

        const isWishlisted = wishlist.includes(foodId);
        const endpoint = isWishlisted ? "wishlist/remove/" : "wishlist/add/";
        try {
            const response = await axiosInstance.post(endpoint, { food_id: foodId, })

            setWishlist((prev) => {
                let updated;

                if (isWishlisted) {
                    updated = prev.filter((id) => id !== foodId);
                } else {
                    updated = prev.includes(foodId) ? prev : [...prev, foodId]
                }
                setWishlistCount(updated.length);
                return updated;
            });
            toast.success(isWishlisted ? "Removed from wishlist" : response.data.message || "Added to wishlist");
        } catch (error) {
            console.error("Wishlist update failed:", error);
            toast.error(error.response?.data?.message || error.response?.data?.error || "Failed to update wishlist");
        }
    };


    return (
        <PublicLayout>
            {/* HERO SECTION */}
            <section
                className="relative min-h-screen bg-cover bg-center flex items-center justify-center"
                style={{
                    backgroundImage: `url(${heroBg})`,
                }}
            >

                <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/35 to-black/50"></div>

                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/20 to-transparent"></div>
                {/* Hero Content */}
                <div className="relative z-10 text-center px-6 max-w-4xl">

                    <h1 className="text-white text-4xl md:text-6xl font-extrabold leading-tight">
                        Delicious Food <br />
                        Delivered To Your Door
                    </h1>

                    <p className="text-gray-200 text-lg md:text-2xl mt-6 leading-relaxed">
                        Order your favorite meals from top restaurants near you.
                        Fresh ingredients and lightning fast delivery.
                    </p>

                    {/* Search Bar */}
                    <form onSubmit={handleSearch} className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">

                        <input
                            type="text" value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search food or restaurants..."
                            className="w-full sm:w-[500px] px-6 py-4 rounded-2xl outline-none text-gray-700 border-2 border-white shadow-xl"
                        />

                        <button type='submit' className="bg-red-500 hover:bg-red-600 text-white px-8 py-4 rounded-2xl font-semibold transition duration-300">
                            Search
                        </button>

                    </form>

                    {/* AI Food Assistant */}
                    <div className="mt-7 mx-auto max-w-xl">
                        <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-gray-900 via-gray-800 to-black p-[1px] shadow-xl hover:shadow-2xl transition-all duration-500">

                            {/* Soft background glow */}
                            <div className="absolute -top-16 -right-16 w-40 h-40 bg-red-500/20 rounded-full blur-3xl"></div>
                            <div className="absolute -bottom-16 -left-16 w-40 h-40 bg-orange-400/10 rounded-full blur-3xl"></div>

                            <div className="relative rounded-3xl bg-white/95 backdrop-blur-md px-6 py-5">

                                <div className="flex flex-col sm:flex-row items-center justify-between gap-5">

                                    {/* AI Icon */}
                                    <div className="flex items-center gap-4">

                                        <div className="relative flex-shrink-0">
                                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-red-500 to-orange-400 flex items-center justify-center shadow-lg shadow-red-500/20">
                                                <span className="text-2xl">✨</span>
                                            </div>

                                            {/* Online dot */}
                                            <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></span>
                                        </div>

                                        {/* AI Text */}
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <h3 className="text-gray-900 text-lg font-bold">
                                                    What are you craving?
                                                </h3>

                                                <span className="text-[10px] font-semibold uppercase tracking-wider bg-red-50 text-red-500 px-2 py-1 rounded-full">
                                                    AI
                                                </span>
                                            </div>

                                            <p className="text-gray-500 text-sm mt-1">
                                                Tell me what you're in the mood for.
                                            </p>
                                        </div>

                                    </div>

                                    {/* AI Button */}
                                    <Link
                                        to="/ai-assistant"
                                        className="group/button flex items-center gap-2 whitespace-nowrap bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white px-5 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg shadow-red-500/20 hover:shadow-red-500/30 hover:-translate-y-0.5"
                                    >
                                        <span>Ask AI</span>

                                        <span className="text-lg transition-transform duration-300 group-hover/button:translate-x-1">
                                            →
                                        </span>
                                    </Link>

                                </div>

                                {/* Small suggestion line */}
                                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-center sm:justify-start gap-2 text-xs text-gray-400">
                                    <span>Try asking:</span>

                                    <span className="bg-gray-50 border border-gray-100 px-2.5 py-1 rounded-full text-gray-500">
                                        "Something spicy 🌶️"
                                    </span>

                                    <span className="hidden sm:inline bg-gray-50 border border-gray-100 px-2.5 py-1 rounded-full text-gray-500">
                                        "Cheapest food"
                                    </span>
                                </div>

                            </div>
                        </div>
                    </div>
                    {/* Buttons */}
                    <div className="mt-8 flex flex-wrap justify-center gap-4">

                        <Link to="/cart" className="bg-white text-red-500 hover:bg-red-500 hover:text-white px-6 py-3 rounded-xl font-semibold transition duration-300">
                            Order Now
                        </Link>

                        <Link to="/food-menu" className="border-2 border-white text-white hover:bg-white hover:text-red-500 px-6 py-3 rounded-xl font-semibold transition duration-300">
                            Explore Menu
                        </Link>

                    </div>

                </div>

            </section>

            {/* FEATURED MENU */}
            <section className="bg-gray-50 py-20">

                <div className="max-w-7xl mx-auto px-6">

                    {/* Heading */}
                    <div className="text-center mb-14">

                        <h2 className="text-4xl font-extrabold text-gray-800">
                            Popular Dishes
                        </h2>

                        <p className="text-gray-500 mt-4 text-lg">
                            Delicious meals loved by thousands of customers
                        </p>

                    </div>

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

                                <Link
                                    to={`/food/${food.id}`}
                                    key={food.id}
                                    className="relative bg-white rounded-3xl shadow-md hover:shadow-2xl transition duration-300 group overflow-visible"
                                >

                                    {/* Image */}
                                    <div className="relative overflow-hidden  rounded-t-3xl">

                                        <div className="absolute top-4 left-4 z-10">
                                            <FoodTypeBadge foodType={food.food_type} />
                                        </div>

                                        <img
                                            src={`http://127.0.0.1:8000${food.image}`}
                                            alt={food.item_name}
                                            className="w-full h-56 object-cover group-hover:scale-110 transition duration-500"
                                        />

                                      

                                        <button onClick={(e) => toggleWishlist(e, food.id)}
                                            className={`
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
        ${wishlist.includes(Number(food.id))
                                                    ? "bg-red-500 text-white"
                                                    : "bg-white/70 text-gray-600 hover:text-red-500"
                                                }
    `}
                                        >
                                            <Heart
                                                size={22}
                                                fill={wishlist.includes(Number(food.id)) ? "currentColor" : "none"}
                                            />
                                        </button>

                                    </div>

                                    {/* Content */}
                                    <div className="p-5">

                                        {/* Name */}
                                        <h3 className="text-2xl font-bold text-gray-800">
                                            {food.item_name}
                                        </h3>
                                        <p className='text-sm '>{food.item_description?.slice(0, 30)}...</p>

                                        {ratings[food.id] && (
                                            <div className="flex items-center justify-between mt-4">

                                                <div
                                                    className="relative mt-3 z-20"
                                                    onMouseEnter={() => setHovered(food.id)}
                                                    onMouseLeave={() => setHovered(null)}
                                                >

                                                    {/* Rating Row */}

                                                    <div className="flex items-center gap-1 cursor-pointer">

                                                        {[1, 2, 3, 4, 5].map((star) => (

                                                            <Star
                                                                key={star}
                                                                size={16}
                                                                fill={
                                                                    star <= Math.round(ratings[food.id]?.average || 0)
                                                                        ? "#facc15"
                                                                        : "transparent"
                                                                }
                                                                className={
                                                                    star <= Math.round(ratings[food.id]?.average || 0)
                                                                        ? "text-yellow-400"
                                                                        : "text-gray-300"
                                                                }
                                                            />

                                                        ))}

                                                        <span className="ml-2 text-sm text-gray-600">

                                                            {ratings[food.id]?.average ?? 0}

                                                            {" "}

                                                            ({ratings[food.id]?.total_reviews ?? 0} ratings)

                                                        </span>

                                                    </div>

                                                    {/* Hover Card */}

                                                    {hovered === food.id && (

                                                        <div
                                                            className="
                absolute
                left-0
                bottom-full
                mb-3
                w-72
                bg-white
                rounded-2xl
                shadow-2xl
                border
                border-gray-200
                p-5
                z-[9999]
            "
                                                        >

                                                            {[5, 4, 3, 2, 1].map((star) => {

                                                                const count =
                                                                    ratings[food.id]?.breakdown?.[star] || 0;

                                                                const percentage =
                                                                    ratings[food.id]?.total_reviews
                                                                        ? (count / ratings[food.id].total_reviews) * 100
                                                                        : 0;

                                                                return (

                                                                    <div
                                                                        key={star}
                                                                        className="flex items-center gap-3 mb-3"
                                                                    >

                                                                        <span className="w-12 text-sm text-gray-700">
                                                                            {star} star
                                                                        </span>

                                                                        <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">

                                                                            <div
                                                                                className="h-full bg-yellow-400 rounded-full transition-all duration-500"
                                                                                style={{
                                                                                    width: `${percentage}%`
                                                                                }}
                                                                            />

                                                                        </div>

                                                                        <span className="w-5 text-right text-sm text-gray-500">
                                                                            {count}
                                                                        </span>

                                                                    </div>

                                                                )

                                                            })}

                                                        </div>

                                                    )}

                                                </div>
                                            </div>

                                        )}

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

                                </Link>
                            ))
                        )}
                    </div>
                </div>
            </section>
        </PublicLayout>
    )
}

export default Home;



















