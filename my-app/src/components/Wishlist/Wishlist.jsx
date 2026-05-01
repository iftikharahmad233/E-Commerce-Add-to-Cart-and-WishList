import React from 'react'
import { FaTrash, FaMinus, FaPlus } from "react-icons/fa";

const Wishlist = ({activePanel,handleClose,wishlist,addToCart,clearWishlist}) => {
  return (
    <div className={`flex flex-col justify-between gap-3 sm:gap-5 bg-zinc-100 fixed right-0 top-0 z-40 left-auto w-full sm:w-[420px] md:w-[500px] h-screen border border-zinc-300 p-3 sm:p-5 md:p-7 transform transition-transform duration-300 ${activePanel === 'whislist' ? 'translate-x-0' : 'translate-x-full'} `}>

      {/* Heading */}
      <div className='px-2 sm:px-6 md:px-10'>
        <h3 className='text-xl sm:text-2xl md:text-3xl font-bold text-zinc-800 text-center'>
          Your Wishlist
        </h3>
      </div>

      {/* Cart Items */}
      <div className="space-y-3 overflow-y-auto max-h-[55vh] pr-1 sm:pr-2">
        {
          wishlist.length === 0 ?
          (
            <p className='text-center text-lg sm:text-2xl text-zinc-800 font-semibold'>
              Your Wishlist is Empty!
            </p>
          ) :
          (
            wishlist.map((product,index) => (
              <div
                className={`flex items-center gap-2 sm:gap-3 px-2 sm:px-4 md:px-5 py-2 border-y border-zinc-300 ${index % 2 === 0 ? "bg-blue-200" : "bg-white"}`}
                key={product.id}
              >
                <div className='w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 shrink-0'>
                  {/* cart Image */}
                  <img
                    src={product.image}
                    alt={product.name}
                    className='w-full h-full object-contain'
                  />
                </div>

                {/* product Detail */}
                <div className='flex-1 min-w-0'>
                  <div className='flex justify-between gap-2'>
                    <h3 className='font-bold text-sm sm:text-lg md:text-xl truncate'>
                      {product.name}
                    </h3>

                    <p className='text-[10px] sm:text-xs md:text-sm text-zinc-500 shrink-0'>
                      {product.addedDate}
                    </p>
                  </div>

                  <div className='flex justify-between items-center gap-2 mt-1'>
                    <div className='text-xs sm:text-sm md:text-base'>
                      {
                        product.onSale && (
                          <span className='font-bold text-zinc-600 line-through mr-1 sm:mr-4'>
                            ${product.oldPrice}
                          </span>
                        )
                      }

                      <span className='font-bold text-red-500'>
                        ${product.price}
                      </span>
                    </div>

                    <button
                      className='bg-blue-600 text-white text-[10px] sm:text-sm px-3 sm:px-5 py-1 rounded-full cursor-pointer active:bg-blue-700 shrink-0'
                      onClick={()=>{addToCart(product)}}
                    >
                      Add To Cart
                    </button>
                  </div>
                </div>
              </div>
            ))
          )
        }
      </div>

      {/* Button */}
      <div className='flex gap-x-2 px-1 sm:px-3 bottom-0'>
        <button
          className='bg-blue-600 text-white text-sm sm:text-lg flex-1 h-[42px] sm:h-[6vh] cursor-pointer active:bg-blue-800'
          onClick={handleClose}
        >
          close
        </button>

        <button
          className='bg-blue-600 text-white text-sm sm:text-lg flex-1 h-[42px] sm:h-[6vh] cursor-pointer active:bg-blue-800'
          onClick={clearWishlist}
        >
          Clear All
        </button>
      </div>

    </div>
  )
}

export default Wishlist