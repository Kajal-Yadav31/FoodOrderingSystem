import React, { useEffect, useState } from 'react'
import AdminLayout from '../components/AdminLayout'
import { FaEdit, FaTrash, FaListAlt, FaSearch, FaFileCsv } from "react-icons/fa";
import { CSVLink } from 'react-csv'
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

const ManageCategory = () => {
    const [Categories, setCategories] = useState([])
    const [allcategories, setAllCategories] = useState([])

    const [currentPage, setCurrentPage] = useState(1)
    const CategoriesPerPage = 6;

    useEffect(() => {
        fetch('http://127.0.0.1:8000/api/add-category/').then(res => res.json()).then(data => {
            setCategories(data)
            setAllCategories(data)
        })
    }, []);

    const handleSearch = (value) => {
        const keyword = value.toLowerCase();

        if (!keyword) {
            setCategories(allcategories);
            setCurrentPage(1);
            return;
        }

        const filtered = allcategories.filter((c) =>
            c.category_name.toLowerCase().includes(keyword)
        );

        setCategories(filtered);
        setCurrentPage(1);
    };

    const handleDelete = (id) => {
        if (!window.confirm("Are you sure you want to delete this category?"))
            return;

        fetch(`http://127.0.0.1:8000/api/category/${id}/`, {
            method: "DELETE",
        })
            .then((res) => res.json())
            .then((data) => {
                toast.success(data.message);

                const updated = Categories.filter((cat) => cat.id !== id);

                setCategories(updated);
                setAllCategories(updated);
            })
            .catch((err) => console.error(err));
    };

    const indexOfLastCategory = currentPage * CategoriesPerPage;
    const indexOfFirstCategory = indexOfLastCategory - CategoriesPerPage;

    const currentCategory = Categories.slice(
        indexOfFirstCategory,
        indexOfLastCategory
    );

    const totalPages = Math.ceil(Categories.length / CategoriesPerPage);

    const paginate = (page) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
        }
    };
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
                            {currentCategory.map((cat, index) => (
                                <tr key={cat.id} className="border-b hover:bg-rose-50 transition">
                                    <td className="py-4 px-6"> {indexOfFirstCategory + index + 1}</td>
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
                    {/* Pagination Buttons */}
                    <div className="flex justify-center items-center gap-2 py-6">

                        <button
                            disabled={currentPage === 1}
                            onClick={() => paginate(currentPage - 1)}
                            className={`px-4 py-2 rounded-lg font-semibold ${currentPage === 1
                                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                                    : "bg-white border border-red-300 text-red-500 hover:bg-red-500 hover:text-white"
                                }`}
                        >
                            ← Previous
                        </button>

                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                            <button
                                key={page}
                                onClick={() => paginate(page)}
                                className={`w-10 h-10 rounded-lg font-bold ${currentPage === page
                                        ? "bg-red-500 text-white"
                                        : "border border-gray-300 hover:bg-red-50"
                                    }`}
                            >
                                {page}
                            </button>
                        ))}

                        <button
                            disabled={currentPage === totalPages}
                            onClick={() => paginate(currentPage + 1)}
                            className={`px-4 py-2 rounded-lg font-semibold ${currentPage === totalPages
                                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                                    : "bg-white border border-red-300 text-red-500 hover:bg-red-500 hover:text-white"
                                }`}
                        >
                            Next →
                        </button>

                    </div>
                </div>
            </div>
        </AdminLayout>
    )
}

export default ManageCategory
