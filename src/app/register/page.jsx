"use client"
import Link from "next/link"
import { FaEnvelope, FaLock, FaSignInAlt } from "react-icons/fa";
import { useContext } from "react";
import { authContext } from "../lib/AuthProvider";
import { useRouter } from "next/navigation";
import Image from "next/image";

const page = () => {

    const value = useContext(authContext)
    const { handleRegister } = value;
    const router = useRouter();

    async function handleSubmit(e) {
        e.preventDefault();
        const form = e.target;
        const email = form.email.value;
        // const mobileNumber = form.mobileNumber.value;
        const password = form.password.value;
        const balance = 0.00;
        // console.log(name, gameId, mobileNumber, email, password)

        if (password.length < 6) {
            alert('Password should be at least 6 characters');
            return;
        }

        try {
            // Firebase Register
            const userCredential = await handleRegister(email, password);
            const user = userCredential.user;

            if (user) {
                alert('Register success');
                router.push('/');
                // // Now post the user data into database
                // const response = await fetch('/api/info', {
                //   method: 'POST',
                //   headers: {
                //     'Content-Type': 'application/json'
                //   },
                //   body: JSON.stringify({ email, mobileNumber, password, balance })
                // });

                // const data = await response.json();  // <- NEED to await here
                // console.log('Server Response:', data);

                // if (response.ok) {
                //   // maybe redirect or show success message
                // } else {
                //  alert('Failed to save user info:', data.message);
                // }
            }
        } catch (error) {
            alert('Error during register:', error.message);
        }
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
                    নতুন একাউন্ট তৈরি করুন
                </h2>
                <p className="text-gray-400 text-sm mb-6">
                    তথ্য প্রদান করে রেজিস্ট্রেশন করুন
                </p>

                <form onSubmit={handleSubmit} >
                    {/* Name Input */}
                    <div className="flex items-center bg-gray-800 rounded-lg px-3 py-2 mb-4">
                        <FaEnvelope className="text-gray-400 text-lg mr-2" />
                        <input
                            type="text"
                            name="name"
                            placeholder="সম্পূর্ণ নাম"
                            className="w-full bg-transparent outline-none text-white placeholder-gray-500"
                        />
                    </div>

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
                        <FaSignInAlt className="mr-2" /> একাউন্ট তৈরি করুন
                    </button>
                </form>

                {/* Register Link */}
                <p className="text-gray-400 text-sm mt-6">
                    ইতিমধ্যে একাউন্ট আছে?{" "}
                    <Link href="/login" className="text-blue-400 hover:underline">
                        লগইন করুন
                    </Link >
                </p>
            </div>
        </div>
    )
}

export default page
