import React, { useEffect, useState, useContext } from 'react'
import PublicLayout from '../components/PublicLayout'
import { useParams, useNavigate } from 'react-router-dom';
import {
    ShoppingCart,
    Heart,
    Star,
    Ban
} from "lucide-react";
import { toast } from 'react-toastify';
import axiosInstance from '../utils/axiosInstance';
import { AuthContext } from '../utils/AuthProvider';
import { useWishlist } from "../context/WishlistContext";
import FoodTypeBadge from "../components/FoodTypeBadge";


const FoodDetail = () => {
    const navigate = useNavigate();
    const [food, setFood] = useState(null);
    const { id } = useParams();
    const [wishlist, setWishlist] = useState([])

    const { setWishlistCount } = useWishlist();
    const { isLoggedIn } = useContext(AuthContext);

    const [quantity, setQuantity] = useState(1);

    const [reviews, setReviews] = useState([]);
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');
    const [hoveredRating, setHoveredRating] = useState(0);
    const [editId, setEditId] = useState(null);


    useEffect(() => {
        const fetchFoodDetails = async () => {
            try {
                const response = await axiosInstance.get(`foods/${id}/`);
                setFood(response.data)
            } catch (error) {
                console.error("Failed to fetch food details:", error)
                toast.error("failed to load food details")
            }
        }

        const fetchReviews = async () => {
            try {
                const response = await axiosInstance.get(`reviews/${id}/`)
                setReviews(response.data)
            } catch (error) {
                console.error("Failed to fetch reviews ", error)
                toast.error("Failed to load reviews")
            }
        }
        fetchFoodDetails()
        fetchReviews()
    }, [id])

    useEffect(() => {
        const fetchWishlist = async () => {
            if (!isLoggedIn) {
                setWishlist([])
                setWishlistCount(0)
                return;
            }
            try {
                const response = await axiosInstance.get("wishlist/")
                const wishlistIds = response.data.map(
                    (item) => Number(item.food_id)
                );
                setWishlist(wishlistIds)
                setWishlistCount(wishlistIds.length)
            } catch (error) {
                console.error("Failed to fetch wishlist:", error.response?.data || error)
                toast.error("Failed to load wishlist");
            }
        }
        fetchWishlist();
    }, [isLoggedIn, setWishlistCount]);

    const handleAddToCart = async () => {
        if (!isLoggedIn) {
            toast.info("Please login first")
            navigate('/login')
            return
        }
        try {
            const response = await axiosInstance.post("cart-add/", { food_id: food.id, quantity: quantity })
            toast.success(response.data.message || "Item added to cart");
            setTimeout(() => {
                navigate('/cart')
            }, 2000)
        }
        catch (error) {
            console.error("failed to add item to cart:", error)
            toast.error(error.response?.data?.message || error.response?.data?.error || "Failed to add item to cart")
        }
    }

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


    const fetchReviews = async () => {
        try {
            const response = await axiosInstance.get(`reviews/${id}/`)
            setReviews(response.data)
        }
        catch (error) {
            console.error("failed to refresh reviews:", error)
            toast.error("Failed to refresh reviews")
        }
    }

    const handleReviewSubmit = async () => {
        if (!isLoggedIn) {
            toast.warning("Please login first to submit review")
            navigate('/login')
            return
        }

        if (rating < 1 || rating > 5) {
            toast.error('Please select a rating from 1 to 5')
            return;
        }
        if (!comment.trim()) {
            toast.error("Please write a comment")
            return;
        }

        const payload = {
            rating: Number(rating),
            comment: comment.trim()
        }

        const url = editId ? `review_edit/${editId}/` : `reviews/add/${id}/`

        try {
            if (editId) {
                await axiosInstance.put(url, payload);
            } else {
                await axiosInstance.post(url, payload)
            }

            setComment('');
            setRating(0);
            setHoveredRating(0)
            setEditId(null);
            await fetchReviews()
        }
        catch (error) {
            console.error("Failed to submit review:", error);
            toast.error(error.response?.data?.message || error.response?.data?.error || "Something went wrong");
        }
    }

    const handleDeleteReview = async (reviewId) => {
        const confirmDelete = window.confirm('Are you sure to delete this review?');
        if (!confirmDelete) return;

        try {
            await axiosInstance.delete(`review_edit/${reviewId}/`)
            toast.success("Review deleted")
            if (Number(editId) === Number(reviewId)) {
                setEditId(null)
                setRating(0)
                setComment('')
            }
            await fetchReviews()
        } catch (error) {
            console.error("Failed to delete review:", error)
            toast.error(error.response?.data?.message || error.response?.data?.error || "Failed to delete review")
        }
    }

    const renderStars = (count, clickable = false) => {
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            stars.push(
                <i
                    key={i}
                    className={`fa-star ${i <= (hoveredRating || count) ? 'fas text-warning' : 'far text-secondary'}`}
                    style={{ cursor: clickable ? 'pointer' : 'default', fontSize: '20px', marginRight: '4px' }}
                    onClick={clickable ? () => setRating(i) : undefined}
                    onMouseEnter={clickable ? () => setHoveredRating(i) : undefined}
                    onMouseLeave={clickable ? () => setHoveredRating(0) : undefined}>
                </i>
            )
        }
        return stars;
    }

    const handleEditReview = (review) => {
        setRating(review.rating);
        setComment(review.comment);
        setEditId(review.id)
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
                        <div className=" relative overflow-hidden rounded-3xl bg-white shadow-xl group">
                            <div className="absolute top-4 left-4 z-10">
                                <FoodTypeBadge foodType={food.food_type} />
                            </div>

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
                            {/* Quantity */}
                            <div className="flex items-center gap-4 mt-8">
                                <label className="font-semibold text-gray-700">
                                    Quantity:
                                </label>

                                <button
                                    type="button"
                                    disabled={quantity <= 1}
                                    onClick={() =>
                                        setQuantity((previous) =>
                                            Math.max(1, previous - 1)
                                        )
                                    }
                                    className="px-3 py-2 rounded-lg border border-gray-300 disabled:opacity-50"
                                >
                                    -
                                </button>

                                <span className="font-bold">
                                    {quantity}
                                </span>

                                <button
                                    type="button"
                                    onClick={() =>
                                        setQuantity((previous) => previous + 1)
                                    }
                                    className="px-3 py-2 rounded-lg border border-gray-300"
                                >
                                    +
                                </button>
                            </div>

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




                                <button
                                    type="button"
                                    onClick={(e) => toggleWishlist(e, food.id)}
                                    className="flex items-center gap-3 border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white px-10 py-4 rounded-2xl font-bold text-lg transition duration-300"
                                    aria-label={
                                        wishlist.includes(Number(food.id))
                                            ? "Remove from wishlist"
                                            : "Add to wishlist"
                                    }
                                >
                                    <Heart
                                        size={22}
                                        fill={
                                            wishlist.includes(Number(food.id))
                                                ? "currentColor"
                                                : "none"
                                        }
                                    />
                                    {wishlist.includes(Number(food.id))
                                        ? "Remove from Wishlist"
                                        : "Add to Wishlist"}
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
                        {/* ================= REVIEWS SECTION ================= */}

                        <div className="mt-16">

                            <h2 className="text-3xl font-bold text-gray-800 mb-8">
                                Customer Reviews
                            </h2>

                            {/* Review Form */}

                            <div className="bg-white rounded-3xl shadow-xl p-8">

                                <h3 className="text-2xl font-bold text-gray-800">
                                    {editId ? "Edit Your Review" : "Write a Review"}
                                </h3>

                                <p className="text-gray-500 mt-2">
                                    Share your experience with this food.
                                </p>

                                {/* Rating */}

                                <div className="mt-6">

                                    <label className="font-semibold text-gray-700 block mb-3">
                                        Rating
                                    </label>

                                    <div className="flex gap-2">

                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <button
                                                key={star}
                                                type="button"
                                                onClick={() => setRating(star)}
                                                onMouseEnter={() => setHoveredRating(star)}
                                                onMouseLeave={() => setHoveredRating(0)}
                                            >
                                                <Star
                                                    size={32}
                                                    fill={(hoveredRating || rating) >= star ? "#facc15" : "transparent"}
                                                    className={
                                                        (hoveredRating || rating) >= star
                                                            ? "text-yellow-400"
                                                            : "text-gray-300"
                                                    }
                                                />
                                            </button>
                                        ))}

                                    </div>

                                </div>

                                {/* Comment */}

                                <div className="mt-8">

                                    <label className="font-semibold text-gray-700 block mb-3">
                                        Comment
                                    </label>

                                    <textarea
                                        rows="5"
                                        value={comment}
                                        onChange={(e) => setComment(e.target.value)}
                                        placeholder="Write your review..."
                                        className="w-full rounded-2xl border border-gray-300 p-4 outline-none focus:ring-2 focus:ring-red-400 resize-none"
                                    />

                                </div>

                                {/* Submit */}

                                <button
                                    onClick={handleReviewSubmit}
                                    className="mt-8 bg-red-500 hover:bg-red-600 text-white px-10 py-4 rounded-2xl font-bold transition shadow-lg"
                                >
                                    {editId ? "Update Review" : "Submit Review"}
                                </button>

                            </div>

                            {/* Existing Reviews */}

                            <div className="mt-10 space-y-6">

                                {reviews.length === 0 ? (

                                    <div className="bg-white rounded-3xl shadow-lg p-10 text-center">

                                        <p className="text-gray-500 text-lg">
                                            No reviews yet.
                                        </p>

                                    </div>

                                ) : (

                                    reviews.map((review) => (
                                        <div
                                            key={review.id}
                                            className="bg-white rounded-3xl shadow-lg p-8"
                                        >

                                            <div className="flex justify-between items-start">

                                                <div>

                                                    <h3 className="font-bold text-xl text-gray-800">
                                                        {review.user_name}
                                                    </h3>

                                                    <div className="flex mt-2">

                                                        {[1, 2, 3, 4, 5].map((star) => (
                                                            <Star
                                                                key={star}
                                                                size={18}
                                                                fill={review.rating >= star ? "#facc15" : "transparent"}
                                                                className={
                                                                    review.rating >= star
                                                                        ? "text-yellow-400"
                                                                        : "text-gray-300"
                                                                }
                                                            />
                                                        ))}

                                                    </div>

                                                </div>

                                                <span className="text-sm text-gray-400">
                                                    {new Date(review.created_at).toLocaleDateString()}
                                                </span>

                                            </div>

                                            <p className="mt-3 text-gray-600 leading-7">
                                                {review.comment}
                                            </p>

                                            {/* Edit/Delete only for current user */}

                                            {isLoggedIn && review.is_owner && (

                                                <div className="flex gap-2 mt-3">

                                                    <button
                                                        onClick={() => {
                                                            setEditId(review.id);
                                                            setRating(review.rating);
                                                            setComment(review.comment);
                                                        }}
                                                        className="px-5 py-2 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-semibold transition"
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        onClick={() => handleDeleteReview(review.id)}
                                                        className="px-5 py-2 rounded-xl bg-red-500 hover:bg-red-600 text-white font-semibold transition"
                                                    >
                                                        Delete
                                                    </button>

                                                </div>

                                            )}

                                        </div>
                                    ))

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
