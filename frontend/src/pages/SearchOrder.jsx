import React, { useEffect, useState } from 'react'
import AdminLayout from '../components/AdminLayout'
import { FaEdit, FaTrash, FaListAlt, FaSearch } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify';

const SearchOrder = () => {

    const [searchTerm, setSearchTerm] = useState('');
    const [orders, setOrders] = useState([]);
    const [submitted, setSubmitted] = useState(false);
    const adminUser = localStorage.getItem('adminUser');
    const navigation = useNavigate();


    useEffect(() => {
        if (!adminUser) {
            navigation('/admin-login');
            return
        }
    }, []);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!searchTerm.trim()) return;
        try {
            const response = await fetch(`http://127.0.0.1:8000/api/search-order/?q=${searchTerm}`);

            const data = await response.json();
            setOrders(data);
            setSubmitted(true)
        }
        catch (error) {
            console.error(error)
            toast.error("Error connecting to server")
        }
    }

    return (
        <AdminLayout>
            <div className="max-w-6xl mx-auto p-6">

                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
                        <FaSearch className="text-red-500" />
                        Search Orders
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Search orders by Order Number
                    </p>
                </div>

                {/* Search Card */}
                <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">

                    <form
                        onSubmit={handleSearch}
                        className="flex flex-col md:flex-row gap-4"
                    >

                        <div className="relative flex-1">
                            <FaSearch
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="Enter Order Number..."
                                className="w-full pl-12 pr-4 py-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500"
                            />
                        </div>

                        <button
                            type="submit"
                            className="bg-red-500 hover:bg-red-600 text-white px-8 py-4 rounded-xl font-semibold transition"
                        >
                            Search Order
                        </button>

                    </form>
                </div>

                {/* Results */}
                {orders.length > 0 && (
                    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

                        <div className="p-5 border-b">
                            <h2 className="text-xl font-semibold flex items-center gap-2">
                                <FaListAlt className="text-red-500" />
                                Search Results
                            </h2>
                        </div>

                        <table className="w-full">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="p-4 text-left">
                                        S.No
                                    </th>
                                    <th className="p-4 text-left">
                                        Order Number
                                    </th>

                                    <th className="p-4 text-left">
                                        Order Date
                                    </th>

                                    <th className="p-4 text-center">
                                        Action
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {orders.map((order, index) => (
                                    <tr
                                        key={order.id}
                                        className="border-b hover:bg-gray-50"
                                    >
                                        <td className="p-4 font-medium">
                                            {index + 1}
                                        </td>
                                        <td className="p-4 font-medium">
                                            {order.order_number}
                                        </td>


                                        <td className="p-4">
                                            <span className="px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-700">
                                                {new Date(order.order_time).toLocaleString()}
                                            </span>
                                        </td>

                                        <td className="p-4 text-center">
                                            <a href={`/admin-view-order-detail/${order.order_number}`}

                                                className="inline-flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
                                            >
                                                <FaEdit />
                                                View
                                            </a>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                    </div>
                )}

                {submitted && orders.length === 0 && (
                    <div className="bg-white shadow rounded-2xl p-10 text-center">
                        <FaSearch className="text-5xl text-gray-300 mx-auto mb-4" />

                        <h3 className="text-xl font-semibold text-gray-600">
                            No Orders Found
                        </h3>

                        <p className="text-gray-400 mt-2">
                            Search using a valid order number.
                        </p>
                    </div>
                )}
            </div>
        </AdminLayout>
    );
}

export default SearchOrder
