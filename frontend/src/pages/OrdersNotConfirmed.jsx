import React, { useEffect, useState } from 'react'
import AdminLayout from '../components/AdminLayout'
import { FaEdit, FaTrash, FaListAlt, FaSearch } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';

const OrdersNotConfirmed = () => {
    const [orders, setOrders] = useState([])
    const adminUser = localStorage.getItem('adminUser');
    const navigate = useNavigate();


    useEffect(() => {
        if (!adminUser) {
            navigation('/admin-login');
            return
        }
        fetch('http://127.0.0.1:8000/api/orders-not-confirmed/').then(res => res.json()).then(data => {
            setOrders(data)
        })
    }, []);

    return (
        <AdminLayout>
            <div className="p-6">
                {/* Heading */}
                <div className="flex items-center justify-center gap-3 mb-6">
                    <FaListAlt className="text-rose-700 text-3xl" />
                    <h3 className="text-rose-700 font-bold text-3xl">
                        Detail of Order not Confirmed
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
                            Total Not Confirmed Orders :
                            <span className="ml-2 bg-rose-100 text-rose-700 px-3 py-1 rounded-lg">
                                {orders.length}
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
                                <th className="py-4 px-6 font-semibold">Order Numbere</th>
                                <th className="py-4 px-6 font-semibold">Order Date</th>
                                <th className="py-4 px-6 font-semibold text-center">Action</th>
                            </tr>
                        </thead>

                        {/* Table Body */}
                        <tbody>
                            {orders.map((order, index) => (
                                <tr key={order.id} className="border-b hover:bg-rose-50 transition">
                                    <td className="py-4 px-6">{index + 1}</td>
                                    <td className="py-4 px-6 font-medium">{order.order_number}</td>
                                    <td className="py-4 px-6">{new Date(order.order_time).toLocaleString()}</td>
                                    <td className="py-4 px-6">
                                        <div className="flex justify-center gap-3">

                                            {/* Edit Button */}
                                            <a href={`/admin-view-order-detail/${order.order_number}`} className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transition">
                                                <FaEdit />
                                                View Details
                                            </a>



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
export default OrdersNotConfirmed;




