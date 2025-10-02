"use client"
import Image from "next/image";
import { FaEnvelope, FaLock, FaSignInAlt } from "react-icons/fa";
import Marquee from "react-fast-marquee";
import Navbar from "../shared/Navbar";

const page = () => {

    const click = () => {
        alert("আপনার পর্যাপ্ত পরিমাণ ব্যালেন্স নাই প্লিজ রিচার্জ করুন")
    }

    return (
        <div className="p-4 max-w-[400px] mx-auto  min-h-screen bg-gray-200">
            <Navbar />
            <div className='mt-6 p-2 rounded-2xl text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 ...'>
                <Marquee className='text-sm py-1 '>
                    নোটিশ:- জিরো একাউন্ট যেকোন সময় ডিলেট করা হতে পারে। দ্রুত রিচার্জ করুন,,,আইডি কার্ড ও সাইন কপি সকাল ১০,টা থেকে রাত ৯ঃ৫০ মিনিট পর্যন্ত চালু থাকবে  .  .
                </Marquee>
            </div>
            <div className="bg-white text-black mt-4 border-amber-50 p-3 rounded-2xl shadow-2xl w-full max-w-md text-center">
                {/* Logo */}
                <div className="flex justify-center mb-2">
                    <div className="flex items-center space-x-2">
                        <Image className="rounded-xl " src="/logo.jpg" width={100} height={100} alt="Logo" />
                    </div>
                </div>

                {/* Heading */}
                <h2 className="text-2xl font-semibold mb-1">
                    Server Copy
                </h2>
                <p className="text-gray-400 text-sm mb-6">
                    ফটো সহ সার্ভার কপি সকাল ৯ টা থেকে বিকেল ৫ টা পর্যন্ত অন থাকবে
                </p>

                <form >
                   {/* Email Input */}
                    <div className=" bg-white rounded-lg px-3 py-2 mb-2">
                       <p className="text-left">NID No.</p>
                        <input
                            type="text"
                            name="email"
                            placeholder="0123456789"
                            className="w-full bg-white outline-none py-1 px-2 text-black border-2 rounded-b-md placeholder-gray-500"
                        />
                    </div>

                    {/* Email Input */}
                    <div className=" bg-white rounded-lg px-3 py-2 mb-2">
                       <p className="text-left">DOB</p>
                        <input
                            type="text"
                            name="YYYY-MM-DD"
                            placeholder="YYYY-MM-DD"
                            className="w-full bg-white outline-none py-1 px-2 text-black border-2 rounded-b-md placeholder-gray-500"
                        />
                    </div>

                     {/* Email Input */}
                    <div className=" bg-white rounded-lg px-3 py-2 mb-2">
                       <p className="text-left">Server</p>
                        <input
                            type="text"
                            name="Server"
                            placeholder="server"
                            className="w-full bg-white outline-none py-1 px-2 text-black border-2 rounded-b-md placeholder-gray-500"
                        />
                    </div>

                    <div className="py-2 px-4 bg-blue-200 rounded-lg mt-2 mb-3">
                        <p>আপনার একাউন্ট থেকে 20 টাকা কাটা হবে।</p>
                    </div>

                    {/* Login Button */}
                    <button onClick={click} type="submit" className="w-full flex items-center justify-center bg-linear-65 from-purple-500 to-pink-500 text-white font-semibold py-2 rounded-lg transition duration-200">
                        ডাউনলোড করুন
                    </button>
                </form>
            </div>
        </div>
    )
}

export default page
