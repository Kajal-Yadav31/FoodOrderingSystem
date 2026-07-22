import React, { useEffect, useState } from 'react'
import PublicLayout from '../components/PublicLayout'
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

import {
    KeyRound,
    Lock,
    ShieldCheck,
    Save,
} from "lucide-react";

const ChangePassword = () => {

    const userId = localStorage.getItem("userId");

    const [formData, setFormData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
    });

    const navigate = useNavigate();

    useEffect(() => {
        if (!userId) {
            navigate('/login');
            return;
        }
    }, [userId, navigate]);

    // HANDLE INPUT CHANGE
    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    // UPDATE PROFILE
    const handleSubmit = async (e) => {

        e.preventDefault();

        try {
            if (formData.newPassword !== formData.confirmPassword) {
                toast.error('New password and confirm password does not match')
                return;
            }

            const response = await fetch(`http://127.0.0.1:8000/api/change_password/${userId}/`, {

                method: 'POST',

                headers: {
                    'Content-Type': 'application/json'
                },

                body: JSON.stringify({
                    current_password: formData.currentPassword, new_password: formData.newPassword
                })

            });

            const result = await response.json();

            if (response.ok) {

                toast.success(result.message || 'Password Change successfully');

                setFormData({
                    currentPassword: '',
                    newPassword: '',
                    confirmPassword: '',
                });

            } else {

                toast.error(result.message || 'Something went wrong');

            }

        } catch (error) {

            console.log(error);
            toast.error('Server Error');

        }

    };

    return (

        <PublicLayout>

            <section className="min-h-screen bg-gray-100 py-14">

                <div className="max-w-3xl mx-auto px-6">

                    {/* PAGE HEADER */}
                    <div className="mb-10">

                        <h1 className="text-5xl font-extrabold text-gray-800">
                            Change Password
                        </h1>

                        <p className="text-gray-500 mt-3 text-lg">
                            Secure your account by updating your password
                        </p>

                    </div>

                    {/* CARD */}
                    <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">

                        {/* TOP SECTION */}
                        <div className="bg-red-500 px-10 py-12 text-white">

                            <div className="flex flex-col items-center text-center">

                                {/* ICON */}
                                <div className="w-32 h-32 rounded-full bg-white/20 flex items-center justify-center">

                                    <ShieldCheck size={60} />

                                </div>

                                <h2 className="text-4xl font-extrabold mt-6">
                                    Password Security
                                </h2>

                                <p className="mt-3 text-red-100 text-lg">
                                    Keep your account safe with a strong password
                                </p>

                            </div>

                        </div>

                        {/* FORM */}
                        <div className="p-10">

                            <form
                                onSubmit={handleSubmit}
                                className="space-y-8"
                            >

                                {/* CURRENT PASSWORD */}
                                <div>

                                    <label className="text-gray-700 font-bold mb-3 block">
                                        Current Password
                                    </label>

                                    <div className="relative">

                                        <Lock
                                            className="absolute left-4 top-4 text-gray-400"
                                            size={22}
                                        />

                                        <input
                                            type="password"
                                            name="currentPassword"
                                            value={formData.currentPassword}
                                            onChange={handleChange}
                                            placeholder="Enter current password"
                                            className="w-full border border-gray-300 rounded-2xl pl-14 pr-5 py-4 text-lg focus:outline-none focus:ring-2 focus:ring-red-400"
                                            required
                                        />

                                    </div>

                                </div>

                                {/* NEW PASSWORD */}
                                <div>

                                    <label className="text-gray-700 font-bold mb-3 block">
                                        New Password
                                    </label>

                                    <div className="relative">

                                        <KeyRound
                                            className="absolute left-4 top-4 text-gray-400"
                                            size={22}
                                        />

                                        <input
                                            type="password"
                                            name="newPassword"
                                            value={formData.newPassword}
                                            onChange={handleChange}
                                            placeholder="Enter new password"
                                            className="w-full border border-gray-300 rounded-2xl pl-14 pr-5 py-4 text-lg focus:outline-none focus:ring-2 focus:ring-red-400"
                                            required
                                        />

                                    </div>

                                </div>

                                {/* CONFIRM PASSWORD */}
                                <div>

                                    <label className="text-gray-700 font-bold mb-3 block">
                                        Confirm Password
                                    </label>

                                    <div className="relative">

                                        <ShieldCheck
                                            className="absolute left-4 top-4 text-gray-400"
                                            size={22}
                                        />

                                        <input
                                            type="password"
                                            name="confirmPassword"
                                            value={formData.confirmPassword}
                                            onChange={handleChange}
                                            placeholder="Confirm new password"
                                            className="w-full border border-gray-300 rounded-2xl pl-14 pr-5 py-4 text-lg focus:outline-none focus:ring-2 focus:ring-red-400"
                                            required
                                        />

                                    </div>

                                </div>

                                {/* BUTTON */}
                                <button
                                    type="submit"

                                    className="w-full bg-red-500 hover:bg-red-600 text-white py-5 rounded-2xl font-bold text-xl transition duration-300 flex items-center justify-center gap-3 shadow-lg disabled:opacity-70"
                                >

                                    <Save size={24} />

                                    Change Password

                                </button>

                            </form>

                        </div>

                    </div>

                </div>

            </section>

        </PublicLayout>
    )
}

export default ChangePassword;