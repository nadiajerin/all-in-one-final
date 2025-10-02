import { FaRobot } from "react-icons/fa6";
import { FaImage } from "react-icons/fa";
import { RiServerFill } from "react-icons/ri";
import { FaBaby } from "react-icons/fa";
import { FaRegIdCard } from "react-icons/fa";
import { FaConciergeBell } from "react-icons/fa";
import { FaSignature } from "react-icons/fa6";
import { CiSettings } from "react-icons/ci";
import { FaSimCard } from "react-icons/fa";
import { FaWallet } from "react-icons/fa";
import { FaPassport } from "react-icons/fa6";
import { IoCall } from "react-icons/io5";
import { FaUserPlus } from "react-icons/fa";
import { FaRegUserCircle } from "react-icons/fa";
import { TiContacts } from "react-icons/ti";


import Link from "next/link";

const Category = () => {
    return (
        <div className='mt-4 bg-white p-2 rounded-md'>

            <div className=" my-1 flex items-center justify-center gap-3">
                <FaRobot className="text-xl text-red-600" />
                <p className="text-lg font-semibold">Auto Maker Services</p>
            </div>
            <hr />

            {/* Server Copy */}
            <Link href="/servercopy" className="my-3 bg-red-500 flex gap-4 items-center py-3 px-6 rounded-xl">
                <FaImage className="text-2xl text-white" />
                <div className="text-white">
                    <p className="text-lg  font-semibold">Server Copy</p>
                    <p className="text-sm">Photo Server Copy</p>
                </div>
            </Link>

            {/* Server Copy 2*/}
            <Link href="/servercopy" className="my-3 bg-linear-to-r/increasing from-indigo-500 to-teal-400 flex gap-4 items-center py-3 px-6 rounded-xl">
                <RiServerFill className="text-2xl text-white" />
                <div className="text-white">
                    <p className="text-lg  font-semibold">Server Copy</p>
                    <p className="text-sm">Automatoc Server Copy</p>
                </div>
            </Link>

            {/* Birth Maker*/}
            <Link href="/birthmaker" className="my-3 bg-radial-[at_50%_75%] from-sky-700 via-blue-600 to-indigo-900 to-90% flex gap-4 items-center py-3 px-6 rounded-xl">
                <FaBaby className="text-2xl text-white" />
                <div className="text-white">
                    <p className="text-lg  font-semibold">Birth Maker</p>
                    <p className="text-sm">Automatoc Birth Maker</p>
                </div>
            </Link>

            {/* Tin Copy*/}
            <Link href="/tincopy" className="my-3 bg-gradient-to-r from-lime-400 to-lime-500 flex gap-4 items-center py-3 px-6 rounded-xl">
                <RiServerFill className="text-2xl text-black" />
                <div className="text-black">
                    <p className="text-lg  font-semibold">Tin Copy</p>
                    <p className="text-sm">Automatoc Tin Copy</p>
                </div>
            </Link>

            {/* NID Maker*/}
            <Link href="/nidmaker" className="my-3 bg-gradient-to-r from-amber-200 to-yellow-400 flex gap-4 items-center py-3 px-6 rounded-xl">
                <FaRegIdCard className="text-2xl text-black" />
                <div className="text-black">
                    <p className="text-lg  font-semibold">NID Maker</p>
                    <p className="text-sm">Automatoc NID Maker</p>
                </div>
            </Link>

            {/* Sign to NID*/}
            <Link href="/empty" className="my-3 bg-gradient-to-r from-cyan-500 to-blue-500 flex gap-4 items-center py-3 px-6 rounded-xl">
                <FaRegIdCard className="text-2xl text-black" />
                <div className="text-black">
                    <p className="text-lg  font-semibold">Sign to NID</p>
                    <p className="text-sm">Add Signature to NID</p>
                </div>
            </Link>

            <div className=" mt-4 mb-2 flex items-center justify-center gap-3">
                <FaConciergeBell className="text-xl text-red-600" />
                <p className="text-lg font-semibold">Order Services</p>
            </div>
            <hr />

            {/* Sign Order*/}
            <Link href="/empty" className="my-3 bg-gradient-to-r from-emerald-500 to-emerald-900 flex gap-4 items-center py-3 px-6 rounded-xl">
                <FaSignature className="text-2xl text-white" />
                <div className="text-white">
                    <p className="text-lg  font-semibold">Sign Order</p>
                    <p className="text-sm">Digital Signature Service</p>
                </div>
            </Link>

            {/* TIN Order*/}
            <Link href="/empty" className="my-3 bg-gradient-to-r from-slate-900 to-slate-700 flex gap-4 items-center py-3 px-6 rounded-xl">
                <CiSettings className="text-2xl text-white" />
                <div className="text-white">
                    <p className="text-lg  font-semibold">TIN Order</p>
                    <p className="text-sm">Tax Identification Number</p>
                </div>
            </Link>

            {/* NID PDF*/}
            <Link href="/empty" className="my-3 bg-gradient-to-r from-violet-600 to-indigo-600 flex gap-4 items-center py-3 px-6 rounded-xl">
                <FaRegIdCard className="text-2xl text-white" />
                <div className="text-white">
                    <p className="text-lg  font-semibold">NID PDF</p>
                    <p className="text-sm">Digital NID Document</p>
                </div>
            </Link>

            {/* SIM Biometric*/}
            <Link href="/empty" className="my-3 bg-gradient-to-r from-red-500 to-orange-500 flex gap-4 items-center py-3 px-6 rounded-xl">
                < FaSimCard className="text-2xl text-white" />
                <div className="text-white">
                    <p className="text-lg  font-semibold">SIM Biometric</p>
                    <p className="text-sm">Mobile Biometric Data</p>
                </div>
            </Link>

            {/* Bkash Info/Statement*/}
            <Link href="/empty" className="my-3 bg-gradient-to-r from-lime-400 to-lime-500 flex gap-4 items-center py-3 px-6 rounded-xl">
                < FaWallet className="text-2xl text-black" />
                <div className="text-black">
                    <p className="text-lg  font-semibold">Bkash Info/Statement</p>
                    <p className="text-sm">Mobile Financial Service</p>
                </div>
            </Link>

            {/* Nagad Info*/}
            <Link href="/empty" className="my-3 bg-amber-700 flex gap-4 items-center py-3 px-6 rounded-xl">
                <FaWallet className="text-2xl text-white" />
                <div className="text-white">
                    <p className="text-lg  font-semibold">Nagad Info/Statement</p>
                    <p className="text-sm">Mobile Biometric Data</p>
                </div>
            </Link>

            {/* E-Passport*/}
            <Link href="/empty" className="my-3 bg-gradient-to-r from-pink-500 to-rose-500 flex gap-4 items-center py-3 px-6 rounded-xl">
                <FaPassport className="text-2xl text-white" />
                <div className="text-white">
                    <p className="text-lg  font-semibold">E-Passport</p>
                    <p className="text-sm">Passport Information</p>
                </div>
            </Link>

            {/* Call List (3Month)*/}
            <Link href="/empty" className="my-3 bg-gradient-to-r from-emerald-500 to-emerald-900 flex gap-4 items-center py-3 px-6 rounded-xl">
                <IoCall className="text-2xl text-white" />
                <div className="text-white">
                    <p className="text-lg  font-semibold">Call List (3Month)</p>
                    <p className="text-sm">3 Month Call History</p>
                </div>
            </Link>

            <div className=" mt-4 mb-2 flex items-center justify-center gap-3">
                <FaUserPlus className="text-xl text-red-600" />
                <p className="text-lg font-semibold">Account Management</p>
            </div>
            <hr />

            {/* Profile */}
            <Link href="/profile" className="my-3 bg-linear-to-r/increasing from-indigo-500 to-teal-400 flex gap-4 items-center py-3 px-6 rounded-xl">
                <FaRegUserCircle className="text-2xl text-white" />
                <div className="text-white">
                    <p className="text-lg  font-semibold">Profile</p>
                    <p className="text-sm">Account Information</p>
                </div>
            </Link>

            {/* Admin Support */}
            <Link href="/" className="my-3 bg-gradient-to-r from-emerald-500 to-emerald-900 flex gap-4 items-center py-3 px-6 rounded-xl">
                <TiContacts className="text-2xl text-white" />
                <div className="text-white">
                    <p className="text-lg  font-semibold">Admin Support</p>
                    <p className="text-sm">Contact for assistance</p>
                </div>
            </Link>

        </div>
    )
}

export default Category
