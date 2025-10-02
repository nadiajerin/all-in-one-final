"use client"
import Link from "next/link"
import { useContext } from "react";
import { authContext } from "../lib/AuthProvider";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { FaEnvelope, FaLock, FaSignInAlt } from "react-icons/fa";


const page = () => {

    const value = useContext(authContext)
    const { handleLogin } = value;
    const router = useRouter();

    const handleSubmit = e => {
        e.preventDefault();
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;
        const userValue = [email, password];

        if (password.length < 6) {
            alert('password should be 6 character')
        }

        // Firebase Login 
        handleLogin(email, password)
            .then((userCredential) => {
                const user = userCredential.user;
                if (user) {
                    alert('login success')
                    router.push('/');
                }
                // alert(user)
            })
            .catch(error => {
                const errorCode = error.code;
                const errorMessage = error.message;
                alert(errorMessage)
            })
    }


    return (
        <div className="p-4 max-w-[400px] mx-auto flex items-center justify-center min-h-screen bg-gradient-to-b from-gray-900 to-gray-800">
            <div className="bg-gray-900 border-2 border-amber-50 p-3 rounded-2xl shadow-2xl w-full max-w-md text-center">
                {/* Logo */}
                <div className="flex justify-center mb-2">
                    <div className="flex items-center space-x-2">
                        <Image className="rounded-xl " src="/logo.jpg" width={100} height={100} alt="Logo" />
                    </div>
                </div>

                {/* Heading */}
                <h2 className="text-white text-xl font-semibold mb-1">
                    একাউন্টে লগইন করুন
                </h2>
                <p className="text-gray-400 text-sm mb-6">
                    আপনার ইমেইল এবং পাসওয়ার্ড দিয়ে লগইন করুন
                </p>

                <form onSubmit={handleSubmit} >
                    {/* Email Input */}
                    <div className="flex items-center bg-gray-800 rounded-lg px-3 py-2 mb-4">
                        <FaEnvelope className="text-gray-400 text-lg mr-2" />
                        <input
                            type="email"
                            name="email"
                            placeholder="ইমেইল ঠিকানা"
                            className="w-full bg-transparent outline-none text-white placeholder-gray-500"
                        />
                    </div>

                    {/* Password Input */}
                    <div className="flex items-center bg-gray-800 rounded-lg px-3 py-2 mb-6">
                        <FaLock className="text-gray-400 text-lg mr-2" />
                        <input
                            type="password"
                            name="password"
                            placeholder="পাসওয়ার্ড"
                            className="w-full bg-transparent outline-none text-white placeholder-gray-500"
                        />
                    </div>

                    {/* Login Button */}
                    <button type="submit" className="w-full flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition duration-200">
                        <FaSignInAlt className="mr-2" /> লগইন করুন
                    </button>
                </form>

                {/* Register Link */}
                <p className="text-gray-400 text-sm mt-6">
                    একাউন্ট নেই?{" "}
                    <Link href="/register" className="text-blue-400 hover:underline">
                        একাউন্ট তৈরি করুন
                    </Link >
                </p>
            </div>
        </div>
    )
}

export default page
