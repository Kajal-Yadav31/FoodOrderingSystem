import React, { useEffect, useState } from 'react'
import PublicLayout from '../components/PublicLayout'
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

import {
    User,
    Mail,
    Phone,
    CalendarDays,
    Save,
} from "lucide-react";

const ProfilePage = () => {

    const userId = localStorage.getItem("userId");

    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        email: '',
        mobile: '',
        reg_date: '',
    });

    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    useEffect(() => {

        if (!userId) {
            navigate('/login');
            return;
        }

        fetch(`http://127.0.0.1:8000/api/user/${userId}/`)
            .then(res => res.json())
            .then(data => {

                setFormData(data);
                setLoading(false);

            })
            .catch(error => {
                console.log(error);
                setLoading(false);
            });

    }, [userId, navigate]);

    // HANDLE INPUT CHANGE
    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    // UPDATE PROFILE
    const handleUpdateProfile = async (e) => {

        e.preventDefault();

        try {

            const response = await fetch(`http://127.0.0.1:8000/api/user_update/${userId}/`, {

                method: 'PUT',

                headers: {
                    'Content-Type': 'application/json'
                },

                body: JSON.stringify({
                    first_name: formData.first_name,
                    last_name: formData.last_name,
                })

            });

            const result = await response.json();

            if (response.ok) {

                toast.success(result.message || 'Profile updated successfully');

            } else {

                toast.error(result.message || 'Something went wrong');

            }

        } catch (error) {

            console.log(error);
            toast.error('Server Error');

        }

    };

    // FORMAT DATE
    const formatDate = (dateString) => {

        return new Date(dateString).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        });

    };

    return (

        <PublicLayout>

            <section className="min-h-screen bg-gray-100 py-14">

                <div className="max-w-4xl mx-auto px-6">

                    {/* PAGE HEADER */}
                    <div className="mb-10">

                        <h1 className="text-5xl font-extrabold text-gray-800">
                            My Profile
                        </h1>

                        <p className="text-gray-500 mt-3 text-lg">
                            Manage and update your profile details
                        </p>

                    </div>

                    {/* LOADING */}
                    {loading ? (

                        <div className="bg-white rounded-3xl shadow-xl py-24 text-center">

                            <h2 className="text-3xl font-bold text-gray-700">
                                Loading...
                            </h2>

                        </div>

                    ) : (

                        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">

                            {/* TOP SECTION */}
                            <div className="bg-red-500 px-10 py-12 text-white">

                                <div className="flex flex-col md:flex-row items-center gap-8">

                                    {/* PROFILE ICON */}
                                    <div className="w-32 h-32 rounded-full bg-white/20 flex items-center justify-center">

                                        <User size={60} />

                                    </div>

                                    {/* USER INFO */}
                                    <div>

                                        <h2 className="text-4xl font-extrabold">

                                            {formData.first_name} {formData.last_name}

                                        </h2>

                                        <p className="mt-3 text-red-100 text-lg">
                                            Welcome back to Food Ordering System
                                        </p>

                                    </div>

                                </div>

                            </div>

                            {/* FORM */}
                            <div className="p-10">

                                <form
                                    onSubmit={handleUpdateProfile}
                                    className="space-y-8"
                                >

                                    {/* FIRST + LAST NAME */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                                        {/* FIRST NAME */}
                                        <div>

                                            <label className="text-gray-700 font-bold mb-3 block">
                                                First Name
                                            </label>

                                            <div className="relative">

                                                <User
                                                    className="absolute left-4 top-4 text-gray-400"
                                                    size={22}
                                                />

                                                <input
                                                    type="text"
                                                    name="first_name"
                                                    value={formData.first_name}
                                                    onChange={handleChange}
                                                    placeholder="Enter first name"
                                                    className="w-full border border-gray-300 rounded-2xl pl-14 pr-5 py-4 text-lg focus:outline-none focus:ring-2 focus:ring-red-400"
                                                />

                                            </div>

                                        </div>

                                        {/* LAST NAME */}
                                        <div>

                                            <label className="text-gray-700 font-bold mb-3 block">
                                                Last Name
                                            </label>

                                            <div className="relative">

                                                <User
                                                    className="absolute left-4 top-4 text-gray-400"
                                                    size={22}
                                                />

                                                <input
                                                    type="text"
                                                    name="last_name"
                                                    value={formData.last_name}
                                                    onChange={handleChange}
                                                    placeholder="Enter last name"
                                                    className="w-full border border-gray-300 rounded-2xl pl-14 pr-5 py-4 text-lg focus:outline-none focus:ring-2 focus:ring-red-400"
                                                />

                                            </div>

                                        </div>

                                    </div>

                                    {/* EMAIL */}
                                    <div>

                                        <label className="text-gray-700 font-bold mb-3 block">
                                            Email Address
                                        </label>

                                        <div className="relative">

                                            <Mail
                                                className="absolute left-4 top-4 text-gray-400"
                                                size={22}
                                            />

                                            <input
                                                type="email"
                                                value={formData.email}
                                                disabled
                                                className="w-full bg-gray-100 border border-gray-200 rounded-2xl pl-14 pr-5 py-4 text-lg text-gray-500 cursor-not-allowed"
                                            />

                                        </div>

                                    </div>

                                    {/* MOBILE + REGISTER DATE */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                                        {/* REGISTER DATE */}
                                        <div>

                                            <label className="text-gray-700 font-bold mb-3 block">
                                                Joined On
                                            </label>

                                            <div className="relative">

                                                <CalendarDays
                                                    className="absolute left-4 top-4 text-gray-400"
                                                    size={22}
                                                />

                                                <input
                                                    type="text"
                                                    value={formatDate(formData.reg_date)}
                                                    disabled
                                                    className="w-full bg-gray-100 border border-gray-200 rounded-2xl pl-14 pr-5 py-4 text-lg text-gray-500 cursor-not-allowed"
                                                />

                                            </div>

                                        </div>

                                    </div>

                                    {/* UPDATE BUTTON */}
                                    <button
                                        type="submit"
                                        className="w-full bg-red-500 hover:bg-red-600 text-white py-5 rounded-2xl font-bold text-xl transition duration-300 flex items-center justify-center gap-3 shadow-lg"
                                    >

                                        <Save size={24} />

                                        Update Profile

                                    </button>

                                </form>

                            </div>

                        </div>

                    )}

                </div>

            </section>

        </PublicLayout>
    )
}

export default ProfilePage;