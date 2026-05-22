import React, { useState } from 'react';
import AdminLayout from '../components/AdminLayout';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';


const AddCategory = () => {
    const navigate = useNavigate();

    const [categoryName, setCategoryName] = useState('');

    const handleAddCategory = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('http://127.0.0.1:8000/api/add-category/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ category_name: categoryName, })
            });

            const data = await response.json();

            if (response.ok) {
                toast.success(data.message);
                setCategoryName("");
            } else {
                toast.error(data.message);
            }
        }
        catch (error) {
            console.error(error)
            toast.error("Error connecting to server")
        }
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
                            Add Category
                        </h2>

                        <p className="max-w-sm mb-8 font-sans font-bold text-rose-300">
                            Create food categories for better organization of your delicious meals.
                        </p>

                        <form onSubmit={handleAddCategory}>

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
                                    <span>Add Category</span>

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

export default AddCategory
