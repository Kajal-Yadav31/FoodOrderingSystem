import React, { useEffect, useState } from 'react'
import AdminLayout from '../components/AdminLayout'
import { FaEdit, FaTrash, FaListAlt, FaSearch, FaFileCsv } from "react-icons/fa";
import { CSVLink } from 'react-csv'
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const ManageUsers = () => {
    const adminUser = localStorage.getItem('adminUser');
    const navigate = useNavigate();

    const [users, setUsers] = useState([])
    const [allUsers, setAllUsers] = useState([])

    useEffect(() => {

        if (!adminUser) {
            navigate('/admin-login');
            return;
        }
        fetch('http://127.0.0.1:8000/api/users/').then(res => res.json()).then(data => {
            setUsers(data)
            setAllUsers(data)
        })
    }, [adminUser, navigate]);

    const handleSearch = (s) => {
        const keyword = s.toLowerCase()
        if (!keyword) {
            setUsers(allUsers);
        }
        else {
            const filtered = allUsers.filter((u) =>
                u.first_name?.toLowerCase().includes(keyword) ||
                u.last_name?.toLowerCase().includes(keyword) ||
                u.email?.toLowerCase().includes(keyword)
            );
            setUsers(filtered);
        }
    }

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this User?")) {
            fetch(`http://127.0.0.1:8000/api/delete-user/${id}/`, {
                method: 'DELETE',
            })
                .then(res => res.json()).then(data => {
                    toast.success(data.message);
                    setUsers(prev => prev.filter(user => user.id !== id));

                    setAllUsers(prev => prev.filter(user => user.id !== id));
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
                        User List
                    </h3>
                </div>

                {/* Top Section */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">

                    {/* Search Bar */}
                    <div className="flex items-center bg-white border border-rose-200 rounded-xl px-4 py-3 shadow-sm w-full md:w-[350px]">
                        <FaSearch className="text-rose-400 mr-3" />
                        <input
                            type="text"
                            placeholder="Search by name or email..."
                            className="w-full outline-none text-gray-700 placeholder:text-gray-400" onChange={(e) => handleSearch(e.target.value)}
                        />
                    </div>

                    <div className="flex items-center gap-4">
                        {/* Total Categories */}
                        <h4 className="text-rose-500 font-bold text-lg">
                            Total Users :
                            <span className="ml-2 bg-rose-100 text-rose-700 px-3 py-1 rounded-lg">
                                {users.length}
                            </span>
                        </h4>

                        {/* Export CSV Button */}
                        <CSVLink
                            data={users}
                            filename="users_list.csv"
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
                                <th className="py-4 px-6 font-semibold">First Name</th>
                                <th className="py-4 px-6 font-semibold">Last name</th>
                                <th className="py-4 px-6 font-semibold text-center">Emails</th>
                                <th className="py-4 px-6 font-semibold text-center">Action</th>
                            </tr>
                        </thead>

                        {/* Table Body */}
                        <tbody>
                            {users.map((u, index) => (
                                <tr
                                    key={u.id}
                                    className="border-b hover:bg-rose-50 transition"
                                >
                                    <td className="py-4 px-6">
                                        {index + 1}
                                    </td>

                                    <td className="py-4 px-6 font-medium">
                                        {u.first_name}
                                    </td>

                                    <td className="py-4 px-6">
                                        {u.last_name}
                                    </td>

                                    <td className="py-4 px-6 text-center">
                                        {u.email}
                                    </td>

                                    <td className="py-4 px-6">
                                        <div className="flex justify-center gap-3">


                                            <button
                                                onClick={() => handleDelete(u.id)}
                                                className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium transition"
                                            >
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

export default ManageUsers
