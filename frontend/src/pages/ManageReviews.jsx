import React, { useEffect, useState } from 'react'
import AdminLayout from '../components/AdminLayout'
import { FaEdit, FaTrash, FaListAlt, FaSearch } from "react-icons/fa";
import { Star } from "lucide-react";
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const ManageReviews = () => {
    const [reviews, setReviews] = useState([])
    const adminUser = localStorage.getItem('adminUser');
    const navigate = useNavigate();


    useEffect(() => {
        if (!adminUser) {
            navigate('/admin-login');
            return
        }
        fetch('http://127.0.0.1:8000/api/all-reviews/').then(res => res.json()).then(data => {
            setReviews(data)
        })
    }, []);

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this review?")) {
            fetch(`http://127.0.0.1:8000/api/delete_review/${id}/`, {
                method: 'DELETE',
            })
                .then(res => res.json()).then(data => {
                    toast.success(data.message || "Review deleted successfully!");
                    setReviews(reviews.filter(r => r.id !== id))
                })
                .catch(err => console.error(err))
        }
    }


    return (
        <AdminLayout>
            <div className="p-6">
                {/* Heading */}
                <div className="flex items-center justify-center gap-3 mb-6">
                    <FaListAlt className="text-rose-700 text-3xl" />
                    <h3 className="text-rose-700 font-bold text-3xl">
                        Manage Reviews
                    </h3>
                </div>

                {/* Top Section */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">



                    <div className="flex items-center gap-4">
                        {/* Total Categories */}
                        <h4 className="text-rose-500 font-bold text-lg">
                            Total of All Orders :
                            <span className="ml-2 bg-rose-100 text-rose-700 px-3 py-1 rounded-lg">
                                {reviews.length}
                            </span>
                        </h4>
                    </div>
                </div>

                {/* Table Container */}
                <div className="bg-white shadow-lg rounded-2xl overflow-hidden border border-rose-100">
                    <table className="w-full text-left">

                        {/* Table Head */}
                        <thead className="bg-rose-700 text-white">
                            <tr >
                                <th className="py-4 px-6 font-semibold">S.No</th>
                                <th className="py-4 px-6 font-semibold">Food Item</th>
                                <th className="py-4 px-6 font-semibold">User</th>
                                <th className="py-4 px-6 font-semibold">Rating</th>
                                <th className="py-4 px-6 font-semibold">Comment</th>
                                <th className="py-4 px-6 font-semibold">Date</th>
                                <th className="py-4 px-6 font-semibold text-center">Action</th>
                            </tr>
                        </thead>

                        {/* Table Body */}
                        <tbody>
                            {reviews.map((r, index) => (
                                <tr key={r.id} className="border-b hover:bg-rose-50 transition">
                                    <td className="py-4 px-6">{index + 1}</td>
                                    <td className="py-4 px-6 font-medium">{r.food_name}</td>
                                    <td className="py-4 px-6 font-medium">{r.user_name}</td>
                                    <td className="py-4 px-6 font-medium"><div className="flex items-center gap-1">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <Star
                                                key={star}
                                                size={18}
                                                fill={r.rating >= star ? "#facc15" : "transparent"}
                                                className={
                                                    r.rating >= star
                                                        ? "text-yellow-400"
                                                        : "text-gray-300"
                                                }
                                            />
                                        ))}
                                    </div></td>
                                    <td className="py-4 px-6 max-w-sm">
                                        <p className="line-clamp-2 break-words text-gray-700">
                                            {r.comment}
                                        </p>
                                    </td>
                                    <td className="py-4 px-6">{new Date(r.created_at).toLocaleString()}</td>
                                    <td className="py-4 px-6">
                                        <div className="flex justify-center gap-3">

                                            <button onClick={() => handleDelete(r.id)} className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium transition">
                                                <FaTrash />
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}

                        </tbody>
                    </table>
                </div>
            </div>
        </AdminLayout>
    )
}

export default ManageReviews
