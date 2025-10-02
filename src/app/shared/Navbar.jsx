'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useContext, useState } from 'react';
import { authContext } from '../lib/AuthProvider';
import { FaUserCircle } from "react-icons/fa";


export default function Navbar() {

    const value = useContext(authContext)
    const { user } = value;
    const router = useRouter();

    // if (!user) {
    //     return router.push('/login')
    // }

    const [isOpen, setIsOpen] = useState(false);
    const pathName = usePathname();

    return (
        <nav className="max-w-[400px] mx-auto p-4 z-50 text-black bg-pink-700 max-sm:py-4 py-3 ">
            <div className=" ">
                {/* Logo */}
                <div className="text-2xl font-bold text-white flex items-center justify-between">
                    <Link href="/" className='text-yellow-300 text-[20px] '>
                        {/* <Image className="" src="/logo2.png" width={100} height={50} alt="logo" /> */}
                        <p>All in One</p>
                    </Link>

                    {/* Balance  */}
                    <div className='flex items-center gap-2 justify-center'>
                        <p className="text-[14px]">0 Taka</p>
                        <FaUserCircle className='text-2xl' />
                    </div>
                </div>
            </div>
        </nav>
    );
}

