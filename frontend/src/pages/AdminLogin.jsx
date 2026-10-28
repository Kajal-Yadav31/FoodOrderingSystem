import React, { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom';
import foodImage from "../assets/cake.jpg";
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'
import PublicLayout from '../components/PublicLayout';
import { AuthContext } from "../utils/AuthProvider";

const AdminLogin = () => {
    const navigate = useNavigate();
    const { loginAdmin } = useContext(AuthContext);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch('http://127.0.0.1:8000/api/admin-login/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, password })
            });
            const contentType = response.headers.get("content-type");
            if (!contentType?.includes("application/json")) {
                const errorText = await response.text();
                console.error("Expected JSON but received:", errorText);
                toast.error("API URL not found or Django returned an HTML error. Check urls.py.");
                return;
            }
            const data = await response.json();
            if (!response.ok) {
                toast.error(data.message || "Invalid credentials.");
                return;
            }
            loginAdmin(data.email);
            toast.success(data.message || "Login successful!");
            setTimeout(() => {
                navigate("/admin-dashboard", { replace: true });
            }, 1000);
        } catch (error) {
            console.error("Admin login error:", error);
            toast.error("Unable to connect to the server.");
        }

    }

    return (
        <PublicLayout>
            <div className="flex items-center justify-center min-h-screen bg-rose-50">
                {/* <!-- Card Container --> */}
                <div className="relative flex flex-col m-6 space-y-10 bg-white shadow-2xl rounded-2xl md:flex-row md:space-y-0 md:m-0">
                    {/* <!-- Left Side --> */}
                    <div className="p-6 md:p-20">
                        {/* <!-- Top Content --> */}
                        <h2 className="mb-5 text-4xl font-bold text-rose-600">Admin LogIn</h2>
                        <p className="max-w-sm mb-8 font-sans font-bold text-rose-300">
                            Welcome back! Login to explore delicious meals, place your favorite orders.
                        </p>

                        <p className="mb-8 text-sm font-medium text-gray-600">
                            Don’t have an account?{" "}
                            <a
                                href="#"
                                className="text-rose-600 font-semibold hover:underline"
                            >
                                Register here
                            </a>
                        </p>
                        <form onSubmit={handleLogin}>
                            <label className="block text-sm font-medium text-stone-700 mb-2">
                                Email Address
                            </label>

                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                required
                                className="w-full p-2 border border-rose-300 rounded-md placeholder:font-sans placeholder:font-medium focus:outline-none focus:ring-2 focus:ring-rose-300 focus:border-rose-300"
                            />

                            <label className='block text-sm font-medium text-stone-700 mt-4 mb-2'>Password</label>
                            <input
                                type="password"
                                className="w-full p-2 border border-rose-300 rounded-md placeholder:font-sans placeholder:font-medium focus:outline-none focus:ring-2 focus:ring-rose-300 focus:border-rose-300" value={password} onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your Password" required
                            />

                            {/* <!-- Middle Content --> */}
                            <div className="flex justify-end">
                                <div className="font-medium text-rose-700 cursor-pointer pt-3">
                                    Forgot password?
                                </div>
                            </div>
                            <div
                                className="flex flex-col  mt-6 space-y-6 md:flex-row md:space-y-0"
                            >


                                <button type="submit"
                                    className="w-full md:w-auto flex justify-center items-center p-4 space-x-4 font-sans font-bold text-white rounded-md shadow-lg px-9 bg-rose-700 shadow-rose-100 hover:bg-opacity-90 text-xl hover:shadow-lg border transition hover:-translate-y-0.5 duration-150"
                                >
                                    <span>Login</span>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="w-7"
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

                    {/* <!-- Right Side --> */}
                    <img src={foodImage} alt="" className="w-[430px] hidden md:block " />


                </div>

            </div>
        </PublicLayout>
    )
}

export default AdminLogin


