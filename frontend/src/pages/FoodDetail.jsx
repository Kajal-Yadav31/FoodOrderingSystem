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

    const [reviews, setReviews] = useState([]);
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');
    const [hoveredRating, setHoveredRating] = useState(0);
    const [editId, setEditId] = useState(null);


    useEffect(() => {
        fetch(`http://127.0.0.1:8000/api/foods/${id}/`)
            .then(res => res.json())
            .then(data => {
                setFood(data)
            })
            .catch(error => console.log(error));

        fetch(`http://127.0.0.1:8000/api/reviews/${id}/`)
            .then(res => res.json())
            .then(data => {
                setReviews(data)
            })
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

    const handleReviewSubmit = async () => {
        if (!userId) {
            toast.warning("Please login first to submit review")
            navigate('/login')
        }

        if (rating < 1 || rating > 5) {
            toast.error('Please select a rating from 1 to 5')
            return;
        }

        const payload = {
            user_id: userId,
            food: id,
            rating,
            comment
        }

        const url = editId ? `http://127.0.0.1:8000/api/review_edit/${editId}/` : `http://127.0.0.1:8000/api/reviews/add/${id}/`

        const method = editId ? 'PUT' : 'POST';

        try {
            const response = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            })


            if (response.ok) {
                toast.success(editId ? 'Review updated' : 'Review submitted')
                setComment('');
                setRating(0);
                setEditId(null);
                const updatedReviews = await fetch(`http://127.0.0.1:8000/api/reviews/${id}/`).then(res => res.json());
                setReviews(updatedReviews)
            }
            else {
                toast.error('Something went wrong');
            }
        }
        catch (error) {
            console.error(error);
            toast.error("Error connecting to server")
        }
    }

    const fetchReviews = async () => {
        const res = await fetch(`http://127.0.0.1:8000/api/reviews/${id}/`);
        const data = await res.json();
        setReviews(data);
    }

    const handleDeleteReview = async (id) => {
        const confirmDelete = window.confirm('Are you sure to delete this review?');
        if (!confirmDelete) return;

        const res = await fetch(`http://127.0.0.1:8000/api/review_edit/${id}/`, {
            method: 'DELETE',
        });
        if (res.ok) {
            toast.success('Review Deleted');
            fetchReviews();
        }
        else {
            toast.error('Failed to delete')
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

    const handleEditReview = (rev) => {
        setRating(rev.rating);
        setComment(rev.comment);
        setEditId(res.id)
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

                                            {Number(userId) === review.user && (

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
