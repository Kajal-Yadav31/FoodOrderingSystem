import React, { useEffect, useState } from 'react'
import AdminLayout from '../components/AdminLayout'
import { FaEdit, FaTrash, FaListAlt, FaSearch, FaFileCsv } from "react-icons/fa";
import { CSVLink } from 'react-csv'
import { Link, useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const EditFood = () => {
    const navigate = useNavigate();
    const [categories, setCategories] = useState([]);
    const [previewImage, setPreviewImage] = useState("");

    const [formData, setFormData] = useState({
        category: '',
        item_name: '',
        item_price: '',
        item_description: '',
        image: '',
        item_quantity: '',
        is_available: true,
    })

    const { id } = useParams();
    const adminUser = localStorage.getItem('adminUser');




    useEffect(() => {
        if (!adminUser) {
            navigate('/admin-login');
            return
        }
        fetch(`http://127.0.0.1:8000/api/edit-food/${id}/`)
            .then(res => res.json())
            .then(data => {
                console.log("Food Data:", data);

                setFormData({
                    category: data.category,
                    item_name: data.item_name,
                    item_price: data.item_price,
                    item_description: data.item_description,
                    image: data.image,
                    item_quantity: data.item_quantity,
                    is_available: data.is_available,
                });

                if (data.image) {
                    setPreviewImage(
                        `http://127.0.0.1:8000/${data.image}`
                    );
                }
            })
            .catch(err => console.error(err));

        fetch(`http://127.0.0.1:8000/api/add-category/`)
            .then(res => res.json())
            .then(data => {
                console.log("Categories:", data);
                setCategories(data);
            })
            .catch(err => console.error(err));


    }, [id]);


    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }))
    }

    const handleFileChange = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        setFormData(prev => ({
            ...prev,
            image: file
        }));

        setPreviewImage(
            URL.createObjectURL(file)
        );
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = new FormData();

        data.append("category", formData.category)
        data.append("item_name", formData.item_name)
        data.append("item_description", formData.item_description)
        data.append("item_quantity", formData.item_quantity)
        data.append("item_price", formData.item_price)
        data.append("image", formData.image)
        data.append("is_available", formData.is_available)

        if (formData.image instanceof File) {
            data.append("image", formData.image);
        }
        try {
            const response = await fetch(`http://127.0.0.1:8000/api/edit-food/${id}/`, {
                method: 'PUT',
                body: data,
            });

            const result = await response.json();

            if (response.ok) {
                toast.success(result.message);
                setTimeout(() => {
                    navigate("/manage-food");
                }, 2000);

            } else {
                toast.error(
                    result.message || "Failed to update food item"
                );
            }
        }
        catch (error) {
            console.error(error)
            toast.error("Error connecting to server")
        }
    }


    return (
        <AdminLayout>
            <div className="flex justify-center p-8 min-h-screen bg-rose-50">
                <div className="bg-white shadow-xl rounded-2xl w-full max-w-3xl p-10">
                    <h2 className="text-4xl font-bold text-rose-600 mb-3">
                        Edit Food Items
                    </h2>

                    <p className="text-rose-400 font-medium mb-8">
                        Add delicious food items for your customers.
                    </p>

                    <form onSubmit={handleSubmit} encType='multipart/form-data' className="space-y-5">

                        <label className="block text-sm font-medium text-stone-700 mb-2">
                            Food Category
                        </label>

                        <select name="category" value={formData.category} onChange={handleChange} required className="w-full p-3 border border-rose-300 rounded-md focus:outline-none focus:ring-2 
                        focus:ring-rose-300 focus:border-rose-300">
                            <option value="">Select Category</option>
                            {categories.map((cat, index) => (
                                <option
                                    key={cat.id}
                                    value={cat.id}
                                >
                                    {cat.category_name}
                                </option>
                            ))}
                        </select>

                        <label className="block text-sm font-medium text-stone-700 mb-2">
                            Food Item Name
                        </label>

                        <input
                            name="item_name"
                            type="text"
                            value={formData.item_name}
                            onChange={handleChange}
                            placeholder="Enter FoodItem name"
                            required
                            className="w-full p-3 border border-rose-300 rounded-md 
                placeholder:font-medium 
                focus:outline-none 
                focus:ring-2 
                focus:ring-rose-300 
                focus:border-rose-300"
                        />

                        <label className="block text-sm font-medium text-stone-700 mb-2">
                            Food Description
                        </label>

                        <textarea
                            name="item_description"

                            value={formData.item_description}
                            onChange={handleChange}
                            placeholder="Food Description"
                            required
                            className="w-full p-3 border border-rose-300 rounded-lg 
                placeholder:font-medium 
                focus:outline-none 
                focus:ring-2 
                focus:ring-rose-300 
                focus:border-rose-300"
                        />

                        <label className="block text-sm font-medium text-stone-700 mb-2">
                            Item Quantity
                        </label>

                        <input
                            name="item_quantity"
                            type="text"
                            value={formData.item_quantity}
                            onChange={handleChange}
                            placeholder="Quantity (e.g. 2 pcs)"
                            required
                            className="w-full p-3 border border-rose-300 rounded-md 
                placeholder:font-medium 
                focus:outline-none 
                focus:ring-2 
                focus:ring-rose-300 
                focus:border-rose-300"
                        />

                        <label className="block text-sm font-medium text-stone-700 mb-2">
                            Price(₹)
                        </label>

                        <input
                            name="item_price"
                            type="number" step="0.01"
                            value={formData.item_price}
                            onChange={handleChange}
                            required
                            placeholder="Price"
                            className="w-full p-3 border border-rose-300 rounded-md 
                placeholder:font-medium 
                focus:outline-none 
                focus:ring-2 
                focus:ring-rose-300 
                focus:border-rose-300"
                        />


                        <div className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-xl shadow-sm">
                            <div>
                                <p className="font-medium text-gray-800">
                                    Food Availability
                                </p>

                                <p className="text-sm text-gray-500">
                                    {formData.is_available
                                        ? "Currently Available"
                                        : "Currently Unavailable"}
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() =>
                                    setFormData({
                                        ...formData,
                                        is_available: !formData.is_available,
                                    })
                                }
                                className={`relative inline-flex h-7 w-14 items-center rounded-full transition-all duration-300 ${formData.is_available
                                    ? "bg-green-500"
                                    : "bg-gray-300"
                                    }`}
                            >
                                <span
                                    className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform duration-300 ${formData.is_available
                                        ? "translate-x-8"
                                        : "translate-x-1"
                                        }`}
                                />
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            {/* Upload Section */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Food Image
                                </label>

                                <label
                                    htmlFor="image"
                                    className="flex flex-col items-center justify-center h-52 border-2 border-dashed border-rose-300 rounded-xl bg-rose-50 cursor-pointer hover:bg-rose-100 transition"
                                >
                                    <svg
                                        className="w-10 h-10 text-rose-400 mb-2"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                                        />
                                    </svg>

                                    <p className="font-medium text-gray-700">
                                        Click to upload image
                                    </p>



                                    <input
                                        id="image"
                                        type="file"
                                        accept="image/*"
                                        onChange={handleFileChange}
                                        className="hidden"
                                    />
                                </label>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Preview
                                </label>

                                <div className="h-52 border-2 border-gray-200 rounded-xl overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 shadow-sm flex items-center justify-center">
                                    {previewImage ? (
                                        <img
                                            src={previewImage}
                                            alt="Food Preview"
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <div className="text-center">
                                            <p className="text-sm text-gray-500">
                                                Image Preview
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>

                        </div>


                        {/* Submit Button */}
                        <div className="flex flex-col mt-8">
                            <button
                                type="submit"
                                className="w-full flex justify-center items-center p-4 space-x-4 
                  font-bold text-white rounded-md shadow-lg 
                  bg-rose-700 hover:bg-rose-800 
                  transition duration-200"
                            >
                                <span>Update Food Item</span>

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
        </AdminLayout>

    )
}

export default EditFood
