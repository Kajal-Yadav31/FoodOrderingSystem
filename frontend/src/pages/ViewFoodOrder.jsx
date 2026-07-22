import React, { useEffect, useState } from "react";
import AdminLayout from "../components/AdminLayout";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
    FaClipboardList,
    FaUser,
    FaMapMarkerAlt,
    FaClock,
    FaTruck,
} from "react-icons/fa";

const ViewFoodOrder = () => {
    const { orderNumber } = useParams();

    const [remark, setRemark] = useState("");

    const [data, setData] = useState(null);

    const adminUser = localStorage.getItem("adminUser");

    const navigate = useNavigate();

    useEffect(() => {
        if (!adminUser) {
            navigate("/admin-login");
            return;
        }

        fetch(
            `http://127.0.0.1:8000/api/admin-view-order-detail/${orderNumber}/`
        )
            .then((res) => res.json())
            .then((data) => {
                setData(data);
            });
    }, [orderNumber, adminUser, navigate]);

    if (!data) {
        return (
            <AdminLayout>
                <div className="text-center py-20 text-xl font-semibold">
                    Loading...
                </div>
            </AdminLayout>
        );
    }

    const { order, foods, tracking } = data;

    const getStatusColor = (status) => {
        switch (status) {
            case "Order Confirmed":
                return "bg-blue-100 text-blue-700";

            case "Food being Prepared":
                return "bg-yellow-100 text-yellow-700";

            case "Food Pickup":
                return "bg-purple-100 text-purple-700";

            case "Food Delivered":
                return "bg-green-100 text-green-700";

            case "Order Cancelled":
                return "bg-red-100 text-red-700";

            default:
                return "bg-gray-100 text-gray-700";
        }
    };

    const statusOptions = [
        "Order Confirmed",
        "Food being Prepared",
        "Food Pickup",
        "Food Delivered",
        "Order Cancelled"
    ];

    const currentStatus = order.order_final_status || "";

    const visibleOptions = statusOptions.slice(
        statusOptions.indexOf(currentStatus) + 1
    );

    return (
        <AdminLayout>
            <div className="min-h-screen bg-slate-100 p-6">

                {/* HEADER */}

                <div className="bg-gradient-to-r from-rose-600 to-pink-600 rounded-3xl p-8 text-white shadow-xl mb-8">

                    <div className="flex items-center gap-4">

                        <FaClipboardList size={40} />

                        <div>

                            <h1 className="text-3xl font-bold">
                                Order #{order.order_number}
                            </h1>

                            <p className="text-rose-100">
                                Complete Order Details
                            </p>

                        </div>

                    </div>

                </div>

                {/* USER INFO + FOODS */}

                <div className="grid lg:grid-cols-2 gap-8 mb-8">

                    {/* USER INFO */}

                    <div className="bg-white rounded-3xl shadow-lg overflow-hidden">

                        <div className="bg-rose-600 text-white px-6 py-4">

                            <h2 className="font-bold text-xl">
                                Customer Information
                            </h2>

                        </div>

                        <div className="p-6">

                            <div className="space-y-4">

                                <div className="flex justify-between border-b pb-2">
                                    <span className="font-semibold">
                                        First Name
                                    </span>

                                    <span>
                                        {order.user_first_name}
                                    </span>
                                </div>

                                <div className="flex justify-between border-b pb-2">
                                    <span className="font-semibold">
                                        Last Name
                                    </span>

                                    <span>
                                        {order.user_last_name}
                                    </span>
                                </div>

                                <div className="flex justify-between border-b pb-2">
                                    <span className="font-semibold">
                                        Email
                                    </span>

                                    <span>
                                        {order.user_email}
                                    </span>
                                </div>

                                <div className="flex justify-between border-b pb-2">
                                    <span className="font-semibold">
                                        Mobile
                                    </span>

                                    <span>
                                        {order.mobile || "N/A"}
                                    </span>
                                </div>

                                <div className="flex justify-between border-b pb-2">
                                    <span className="font-semibold">
                                        Address
                                    </span>

                                    <span className="text-right max-w-xs">
                                        {order.address}
                                    </span>
                                </div>

                                <div className="flex justify-between border-b pb-2">
                                    <span className="font-semibold">
                                        Order Time
                                    </span>

                                    <span>
                                        {new Date(
                                            order.order_time
                                        ).toLocaleString()}
                                    </span>
                                </div>

                                <div className="flex justify-between">

                                    <span className="font-semibold">
                                        Final Status
                                    </span>

                                    <span
                                        className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                                            order.order_final_status
                                        )}`}
                                    >
                                        {order.order_final_status ||
                                            "Pending"}
                                    </span>

                                </div>

                            </div>

                        </div>

                    </div>

                    {/* ORDERED FOODS */}

                    <div className="bg-white rounded-3xl shadow-lg overflow-hidden">

                        <div className="bg-indigo-600 text-white px-6 py-4">

                            <h2 className="font-bold text-xl">
                                Ordered Foods
                            </h2>

                        </div>

                        <div className="overflow-x-auto">

                            <table className="w-full">

                                <thead className="bg-slate-50">

                                    <tr>

                                        <th className="p-4 text-left">
                                            Image
                                        </th>

                                        <th className="p-4 text-left">
                                            Food
                                        </th>

                                        <th className="p-4 text-left">
                                            Price
                                        </th>

                                        <th className="p-4 text-left">
                                            Qty
                                        </th>

                                    </tr>

                                </thead>

                                <tbody>

                                    {foods.map((food, index) => (

                                        <tr
                                            key={food.id || index}
                                            className="border-t hover:bg-slate-50"
                                        >

                                            <td className="p-4">

                                                <img
                                                    src={`http://127.0.0.1:8000${food.image}`}
                                                    alt={food.item_name}
                                                    className="w-16 h-16 rounded-xl object-cover shadow"
                                                />

                                            </td>

                                            <td className="p-4 font-medium">
                                                {food.item_name}
                                            </td>

                                            <td className="p-4">
                                                ₹{food.item_price}
                                            </td>

                                            <td className="p-4">
                                                {food.quantity}
                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        </div>

                    </div>

                </div>

                {
                    order.order_final_status !== "Food Delivered" &&
                    order.order_final_status !== "Order Cancelled" && (

                        <div className="bg-white rounded-3xl shadow-lg overflow-hidden mb-8">

                            <div className="bg-orange-600 text-white px-6 py-4">

                                <h2 className="font-bold text-xl">
                                    Update Order Status
                                </h2>

                            </div>

                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    const status = e.target.status.value;
                                    const remark = e.target.remark.value;

                                    fetch('http://127.0.0.1:8000/api/update-order-status/', {
                                        method: 'POST',
                                        headers: { 'Content-Type': 'application/json' },
                                        body: JSON.stringify({
                                            order_number: order.order_number,
                                            status,
                                            remark,
                                        }),
                                    })
                                        .then((res) => res.json()).then((res) => {
                                            if (res.message) {
                                                toast.success(res.message);
                                                setTimeout(() => window.location.reload(), 1000);
                                            }
                                            else {
                                                toast.error(res.error || "Failed to update status");
                                            }
                                        })
                                        .catch(() => toast.error("Server error"));
                                }}
                                className="p-6"
                            >

                                <div className="grid md:grid-cols-2 gap-6">

                                    {/* STATUS */}

                                    <div>

                                        <label className="block mb-2 font-semibold text-gray-700">
                                            Select Status
                                        </label>

                                        <select
                                            name="status"

                                            required
                                            className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-orange-500 outline-none"
                                        >

                                            {visibleOptions.map((status, index) => (
                                                <option key={index} value={status}>
                                                    {status}
                                                </option>
                                            ))}

                                        </select>

                                    </div>

                                    {/* REMARK */}

                                    <div>

                                        <label className="block mb-2 font-semibold text-gray-700">
                                            Remark
                                        </label>

                                        <input
                                            type="text"
                                            name="remark"
                                            value={remark}
                                            onChange={(e) => setRemark(e.target.value)}
                                            placeholder="Enter remark..."
                                            required
                                            className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-orange-500 outline-none"
                                        />

                                    </div>

                                </div>

                                <div className="mt-6">

                                    <button
                                        type="submit"
                                        className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-xl font-semibold shadow"
                                    >
                                        Update Status
                                    </button>

                                </div>

                            </form>

                        </div>

                    )
                }

                {/* TRACKING HISTORY */}

                <div className="bg-white rounded-3xl shadow-lg overflow-hidden">

                    <div className="bg-emerald-600 text-white px-6 py-4">

                        <h2 className="font-bold text-xl flex items-center gap-2">
                            <FaTruck />
                            Tracking History
                        </h2>

                    </div>

                    <div className="overflow-x-auto">

                        <table className="w-full">

                            <thead className="bg-slate-50">

                                <tr>

                                    <th className="p-4 text-left">
                                        #
                                    </th>

                                    <th className="p-4 text-left">
                                        Status
                                    </th>

                                    <th className="p-4 text-left">
                                        Remark
                                    </th>

                                    <th className="p-4 text-left">
                                        Date
                                    </th>

                                </tr>

                            </thead>

                            <tbody>

                                {tracking.length > 0 ? (

                                    tracking.map((track, index) => (

                                        <tr
                                            key={index}
                                            className="border-t hover:bg-slate-50"
                                        >

                                            <td className="p-4">
                                                {index + 1}
                                            </td>

                                            <td className="p-4">

                                                <span
                                                    className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                                                        track.status
                                                    )}`}
                                                >
                                                    {track.status}
                                                </span>

                                            </td>

                                            <td className="p-4">
                                                {track.remark}
                                            </td>

                                            <td className="p-4">

                                                {new Date(
                                                    track.status_time
                                                ).toLocaleString()}

                                            </td>

                                        </tr>

                                    ))

                                ) : (

                                    <tr>

                                        <td
                                            colSpan="4"
                                            className="p-6 text-center text-gray-500"
                                        >
                                            No tracking history available
                                        </td>

                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>
        </AdminLayout>
    );
};

export default ViewFoodOrder;