
const FoodTypeBadge = ({ foodType }) => {
    const isVeg = foodType === "veg";

    if (!foodType) return null;

    return (
        <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold shadow-sm ${isVeg
                ? "bg-white text-green-700 border border-green-500"
                : "bg-white text-red-700 border border-red-500"
                }`}
            title={isVeg ? "Vegetarian" : "Non-Vegetarian"}
        >
            <span
                className={`w-2.5 h-2.5 rounded-full ${isVeg ? "bg-green-600" : "bg-red-600"
                    }`}
            />
            {isVeg ? "VEG" : "NON-VEG"}
        </span>
    );
};

export default FoodTypeBadge;
