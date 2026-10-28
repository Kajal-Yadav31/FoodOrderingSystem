import React, { useEffect, useState, useContext } from 'react'
import PublicLayout from '../components/PublicLayout'
import { Link, useNavigate } from 'react-router-dom';
import {
    ShoppingCart, Ban, Heart
} from "lucide-react";
import Slider from 'rc-slider'
import 'rc-slider/assets/index.css'
import { toast } from 'react-toastify';
import FoodTypeBadge from "../components/FoodTypeBadge";
import axiosInstance from '../utils/axiosInstance';
import { AuthContext } from '../utils/AuthProvider';
import { useWishlist } from "../context/WishlistContext";



const FoodList = () => {
    const [foods, setFoods] = useState([])
    const [filteredFoods, setFilteredFoods] = useState([])

    const [search, setSearch] = useState('')
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('All')
    const [wishlist, setWishlist] = useState([])

    const { setWishlistCount } = useWishlist();
    const { isLoggedIn } = useContext(AuthContext);

    const [minPrice, setMinPrice] = useState(0)
    const [maxPrice, setMaxPrice] = useState(500)

    const [sortBy, setSortBy] = useState("relevance")

    const [currentPage, setCurrentPage] = useState(1)
    const foodPerPage = 7;

    useEffect(() => {
        fetch(`http://127.0.0.1:8000/api/add-food-item/`)
            .then(res => res.json())
            .then(data => {
                setFoods(data)
                setFilteredFoods(data);
            })
        fetch(`http://127.0.0.1:8000/api/add-category/`)
            .then(res => res.json())
            .then(data => {
                setCategories(data)
            })
    }, [])

    const handleSearch = (e) => {
        e.preventDefault()
        applyFilters(search, selectedCategory)
    }

    const sortFoods = (list, sortValue) => {
        const sorted = [...list];
        switch (sortValue) {
            case "priceLowHigh":
                sorted.sort((a, b) => a.item_pricce - b.item_price);
                break;
            case "priceHighLow":
                sorted.sort((a, b) => b.item_pricce - a.item_price);
                break;
            case "nameAZ":
                sorted.sort((a, b) => a.item_name.localCompare(b.item_name));
                break;
            case "nameZA":
                sorted.sort((a, b) => b.item_name.localCompare(a.item_name));
                break;
            default:
                // relevance = keep the backend order by default
                break;
        }
        return sorted;
    }

    const handleCategoryChange = (e) => {
        const category = e.target.value;
        setSelectedCategory(category)
        applyFilters(search, category)
    }

    const applyFilters = (searchTerm, category, priceMin, priceMax, sortOverride) => {
        let result = foods;

        const min = typeof priceMin === "number" ? priceMin : minPrice;
        const max = typeof priceMax === "number" ? priceMax : maxPrice;
        const sortValue = sortOverride || sortBy;

        if (searchTerm) {
            result = result.filter(food =>
                food.item_name.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        if (category !== 'All') {
            result = result.filter(food => food.category_name === category);
        }

        result = result.filter(food =>
            food.item_price >= min && food.item_price <= max);

        result = sortFoods(result, sortValue)

        setFilteredFoods(result);
        setCurrentPage(1)
    }

    const indexOfLastFood = currentPage * foodPerPage;
    const indexOfFirstFood = indexOfLastFood - foodPerPage;

    const currentFoods = filteredFoods.slice(indexOfFirstFood, indexOfLastFood);
    const totalPages = Math.ceil(filteredFoods.length / foodPerPage);
    const paginate = (pageNumber) => setCurrentPage(pageNumber)

    const handleMinPriceInput = (e) => {
        const value = parseFloat(e.target.value);
        setMinPrice(value);
        applyFilters(search, selectedCategory, value, maxPrice)
    }

    const handleMaxPriceInput = (e) => {
        const value = parseFloat(e.target.value);
        setMaxPrice(value);
        applyFilters(search, selectedCategory, minPrice, value)
    }

    const handleSortChange = (e) => {
        const value = e.target.value;
        setSortBy(value);
        applyFilters(search, selectedCategory, minPrice, maxPrice, value);
    }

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
            <section className="bg-gray-50 py-14">

                <div className="max-w-7xl mx-auto px-6">

                    <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">

                        {/* Heading */}

                        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">

                            <div>

                                <h2 className="text-3xl font-bold text-gray-800">
                                    🍔 Find Your Favourite Food
                                </h2>

                                <p className="text-gray-500 mt-2">
                                    Search by food name, category or price.
                                </p>

                            </div>

                            <button
                                onClick={() => {
                                    setSearch("");
                                    setSelectedCategory("All");
                                    setMinPrice(0);
                                    setMaxPrice(500);
                                    setSortBy("relevance");
                                    setFilteredFoods(foods);
                                    setCurrentPage(1);
                                }}
                                className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl font-semibold shadow transition"
                            >
                                Clear Filters
                            </button>

                        </div>

                        {/* Search & Category */}

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-end">

                            {/* Search */}
                            <div className="lg:col-span-2">

                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Search Food
                                </label>

                                <form onSubmit={handleSearch}>

                                    <div className="flex bg-white border border-gray-300 rounded-2xl overflow-hidden shadow-sm focus-within:ring-2 focus-within:ring-red-300 transition">

                                        <input
                                            type="text"
                                            value={search}
                                            onChange={(e) => setSearch(e.target.value)}
                                            placeholder="Search pizza, burger, pasta..."
                                            className="flex-1 px-5 py-4 outline-none text-gray-700"
                                        />

                                        <button
                                            type="submit"
                                            className="bg-red-500 hover:bg-red-600 text-white px-7 font-semibold transition"
                                        >
                                            Search
                                        </button>

                                    </div>

                                </form>

                            </div>

                            {/* Category */}
                            <div>

                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Category
                                </label>

                                <div className="relative">

                                    <select
                                        value={selectedCategory}
                                        onChange={handleCategoryChange}
                                        className="w-full
                    h-[58px]
                    rounded-2xl
                    border
                    border-gray-300
                    px-5
                    bg-white
                    shadow-sm
                    appearance-none
                    outline-none
                    focus:ring-2
                    focus:ring-red-300
                    cursor-pointer"
                                    >

                                        <option value="All">
                                            🍽 All Categories
                                        </option>

                                        {categories.map((cat) => (

                                            <option
                                                key={cat.id}
                                                value={cat.category_name}
                                            >
                                                {cat.category_name}
                                            </option>

                                        ))}

                                    </select>

                                    {/* Custom Arrow */}

                                    <div className="pointer-events-none absolute inset-y-0 right-5 flex items-center text-gray-500">

                                        ▼

                                    </div>

                                </div>

                            </div>

                        </div>

                        {/* Sort & Price Inputs */}

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">

                            {/* Sort */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Sort By
                                </label>

                                <div className="relative">

                                    <select
                                        value={sortBy}
                                        onChange={handleSortChange}
                                        className="
                    w-full
                    h-[58px]
                    rounded-2xl
                    border
                    border-gray-300
                    px-5
                    pr-12
                    bg-white
                    shadow-sm
                    appearance-none
                    outline-none
                    text-gray-700
                    focus:ring-2
                    focus:ring-red-300
                    focus:border-red-400
                    cursor-pointer
                    transition
                "
                                    >
                                        <option value="relevance">
                                            Relevance
                                        </option>

                                        <option value="priceLowHigh">
                                            Price: Low to High
                                        </option>

                                        <option value="priceHighLow">
                                            Price: High to Low
                                        </option>

                                        <option value="nameAZ">
                                            Name: A to Z
                                        </option>

                                        <option value="nameZA">
                                            Name: Z to A
                                        </option>
                                    </select>

                                    {/* Custom Arrow */}
                                    <div className="pointer-events-none absolute inset-y-0 right-5 flex items-center text-gray-500">
                                        ▼
                                    </div>

                                </div>
                            </div>


                            {/* Min Price */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Minimum Price
                                </label>

                                <div className="relative">

                                    <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 font-medium">
                                        ₹
                                    </span>

                                    <input
                                        type="number"
                                        min="0"
                                        max="500"
                                        value={minPrice}
                                        onChange={handleMinPriceInput}
                                        className="
                    w-full
                    h-[58px]
                    rounded-2xl
                    border
                    border-gray-300
                    pl-10
                    pr-5
                    bg-white
                    shadow-sm
                    outline-none
                    text-gray-700
                    focus:ring-2
                    focus:ring-red-300
                    focus:border-red-400
                    transition
                "
                                        placeholder="Minimum price"
                                    />

                                </div>
                            </div>


                            {/* Max Price */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Maximum Price
                                </label>

                                <div className="relative">

                                    <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 font-medium">
                                        ₹
                                    </span>

                                    <input
                                        type="number"
                                        min="0"
                                        max="500"
                                        value={maxPrice}
                                        onChange={handleMaxPriceInput}
                                        className="
                    w-full
                    h-[58px]
                    rounded-2xl
                    border
                    border-gray-300
                    pl-10
                    pr-5
                    bg-white
                    shadow-sm
                    outline-none
                    text-gray-700
                    focus:ring-2
                    focus:ring-red-300
                    focus:border-red-400
                    transition
                "
                                        placeholder="Maximum price"
                                    />

                                </div>
                            </div>

                        </div>

                        {/* Price */}

                        <div className="mt-10">

                            <div className="flex justify-between items-center mb-5">

                                <h3 className="text-lg font-semibold text-gray-700">
                                    Price Range
                                </h3>

                                <div className="bg-red-50 text-red-600 px-5 py-2 rounded-full font-bold">

                                    ₹{minPrice} - ₹{maxPrice}

                                </div>

                            </div>

                            <Slider
                                range
                                min={0}
                                max={500}
                                value={[minPrice, maxPrice]}
                                onChange={(value) => {

                                    const [min, max] = value;

                                    setMinPrice(value[0]);
                                    setMaxPrice(value[1]);

                                    applyFilters(search, selectedCategory, min, max);
                                }}
                                trackStyle={[{
                                    backgroundColor: "#ef4444",
                                    height: 7
                                }]}
                                railStyle={{
                                    backgroundColor: "#e5e7eb",
                                    height: 7
                                }}
                                handleStyle={[
                                    {
                                        borderColor: "#ef4444",
                                        backgroundColor: "#fff",
                                        width: 22,
                                        height: 22,
                                        marginTop: -7,
                                        borderWidth: 4
                                    },
                                    {
                                        borderColor: "#ef4444",
                                        backgroundColor: "#fff",
                                        width: 22,
                                        height: 22,
                                        marginTop: -7,
                                        borderWidth: 4
                                    }
                                ]}
                            />

                        </div>

                    </div>


                    <div className="max-w-7xl mx-auto px-6">

                        <div className="flex justify-between items-center mt-12 mb-8">

                            <div>

                                <h2 className="text-3xl font-bold text-gray-800">
                                    🍽 Available Foods
                                </h2>

                                <p className="text-gray-500 mt-1">
                                    Showing {currentFoods.length} of {filteredFoods.length} food items
                                </p>

                            </div>

                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            {currentFoods.length === 0 ? (
                                <div className="col-span-full text-center py-20">

                                    <h2 className="text-3xl font-bold text-gray-700">
                                        No Item Found
                                    </h2>

                                    <p className="text-gray-500 mt-3">
                                        Try searching for another food item.
                                    </p>

                                </div>

                            ) : (
                                currentFoods.map((food) => (

                                    <Link
                                        to={`/food/${food.id}`}
                                        key={food.id}
                                        className="bg-white rounded-3xl shadow-md overflow-hidden hover:shadow-2xl transition duration-300 group"
                                    >

                                        <div className="relative overflow-hidden">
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
                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div className="flex flex-col md:flex-row items-center justify-between mt-14 gap-6">

                            {/* Showing Result */}
                            <div className="text-gray-600 font-medium">
                                Showing{" "}
                                <span className="text-red-600 font-bold">
                                    {indexOfFirstFood + 1}
                                </span>{" "}
                                -
                                <span className="text-red-600 font-bold">
                                    {Math.min(indexOfLastFood, filteredFoods.length)}
                                </span>{" "}
                                of{" "}
                                <span className="text-red-600 font-bold">
                                    {filteredFoods.length}
                                </span>{" "}
                                foods
                            </div>

                            {/* Pagination Buttons */}
                            <div className="flex items-center gap-2 flex-wrap">

                                {/* Previous */}
                                <button
                                    disabled={currentPage === 1}
                                    onClick={() => paginate(currentPage - 1)}
                                    className={`px-4 py-2 rounded-xl font-semibold transition
                    ${currentPage === 1
                                            ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                                            : "bg-white border border-red-300 text-red-500 hover:bg-red-500 hover:text-white shadow"
                                        }`}
                                >
                                    ← Previous
                                </button>

                                {/* Page Numbers */}
                                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (

                                    <button
                                        key={page}
                                        onClick={() => paginate(page)}
                                        className={`w-11 h-11 rounded-xl font-bold transition
                        ${currentPage === page
                                                ? "bg-red-500 text-white shadow-lg scale-105"
                                                : "bg-white border border-gray-300 text-gray-700 hover:bg-red-50 hover:border-red-500"
                                            }`}
                                    >
                                        {page}
                                    </button>

                                ))}

                                {/* Next */}
                                <button
                                    disabled={currentPage === totalPages}
                                    onClick={() => paginate(currentPage + 1)}
                                    className={`px-4 py-2 rounded-xl font-semibold transition
                    ${currentPage === totalPages
                                            ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                                            : "bg-white border border-red-300 text-red-500 hover:bg-red-500 hover:text-white shadow"
                                        }`}
                                >
                                    Next →
                                </button>

                            </div>

                        </div>
                    )}
                </div>

            </section>
        </PublicLayout>
    )
}

export default FoodList
