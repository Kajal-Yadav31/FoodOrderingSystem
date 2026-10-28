import React, { useState, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import PublicLayout from '../components/PublicLayout'
import foodImage from "../assets/register-user.jpg";
import { AuthContext } from '../utils/AuthProvider'
import axiosInstance from '../utils/axiosInstance';
import { toast } from 'react-toastify';

const Login = () => {


    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const navigate = useNavigate()
    const [error, setError] = useState('')
    const { setIsLoggedIn, setIsAdmin } = useContext(AuthContext)



    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const response = await axiosInstance.post("/token/", {
                email,
                password,
            });

            localStorage.removeItem("conversation_id");


            localStorage.setItem("accessToken", response.data.access);
            localStorage.setItem("refreshToken", response.data.refresh);

            const userResponse = await axiosInstance.get("/me/");
            const user = userResponse.data;

            console.log("USER FROM API:", user);
            console.log("USER ID FROM API:", user.id);


            localStorage.setItem("userId", String(user.id));
            localStorage.setItem(
                "userName",
                user.full_name || user.username || user.email || "User"
            );

            console.log("SAVED USER ID:", localStorage.getItem("userId"));
            console.log("SAVED USER NAME:", localStorage.getItem("userName"));

            setIsLoggedIn(true);
            setIsAdmin(user.is_staff);

            toast.success("Login successfully! 🎉");
            navigate("/");
        } catch (error) {
            console.error(
                "Login error:",
                error.response?.data || error.message
            );

            setError("Invalid email or password.");
        }
    };


    return (
        <PublicLayout>

            <div className="min-h-screen bg-red-50 flex items-center justify-center px-6 py-12">

                <div className="bg-white rounded-3xl shadow-2xl overflow-hidden max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2">

                    {/* LEFT SIDE - LOGIN FORM */}
                    <div className="p-8 md:p-14 flex flex-col justify-center">

                        <h1 className="text-4xl font-extrabold text-gray-800">
                            Welcome Back 👋
                        </h1>

                        <p className="text-gray-500 mt-3 leading-7">
                            Login to continue ordering delicious meals and track your orders easily.
                        </p>

                        {/* REGISTER LINK */}
                        <p className="mt-5 text-gray-600">
                            Don’t have an account?{" "}

                            <Link
                                to="/register"
                                className="text-red-500 font-semibold hover:underline"
                            >
                                Register Here
                            </Link>

                        </p>

                        {/* FORM */}
                        <form onSubmit={handleLogin} className="mt-8 space-y-5">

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
                                    placeholder="Enter your password"
                                    required
                                    className="w-full px-5 py-3 border border-red-200 rounded-xl outline-none focus:ring-2 focus:ring-red-400"
                                />

                            </div>
                            {error && <div className='bg-red-200 border-red-600 p-3'>{error}</div>}

                            {/* FORGOT PASSWORD */}
                            <div className="flex justify-end">

                                <button
                                    type="button"
                                    className="text-red-500 hover:underline text-sm font-medium"
                                >
                                    Forgot Password?
                                </button>

                            </div>

                            {/* LOGIN BUTTON */}
                            <button
                                type="submit"
                                className="w-full bg-red-500 hover:bg-red-600 text-white py-4 rounded-xl font-bold text-lg transition duration-300 shadow-lg"
                            >
                                Login
                            </button>

                        </form>

                    </div>

                    {/* RIGHT SIDE - IMAGE */}
                    <div className="hidden lg:block relative">

                        <img
                            src={foodImage}
                            alt="Food"
                            className="h-full w-full object-cover"
                        />

                        {/* Overlay */}
                        <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-10">

                            <h2 className="text-white text-4xl font-extrabold leading-tight">
                                Fresh Food <br />
                                Delivered Fast
                            </h2>

                            <p className="text-red-100 mt-4 text-lg leading-7">
                                Discover amazing meals from top restaurants near you
                                with fast and reliable delivery.
                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </PublicLayout>
    )
}

export default Login