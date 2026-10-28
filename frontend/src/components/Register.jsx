import React, { useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'
import foodImage from "../assets/login-user.jpg";
import { toast } from 'react-toastify';
import PublicLayout from './PublicLayout'
import axiosInstance from '../utils/axiosInstance';

const Register = () => {
    const [username, setUsername] = useState('')
    const [firstname, setFirstname] = useState('')
    const [lastname, setLastname] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [password2, setPassword2] = useState('')
    const [errors, setErrors] = useState({})
    const navigate = useNavigate();

    const handleRegistration = async (e) => {
        e.preventDefault();


        const userData = {
            username,
            first_name: firstname,
            last_name: lastname,
            email,
            password,
            password2,
        };

        try {
            const response = await axiosInstance.post('register/', userData);
            setErrors({})

            toast.success("Account created successfully! 🎉")

            setTimeout(() => {
                navigate('/login')
            }, 1500)
        } catch (error) {
            console.error("Registration error:", error.response?.data);

            if (error.response) {
                setErrors(error.response.data);
            } else {
                setErrors({
                    general: 'Unable to connect to the server.'
                });
            }
        }
    }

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
                            <form onSubmit={handleRegistration} className="mt-8 space-y-5">

                                <div>

                                    <label className="block mb-2 text-sm font-semibold text-gray-700">
                                        UserName
                                    </label>

                                    <input
                                        type="text"
                                        value={username} onChange={(e) => setUsername(e.target.value)}
                                        placeholder="Enter Username"
                                        required
                                        className="w-full px-5 py-3 border border-red-200 rounded-xl outline-none focus:ring-2 focus:ring-red-400"
                                    />
                                    <small>{errors.username && <div className='text-red-500 font-semibold'>{errors.username}</div>}</small>
                                </div>

                                {/* FIRST + LAST NAME */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                                    <div>

                                        <label className="block mb-2 text-sm font-semibold text-gray-700">
                                            First Name
                                        </label>

                                        <input
                                            type="text"
                                            placeholder='Enter First' value={firstname} onChange={(e) => setFirstname(e.target.value)}
                                            required
                                            className="w-full px-5 py-3 border border-red-200 rounded-xl outline-none focus:ring-2 focus:ring-red-400"
                                        />
                                        <small>{errors.firstname && <div className='text-red-500 font-semibold'>{errors.firstname}</div>}</small>
                                    </div>

                                    <div>

                                        <label className="block mb-2 text-sm font-semibold text-gray-700">
                                            Last Name
                                        </label>

                                        <input
                                            type="text"
                                            placeholder='Enter Lastname' value={lastname} onChange={(e) => setLastname(e.target.value)}
                                            required
                                            className="w-full px-5 py-3 border border-red-200 rounded-xl outline-none focus:ring-2 focus:ring-red-400"
                                        />
                                        <small>{errors.lastname && <div className='text-red-500 font-semibold'>{errors.lastname}</div>}</small>
                                    </div>

                                </div>

                                {/* EMAIL */}
                                <div>

                                    <label className="block mb-2 text-sm font-semibold text-gray-700">
                                        Email Address
                                    </label>

                                    <input
                                        type="email"
                                        value={email} onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Enter your Email"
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
                                    <small>{errors.password && <div className='text-red-500 font-semibold'>{errors.password}</div>}</small>

                                </div>

                                {/* CONFIRM PASSWORD */}
                                <div>

                                    <label className="block mb-2 text-sm font-semibold text-gray-700">
                                        Confirm Password
                                    </label>

                                    <input
                                        type="password"
                                        value={password2}
                                        onChange={(e) => setPassword2(e.target.value)}
                                        placeholder="Confirm password"
                                        required
                                        className="w-full px-5 py-3 border border-red-200 rounded-xl outline-none focus:ring-2 focus:ring-red-400"
                                    />
                                    <small>{errors.password2 && <div className='text-red-500 font-semibold'>{errors.password2}</div>}</small>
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
