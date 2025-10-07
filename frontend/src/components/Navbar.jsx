import React from 'react'
import { Link } from 'react-router-dom'
import { HiBars3 } from "react-icons/hi2";
import { CiSearch } from "react-icons/ci";
import { FaRegUserCircle } from "react-icons/fa";
import { FaHeart } from "react-icons/fa6";
import { FiShoppingCart } from "react-icons/fi";


const Navbar = () => {
    return (
        <header className='max-w-screen-2xl mx-auto px-4 py-6'>
            <nav className='flex justify-between items-center'>
                {/*left side*/}
                <div className='flex item-center md:gap-16 gap-4'>
                    <Link to="/"><HiBars3 className='size-6' /></Link>
                    {/*search bar*/}
                    <div className='relative sm:w-72 w-40 space-x-2'>
                        <CiSearch className='absolute inline-block left-3 inset-y-2' />
                        <input type="text" placeholder='Search here'
                            className='bg-[#EAEAEA] w-full py-1 md:px-8 px-6 rounded-md focus:outline-none' />
                    </div>
                </div>


                {/*right side*/}
                <div className='relative flex items-center md:space-x-3 space-x-2'>
                    <FaRegUserCircle className='size-6 ' />
                    <button className='hidden sm:block'>
                        <FaHeart className='size-6 ' />
                    </button>
                    <Link to="/cart" className='bg-primary p-1 sm:px-5 px-2 flex item-center'>
                    <FiShoppingCart className='size-6 '/>
                    <span className='text-sm font-semibold sm:ml-1'>0</span>
                    </Link>
                </div>
            </nav>
        </header>
    )
}

export default Navbar