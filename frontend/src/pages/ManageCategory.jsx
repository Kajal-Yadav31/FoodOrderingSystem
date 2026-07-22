import React, { useEffect, useState } from 'react'
import AdminLayout from '../components/AdminLayout'
import { FaEdit, FaTrash, FaListAlt, FaSearch, FaFileCsv } from "react-icons/fa";
import { CSVLink } from 'react-csv'
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

const ManageCategory = () => {
    const [Categories, setCategories] = useState([])
    const [allcategories, setAllCategories] = useState([])

    useEffect(() => {
        fetch('http://127.0.0.1:8000/api/add-category/').then(res => res.json()).then(data => {
            setCategories(data)
            setAllCategories(data)
        })
    }, []);

    const handleSearch = (s) => {
        const keyword = s.toLowerCase()
        if (!keyword) {
            setCategories(allcategories);
        }
        else {
            const filtered = Categories.filter((c) => c.category_name.toLowerCase().includes(keyword))
            setCategories(filtered)
        }
    }

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this category?")) {
            fetch(`http://127.0.0.1:8000/api/category/${id}/`, {
                method: 'DELETE',
            })
                .then(res => res.json()).then(data => {
                    toast.success(data.message);
                    setCategories(Categories.filter(cat => cat.id !== id))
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
                        Manage Food Category
                    </h3>
                </div>

                {/* Top Section */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">

                    {/* Search Bar */}
                    <div className="flex items-center bg-white border border-rose-200 rounded-xl px-4 py-3 shadow-sm w-full md:w-[350px]">
                        <FaSearch className="text-rose-400 mr-3" />
                        <input
                            type="text"
                            placeholder="Search category..."
                            className="w-full outline-none text-gray-700 placeholder:text-gray-400" onChange={(e) => handleSearch(e.target.value)}
                        />
                    </div>

                    <div className="flex items-center gap-4">
                        {/* Total Categories */}
                        <h4 className="text-rose-500 font-bold text-lg">
                            Total Categories :
                            <span className="ml-2 bg-rose-100 text-rose-700 px-3 py-1 rounded-lg">
                                {Categories.length}
                            </span>
                        </h4>

                        {/* Export CSV Button */}
                        <CSVLink
                            data={Categories}
                            filename="categories.csv"
                            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-4 py-2 rounded-lg shadow-md transition duration-200"
                        >
                            <FaFileCsv className="text-lg" />
                            Export CSV
                        </CSVLink>
                    </div>
                </div>

                {/* Table Container */}
                <div className="bg-white shadow-lg rounded-2xl overflow-hidden border border-rose-100">
                    <table className="w-full text-left">

                        {/* Table Head */}
                        <thead className="bg-rose-700 text-white">
                            <tr >
                                <th className="py-4 px-6 font-semibold">S.No</th>
                                <th className="py-4 px-6 font-semibold">Category Name</th>
                                <th className="py-4 px-6 font-semibold">Created Date</th>
                                <th className="py-4 px-6 font-semibold text-center">Actions</th>
                            </tr>
                        </thead>

                        {/* Table Body */}
                        <tbody>
                            {Categories.map((cat, index) => (
                                <tr key={cat.id} className="border-b hover:bg-rose-50 transition">
                                    <td className="py-4 px-6">{index + 1}</td>
                                    <td className="py-4 px-6 font-medium">{cat.category_name}</td>
                                    <td className="py-4 px-6">{new Date(cat.create_date).toLocaleString()}</td>
                                    <td className="py-4 px-6">
                                        <div className="flex justify-center gap-3">

                                            {/* Edit Button */}
                                            <Link to={`/edit-category/${cat.id}`} className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transition">
                                                <FaEdit />
                                                Edit
                                            </Link>

                                            {/* Delete Button */}
                                            <button onClick={() => handleDelete(cat.id)} className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium transition">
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

export default ManageCategory
