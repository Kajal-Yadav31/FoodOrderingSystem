import React, { useState, useEffect } from 'react';
import AdminLayout from '../components/AdminLayout';
import { toast } from 'react-toastify';

const AddFood = () => {
    const [categories, setCategories] = useState([]);

    const [formData, setFormData] = useState({
        category: '',
        item_name: '',
        item_price: '',
        item_description: '',
        image: null,
        item_quantity: ''
    })

    useEffect(() => {
        fetch('http://127.0.0.1:8000/api/add-category/')
            .then(res => res.json())
            .then(data => {
                setCategories(data)
            })
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }))
    }

    const handleFileChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            image: e.target.files[0]
        }))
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
        try {
            const response = await fetch('http://127.0.0.1:8000/api/add-food-item/', {
                method: 'POST',
                body: data,
            });

            const result = await response.json();

            if (response.ok) {
                toast.success(result.message);
                setFormData({
                    category: '',
                    item_name: '',
                    item_price: '',
                    item_description: '',
                    image: null,
                    item_quantity: ''
                })
            } else {
                toast.error(result.message);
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
                        Add Food Items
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
                                <option key={cat.id} value={cat.id}>{cat.category_name}</option>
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

                        <label className="block text-sm font-medium text-stone-700 mb-2">
                            Image
                        </label>

                        <input
                            name="image"
                            type="file" accept='image/*'
                            onChange={handleFileChange}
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
                                <span>Add Food Item</span>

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

export default AddFood
