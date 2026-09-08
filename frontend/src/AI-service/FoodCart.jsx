import React from "react";
import { useNavigate } from "react-router-dom";

const FoodCard = ({ food, onAddToCart, onWishlist }) => {
    const navigate = useNavigate();

    const handleViewDetails = () => {
        // Change this route only if your existing food-details
        // page uses a different URL.
        navigate(`/food/${food.id}`);
    };

    const imageUrl = food.image
        ? food.image.startsWith("http")
            ? food.image
            : `http://127.0.0.1:8000/media/${food.image}`
        : "https://via.placeholder.com/600x400?text=No+Image";

    return (
        <div className="group bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">

            {/* IMAGE */}
            <div
                onClick={handleViewDetails}
                className="relative h-36 overflow-hidden cursor-pointer bg-gray-100"
            >
                <img
                    src={imageUrl}
                    alt={food.item_name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                        e.currentTarget.src =
                            "https://via.placeholder.com/600x400?text=Food";
                    }}
                />

                {/* Category badge */}
                {food.category__category_name && (
                    <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-gray-700 text-xs font-medium px-3 py-1.5 rounded-full shadow-sm">
                        {food.category__category_name}
                    </span>
                )}

                {/* Wishlist */}
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onWishlist?.(food);
                    }}
                    className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-gray-600 hover:text-red-500 hover:bg-white transition shadow-sm"
                    title="Add to wishlist"
                >
                    ♡
                </button>
            </div>

            {/* CONTENT */}
            <div className="p-3">

                {/* Name + rating */}
                <div className="flex items-start justify-between gap-3">

                    <div className="min-w-0">
                        <h3
                            onClick={handleViewDetails}
                            className="text-base font-semibold text-gray-800 cursor-pointer hover:text-red-500 transition truncate"
                        >
                            {food.item_name}
                        </h3>

                        <p className="text-xs text-gray-400 mt-1">
                            {food.category__category_name || "Food"}
                        </p>
                    </div>

                    {food.average_rating !== null &&
                        food.average_rating !== undefined && (
                            <div className="flex items-center gap-1 bg-green-50 text-green-700 px-2 py-1 rounded-lg text-xs font-semibold flex-shrink-0">
                                <span>★</span>
                                <span>
                                    {Number(food.average_rating).toFixed(1)}
                                </span>
                            </div>
                        )}
                </div>

                {/* Description */}
                <p className="text-sm text-gray-500 mt-2 leading-5 line-clamp-2 min-h-[40px]">
                    {food.item_description ||
                        "A delicious choice from our menu."}
                </p>

                {/* Price */}
                <div className="flex items-center justify-between mt-3">

                    <div>
                        <span className="text-xl font-bold text-gray-800">
                            ₹{food.item_price}
                        </span>
                    </div>

                    {food.is_available ? (
                        <span className="flex items-center gap-1.5 text-xs text-green-600">
                            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                            Available
                        </span>
                    ) : (
                        <span className="text-xs text-red-500">
                            Currently unavailable
                        </span>
                    )}
                </div>

                {/* ACTIONS */}
                <div className="flex gap-2 mt-3">

                    <button
                        disabled={!food.is_available}
                        onClick={() => onAddToCart?.(food)}
                        className="flex-1 bg-red-500 text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-red-600 active:scale-[0.98] transition disabled:bg-gray-300 disabled:cursor-not-allowed"
                    >
                        {food.is_available
                            ? "Add to Cart"
                            : "Unavailable"}
                    </button>

                    <button
                        onClick={handleViewDetails}
                        className="px-4 py-2.5 border border-gray-200 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-50 hover:border-gray-300 transition"
                    >
                        Details
                    </button>

                </div>
            </div>
        </div>
    );
}

export default FoodCard;

