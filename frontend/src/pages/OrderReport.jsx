import React, { useEffect, useState } from 'react'
import AdminLayout from '../components/AdminLayout'
import { FaEdit, FaTrash, FaListAlt, FaSearch } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify';

const OrderReport = () => {
    const [formData, setFormData] = useState({
        from_date: '',
        to_date: '',
        status: 'all',
    })
    const [orders, setOrders] = useState([])
    const adminUser = localStorage.getItem('adminUser');
    const navigation = useNavigate();


    useEffect(() => {
        if (!adminUser) {
            navigation('/admin-login');
            return
        }
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('http://127.0.0.1:8000/api/order-between-dates/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (response.ok) {

                setOrders(data);
            } else {
                toast.error(data.message);
            }
        }
        catch (error) {
            console.error(error)
            toast.error("Error connecting to server")
        }
    }

    const HandleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }


    return (
        <AdminLayout>

            <div className="min-h-screen bg-gray-100 p-6">

                {/* HEADER */}
                <div className="text-center mb-10">

                    <div className="flex justify-center mb-4">
                        <FaListAlt className="text-rose-700 text-5xl" />
                    </div>

                    <h1 className="text-4xl font-bold text-gray-800">
                        Order Reports
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Generate order reports between selected dates
                    </p>

                </div>

                {/* FILTER CARD */}
                <form
                    onSubmit={handleSubmit}
                    className="bg-white rounded-2xl shadow-lg p-8 mb-8 border border-gray-100"
                >

                    <div className="grid md:grid-cols-3 gap-6">

                        {/* FROM DATE */}
                        <div>

                            <label className="block text-gray-700 font-semibold mb-2">
                                From Date
                            </label>

                            <input
                                type="date"
                                name="from_date"
                                value={formData.from_date}
                                onChange={HandleChange}
                                required
                                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-rose-500"
                            />

                        </div>

                        {/* TO DATE */}
                        <div>

                            <label className="block text-gray-700 font-semibold mb-2">
                                To Date
                            </label>

                            <input
                                type="date"
                                name="to_date"
                                value={formData.to_date}
                                onChange={HandleChange}
                                required
                                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-rose-500"
                            />

                        </div>

                        {/* STATUS */}
                        <div>

                            <label className="block text-gray-700 font-semibold mb-2">
                                Order Status
                            </label>

                            <select
                                name="status"
                                value={formData.status}
                                onChange={HandleChange}
                                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-rose-500"
                            >

                                <option value="all">
                                    All Orders
                                </option>

                                <option value="not_Confirmed">
                                    Not Confirmed
                                </option>

                                <option value="Order Confirmed">
                                    Order Confirmed
                                </option>

                                <option value="Food being Prepared">
                                    Food Being Prepared
                                </option>

                                <option value="Food Pickup">
                                    Food Pickup
                                </option>

                                <option value="order Delivered">
                                    Food Delivered
                                </option>

                                <option value="order Cancelled">
                                    Food Cancelled
                                </option>

                            </select>

                        </div>

                    </div>

                    <div className="flex justify-center mt-8">

                        <button
                            type="submit"
                            className="flex items-center gap-3 bg-rose-700 hover:bg-rose-800 text-white px-10 py-3 rounded-xl font-semibold shadow-md transition duration-300"
                        >

                            <FaSearch />

                            Generate Report

                        </button>

                    </div>

                </form>

                {/* EMPTY STATE */}
                {orders.length === 0 && (

                    <div className="bg-white rounded-2xl shadow-lg p-16 text-center">

                        <FaSearch className="text-6xl text-gray-300 mx-auto mb-4" />

                        <h3 className="text-2xl font-bold text-gray-700">
                            No Reports Generated
                        </h3>

                        <p className="text-gray-500 mt-2">
                            Select a date range and click Generate Report
                        </p>

                    </div>

                )}

                {/* REPORT TABLE */}
                {orders.length > 0 && (

                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">

                        <div className="bg-rose-700 text-white px-6 py-4">

                            <h2 className="text-xl font-bold">
                                Report Results
                            </h2>

                        </div>

                        <div className="overflow-x-auto">

                            <table className="w-full">

                                <thead>

                                    <tr className="bg-gray-100 text-gray-700">

                                        <th className="px-6 py-4 text-left">
                                            #
                                        </th>

                                        <th className="px-6 py-4 text-left">
                                            Order Number
                                        </th>

                                        <th className="px-6 py-4 text-left">
                                            Order Date
                                        </th>

                                        <th className="px-6 py-4 text-center">
                                            Action
                                        </th>

                                    </tr>

                                </thead>

                                <tbody>

                                    {orders.map((order, index) => (

                                        <tr
                                            key={order.id}
                                            className="border-b hover:bg-rose-50 transition duration-200"
                                        >

                                            <td className="px-6 py-4">
                                                {index + 1}
                                            </td>

                                            <td className="px-6 py-4 font-semibold text-gray-700">
                                                #{order.order_number}
                                            </td>

                                            <td className="px-6 py-4 text-gray-600">
                                                {new Date(
                                                    order.order_time
                                                ).toLocaleString()}
                                            </td>

                                            <td className="px-6 py-4 text-center">

                                                <Link
                                                    to={`/admin-view-order-detail/${order.order_number}`}
                                                    className="inline-flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transition"
                                                >

                                                    <FaEdit />

                                                    View Details

                                                </Link>

                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        </div>

                    </div>

                )}

            </div>

        </AdminLayout>
    )
}
export default OrderReport;

