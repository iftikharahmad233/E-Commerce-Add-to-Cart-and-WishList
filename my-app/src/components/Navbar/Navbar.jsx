import React from 'react'
import logo from '../../assets/logo.png'
import { IoSearch } from 'react-icons/io5'
import { GoHeartFill } from 'react-icons/go'
import { HiShoppingBag } from 'react-icons/hi'

const Navbar = ({handleScroll,setSearchTerm,isScrolled, handlePanel, totalitem, wishlist}) => {
  return (
    <header className={`bg-white fixed top-0 left-0 right-0 z-30 ${isScrolled ? 'shadow-lg' : ''}`}>
        <nav className='max-w-[1300px] mx-auto px-2 sm:px-4 md:px-8 lg:px-12 h-[65px] sm:h-[75px] md:h-[14vh] flex items-center justify-between gap-2'>

            {/* Logo */}
            <a href="" className='flex w-10 h-10 sm:w-12 sm:h-12 md:w-15 md:h-15 bg-zinc-100 rounded-full p-1 sm:p-2 shrink-0'>
                <img src={logo} alt="" className='w-full h-full object-contain' />
            </a>

            {/* Nav section */}
            <div className='flex items-center gap-x-1 sm:gap-x-3 md:gap-x-5 flex-1 justify-end min-w-0'>

                {/* Search */}
                <div className='flex p-1 rounded-full border-2 border-blue-600 flex-1 max-w-[130px] sm:max-w-[230px] md:max-w-[320px] lg:max-w-[380px] min-w-0'>
                    <input
                      type="text"
                      placeholder='Search'
                      className='h-[32px] sm:h-[40px] md:h-[5vh] pl-2 sm:pl-4 flex-1 min-w-0 outline-none text-[11px] sm:text-sm md:text-base'
                      onFocus={handleScroll}
                      onChange={(e)=> setSearchTerm(e.target.value)}
                    />

                    <button className='w-8 h-8 sm:w-10 sm:h-10 md:w-14 md:h-14 rounded-full bg-blue-600 text-white text-xl flex items-center justify-center shrink-0'>
                        <IoSearch className='text-sm sm:text-lg md:text-2xl text-gray-200' />
                    </button>
                </div>

                {/* Wishlist */}
                <button
                  className='text-lg sm:text-2xl md:text-[1.7rem] text-zinc-800 relative cursor-pointer shrink-0'
                  onClick={()=>handlePanel('whislist')}
                >
                    <GoHeartFill />

                    {
                        wishlist.length > 0 &&
                        <span className='absolute -top-1 -right-1 sm:top-0 sm:right-0 md:top-4 md:right-3 bg-red-500 text-white text-[9px] sm:text-xs rounded-full h-4 w-4 sm:h-5 sm:w-5 flex items-center justify-center border border-white'>
                          {wishlist.length}
                        </span>
                    }
                </button>

                {/* Cart */}
                <button
                  className='text-lg sm:text-2xl md:text-[1.7rem] text-zinc-800 relative cursor-pointer shrink-0'
                  onClick={()=>handlePanel('cart')}
                >
                    <HiShoppingBag/>

                    {
                        totalitem > 0 &&
                        <span className='absolute -top-1 -right-1 sm:top-0 sm:right-0 md:top-4 md:right-3 bg-red-500 text-white text-[9px] sm:text-xs rounded-full h-4 w-4 sm:h-5 sm:w-5 flex items-center justify-center border border-white'>
                          {totalitem}
                        </span>
                    }
                </button>

            </div>
        </nav>
    </header>
  )
}

export default Navbar