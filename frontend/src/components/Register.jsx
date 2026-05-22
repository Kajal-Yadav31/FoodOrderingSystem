import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import foodImage from "../assets/login-user.jpg";
import { toast } from 'react-toastify';
import PublicLayout from './PublicLayout'

const Register = () => {

    const navigate = useNavigate();

    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const handleRegister = async (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }

        const response = await fetch('http://127.0.0.1:8000/api/register/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                first_name: firstName,
                last_name: lastName,
                email,
                password
            })
        });

        const data = await response.json();

        if (response.ok) {
            toast.success(data.message);

            setTimeout(() => {
                navigate('/login');
            }, 2000);

        } else {
            toast.error(data.message);
        }
    };


    return (
        <PublicLayout>
            <div>
                <div className="min-h-screen bg-red-50 flex items-center justify-center px-6 py-12">

                    <div className="bg-white rounded-3xl shadow-2xl overflow-hidden max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2">

                        {/* LEFT SIDE */}
                        <div className="hidden lg:block relative">

                            <img
                                src={foodImage}
                                alt="Food"
                                className="h-full w-full object-cover"
                            />

                            <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-10">

                                <h2 className="text-white text-4xl font-extrabold leading-tight">
                                    Welcome To <br />
                                    FoodOnline
                                </h2>

                                <p className="text-red-100 mt-4 text-lg leading-7">
                                    Create your account and enjoy delicious meals,
                                    quick ordering, and fast delivery at your doorstep.
                                </p>

                            </div>

                        </div>

                        {/* RIGHT SIDE */}
                        <div className="p-8 md:p-14">

                            <h1 className="text-4xl font-extrabold text-gray-800">
                                Create Account
                            </h1>

                            <p className="text-gray-500 mt-3 leading-7">
                                Join FoodOnline today and start ordering your favorite meals instantly.
                            </p>

                            {/* LOGIN LINK */}
                            <p className="mt-5 text-gray-600">
                                Already have an account?{" "}

                                <Link
                                    to="/login"
                                    className="text-red-500 font-semibold hover:underline"
                                >
                                    Login Here
                                </Link>

                            </p>

                            {/* FORM */}
                            <form onSubmit={handleRegister} className="mt-8 space-y-5">

                                {/* FIRST + LAST NAME */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                                    <div>

                                        <label className="block mb-2 text-sm font-semibold text-gray-700">
                                            First Name
                                        </label>

                                        <input
                                            type="text"
                                            value={firstName}
                                            onChange={(e) => setFirstName(e.target.value)}
                                            placeholder="Enter first name"
                                            required
                                            className="w-full px-5 py-3 border border-red-200 rounded-xl outline-none focus:ring-2 focus:ring-red-400"
                                        />

                                    </div>

                                    <div>

                                        <label className="block mb-2 text-sm font-semibold text-gray-700">
                                            Last Name
                                        </label>

                                        <input
                                            type="text"
                                            value={lastName}
                                            onChange={(e) => setLastName(e.target.value)}
                                            placeholder="Enter last name"
                                            required
                                            className="w-full px-5 py-3 border border-red-200 rounded-xl outline-none focus:ring-2 focus:ring-red-400"
                                        />

                                    </div>

                                </div>

                                {/* EMAIL */}
                                <div>

                                    <label className="block mb-2 text-sm font-semibold text-gray-700">
                                        Email Address
                                    </label>

                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Enter your email"
                                        required
                                        className="w-full px-5 py-3 border border-red-200 rounded-xl outline-none focus:ring-2 focus:ring-red-400"
                                    />

                                </div>

                                {/* PASSWORD */}
                                <div>

                                    <label className="block mb-2 text-sm font-semibold text-gray-700">
                                        Password
                                    </label>

                                    <input
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="Enter password"
                                        required
                                        className="w-full px-5 py-3 border border-red-200 rounded-xl outline-none focus:ring-2 focus:ring-red-400"
                                    />

                                </div>

                                {/* CONFIRM PASSWORD */}
                                <div>

                                    <label className="block mb-2 text-sm font-semibold text-gray-700">
                                        Confirm Password
                                    </label>

                                    <input
                                        type="password"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        placeholder="Confirm password"
                                        required
                                        className="w-full px-5 py-3 border border-red-200 rounded-xl outline-none focus:ring-2 focus:ring-red-400"
                                    />

                                </div>

                                {/* BUTTON */}
                                <button
                                    type="submit"
                                    className="w-full bg-red-500 hover:bg-red-600 text-white py-4 rounded-xl font-bold text-lg transition duration-300 shadow-lg"
                                >
                                    Create Account
                                </button>

                            </form>

                        </div>

                    </div>

                </div>

            </div>
        </PublicLayout>
    )
}

export default Register
