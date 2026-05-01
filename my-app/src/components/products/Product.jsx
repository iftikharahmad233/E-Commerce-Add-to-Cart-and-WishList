import React, { useState } from 'react'
import productList from './productList'
import { GoHeartFill } from 'react-icons/go'

const Product = ({ searchterm, addToCart, addToWishlist, wishlist }) => {

  const categories = ['All', 'Mens', 'Womens', 'Kids', 'New Arrivals', 'On Sale'];
  const [activeTab, setActiveTab] = useState('All');

  //  FIXED FILTER LOGIC
  const filteredItems = productList.filter((product) => {

    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchterm.toLowerCase());

    if (activeTab === 'All') return matchesSearch;

    if (activeTab === 'Mens')
      return product.category.toLowerCase() === 'mens' && matchesSearch;

    if (activeTab === 'Womens')
      return product.category.toLowerCase() === 'womens' && matchesSearch;

    if (activeTab === 'Kids')
      return product.category.toLowerCase() === 'kids' && matchesSearch;

    if (activeTab === 'On Sale')
      return product.onSale === true && matchesSearch;

    if (activeTab === 'New Arrivals')
      return product.newArrival === true && matchesSearch;

    return matchesSearch;
  });

  const renderProducts = filteredItems.map((product) => {
    return (
      <div
        key={product.id}
        className='bg-zinc-100 rounded-lg p-3 sm:p-4 md:p-5 border border-zinc-300'
      >

        <div className='flex items-center justify-between'>
          <button
            className={`text-3xl sm:text-4xl cursor-pointer
            ${wishlist.some(item => item.id === product.id)
                ? 'text-red-600'
                : 'text-zinc-300'
              }`}
            onClick={() => { addToWishlist(product) }}
          >
            <GoHeartFill />
          </button>

          {
            (product.onSale || product.newArrival) && (
              <span className={`text-xs sm:text-sm font-bold px-2 sm:px-3 py-1 text-white ${product.onSale ? 'bg-red-500' : 'bg-green-500'}`}>
                {product.onSale ? 'Sale' : 'New'}
              </span>
            )
          }
        </div>

        {/* product image */}
        <img
          src={product.image}
          alt={product.name}
          className='w-full h-44 sm:h-56 md:h-64 object-cover rounded-t-lg'
        />

        {/* Product Detail */}
        <div className='text-center mt-3'>
          <h3 className='text-lg sm:text-xl md:text-[1.4rem] font-semibold'>
            {product.name}
          </h3>

          <div className='mt-1 mb-4 sm:mb-5'>
            {
              product.onSale && (
                <span className='text-sm sm:text-lg font-bold text-zinc-600 line-through mr-2 sm:mr-4'>
                  ${product.oldPrice}
                </span>
              )
            }

            <span className='text-sm sm:text-lg font-bold text-red-500'>
              ${product.price}
            </span>
          </div>

          <button
            className='bg-blue-500 text-white text-sm sm:text-base px-4 sm:px-5 py-2 sm:py-3 rounded-full hover:bg-blue-600 w-full sm:w-auto'
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>

      </div>
    )
  });

  return (
    <section
      id='product-section'
      className='max-w-[1300px] mx-auto px-2 sm:px-6 md:px-8 lg:px-12 py-8 sm:py-10 mt-4 sm:mt-8'
    >

      {/* tabs */}
      <div className='flex gap-2 sm:gap-3 items-center justify-start sm:justify-center overflow-x-auto pb-2 scrollbar-hide'>

        {
          categories.map((category) => (
            <button
              key={category}
              className={`text-xs sm:text-sm md:text-lg font-medium px-4 sm:px-6 md:px-10 py-2 rounded-full cursor-pointer whitespace-nowrap shrink-0 ${activeTab === category
                  ? 'text-white bg-blue-500'
                  : 'text-zinc-800 bg-zinc-100'
                }`}
              onClick={() => setActiveTab(category)}
            >
              {category}
            </button>
          ))
        }
      </div>

      {/* Product Listing */}
      <div className='grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6 mt-6 sm:mt-8'>
        {
          filteredItems.length === 0 && (
            <p className='text-center col-span-full text-lg sm:text-2xl md:text-3xl bg-gray-300 py-4 sm:py-5 rounded-lg text-red-500 font-semibold'>
              No products found matching "{searchterm}"
            </p>
          )
        }

        {renderProducts}
      </div>

    </section>
  )
}

export default Product