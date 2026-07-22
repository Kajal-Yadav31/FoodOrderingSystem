import React, { useEffect, useState } from 'react'
import AdminLayout from '../components/AdminLayout'
import { FaEdit, FaTrash, FaListAlt, FaSearch, FaFileCsv } from "react-icons/fa";
import { CSVLink } from 'react-csv'
import { Link, useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const EditCategory = () => {
    const [categoryName, setCategoryName] = useState('')
    const { id } = useParams();
    const adminUser = localStorage.getItem('adminUser');
    const navigate = useNavigate();


    useEffect(() => {
        if (!adminUser) {
            navigation('/admin-login');
            return
        }
        fetch(`http://127.0.0.1:8000/api/category/${id}/`)
            .then(res => res.json())
            .then(data => setCategoryName(data.category_name))
            .catch(err => console.error(err))
    }, [id]);

    const handleUpdate = async (e) => {
        e.preventDefault();
        fetch(`http://127.0.0.1:8000/api/category/${id}/`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ category_name: categoryName })
        })
            .then(res => res.json()).then(data => {
                toast.success(data.message);
                setTimeout(() => {
                    navigate('/manage-category');
                }, 2000);
            })
            .catch(err => console.error(err))
    }


    return (
        <AdminLayout>
            <div className="flex items-center justify-center min-h-screen bg-rose-50">
                {/* Card Container */}
                <div className="relative flex flex-col m-6 bg-white shadow-2xl rounded-2xl md:m-0">

                    {/* Left Side */}
                    <div className="p-8 md:p-16 w-[500px]">

                        {/* Top Content */}
                        <h2 className="mb-4 text-4xl font-bold text-rose-600">
                            Edit Category
                        </h2>

                        <p className="max-w-sm mb-8 font-sans font-bold text-rose-300">
                            Create food categories for better organization of your delicious meals.
                        </p>

                        <form onSubmit={handleUpdate}>

                            {/* Category Name */}
                            <label className="block text-sm font-medium text-stone-700 mb-2">
                                Category Name
                            </label>

                            <input
                                type="text"
                                value={categoryName}
                                onChange={(e) => setCategoryName(e.target.value)}
                                placeholder="Enter category name"
                                required
                                className="w-full p-3 border border-rose-300 rounded-md 
                placeholder:font-medium 
                focus:outline-none 
                focus:ring-2 
                focus:ring-rose-300 
                focus:border-rose-300"
                            />

                            {/* Submit Button */}
                            <div className="flex flex-col mt-8">
                                <button
                                    type="submit"
                                    className="w-full flex justify-center items-center p-4 space-x-4 
                  font-bold text-white rounded-md shadow-lg 
                  bg-rose-700 hover:bg-rose-800 
                  transition duration-200"
                                >
                                    <span>Update Category</span>

                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="w-6"
                                        viewBox="0 0 24 24"
                                        strokeWidth="1.5"
                                        stroke="#ffffff"
                                        fill="none"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                        <line x1="5" y1="12" x2="19" y2="12" />
                                        <line x1="13" y1="18" x2="19" y2="12" />
                                        <line x1="13" y1="6" x2="19" y2="12" />
                                    </svg>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AdminLayout>
    )
}

export default EditCategory
