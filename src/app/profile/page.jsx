"use client"

import { useContext } from "react";
import { authContext } from "../lib/AuthProvider";
import Navbar from "../shared/Navbar";
import Marquee from "react-fast-marquee";
import { FaCircleUser } from "react-icons/fa6";

const page = () => {

    const value = useContext(authContext)
    const { user } = value;

    return (
        <div className="p-4 max-w-[400px] mx-auto  min-h-screen bg-gray-200">
            <Navbar />
            <div className='mt-6 p-2 rounded-2xl text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 ...'>
                <Marquee className='text-sm py-1 '>
                    নোটিশ:- জিরো একাউন্ট যেকোন সময় ডিলেট করা হতে পারে। দ্রুত রিচার্জ করুন,,,আইডি কার্ড ও সাইন কপি সকাল ১০,টা থেকে রাত ৯ঃ৫০ মিনিট পর্যন্ত চালু থাকবে  .  .
                </Marquee>
            </div>
            <div className="mt-4 mb-4 rounded-lg text-center mx-auto bg-white p-2">
                <FaCircleUser className="text-5xl text-red-600 mx-auto" />
                <p>Balance: 0.00/-</p>
                <p>{user?.email}</p>
            </div>
            {/* Heading */}
            <h2 className="text-xl text-center font-semibold mt-10">
                সর্বনিম্ন 500 টাকা ডিপোজিট করুন।
            </h2>
            <p className=" p-2 text-center text-[13px]">Bkash: বিকাশে আপনার টাকা জমা হওয়ার জন্য দয়া করে সেন্ড মানি ব্যবহার করুন। পেমেন্ট সিস্টেম বা ক্যাশ আউট ব্যবহার করবেন না। ধন্যবাদ।</p>
            <p className="mt-1 text-[13px] text-center">Wallet No *</p>
            <p className="font-bold text-2xl text-center ">01778229692</p>
            <form >
                {/* Email Input */}
                <div className=" bg-white rounded-lg px-3 py-2 mb-2">
                    <p className="text-left">Trx-ID লিখুন।</p>
                    <input
                        type="text"
                        name="email"
                        placeholder="Trx-ID"
                        className="w-full bg-white outline-none py-1 px-2 text-black border-2 rounded-b-md placeholder-gray-500"
                    />
                </div>
                {/* Login Button */}
                <button type="submit" className="w-full flex items-center justify-center bg-linear-65 from-purple-500 to-pink-500 text-white font-semibold py-2 rounded-lg transition duration-200">
                    ডিপোজিট করুন
                </button>
            </form>
            <p className="text-sm  text-red-500 my-3 text-center">❗ ❗ ❗ NOTE: অনুগ্রহ করে আপনার ডিপোজিট করার পরে অবশ্যই আপনার Trx-ID আইডি সাবমিট করবেন। তাহলে খুব দ্রুত আপনার একাউন্টের মধ্যে টাকা যোগ হয়ে যাবে। ⚠️⚠️⚠️</p>
        </div>
    )
}

export default page
