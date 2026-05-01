import React from 'react'
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope
} from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className='bg-white text-zinc-800 mt-16 border-t'>

      {/* Top Section */}
      <div className='max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'>

        {/* Brand */}
        <div>
          <h1 className='text-3xl font-bold mb-4'>
            <span className='text-red-500'>Iftikhar</span>Shop
          </h1>

          <p className='text-gray-600 leading-7'>
            Best online shopping store for fashion, electronics, shoes,
            beauty products and much more at affordable prices.
          </p>

          <div className='flex gap-4 mt-6'>
            <a href="#" className='bg-red-100 text-red-500 p-3 rounded-full hover:bg-red-500 hover:text-white duration-300'>
              <FaFacebookF />
            </a>

            <a href="#" className='bg-pink-100 text-pink-500 p-3 rounded-full hover:bg-pink-500 hover:text-white duration-300'>
              <FaInstagram />
            </a>

            <a href="#" className='bg-sky-100 text-sky-500 p-3 rounded-full hover:bg-sky-500 hover:text-white duration-300'>
              <FaTwitter />
            </a>

            <a href="#" className='bg-red-100 text-red-600 p-3 rounded-full hover:bg-red-600 hover:text-white duration-300'>
              <FaYoutube />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className='text-xl font-semibold mb-5 text-zinc-900'>Quick Links</h2>

          <ul className='space-y-3 text-gray-600'>
            <li><a href="#" className='hover:text-red-500'>Home</a></li>
            <li><a href="#" className='hover:text-red-500'>Shop</a></li>
            <li><a href="#" className='hover:text-red-500'>About</a></li>
            <li><a href="#" className='hover:text-red-500'>Contact</a></li>
            <li><a href="#" className='hover:text-red-500'>Cart</a></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h2 className='text-xl font-semibold mb-5 text-zinc-900'>Customer Support</h2>

          <ul className='space-y-3 text-gray-600'>
            <li className='hover:text-red-500 cursor-pointer'>FAQ</li>
            <li className='hover:text-red-500 cursor-pointer'>Shipping</li>
            <li className='hover:text-red-500 cursor-pointer'>Returns</li>
            <li className='hover:text-red-500 cursor-pointer'>Privacy Policy</li>
            <li className='hover:text-red-500 cursor-pointer'>Terms & Conditions</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className='text-xl font-semibold mb-5 text-zinc-900'>Contact Us</h2>

          <div className='space-y-4 text-gray-600'>
            <p className='flex items-center gap-3'>
              <FaMapMarkerAlt className='text-red-500' />
              Lahore, Pakistan
            </p>

            <p className='flex items-center gap-3'>
              <FaPhoneAlt className='text-green-500' />
              +92 123 456 7890
            </p>

            <p className='flex items-center gap-3'>
              <FaEnvelope className='text-blue-500' />
              support@iftikharshop.com
            </p>
          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className='border-t border-gray-200'>
        <div className='max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-5 flex flex-col md:flex-row justify-between items-center gap-4'>

          <p className='text-gray-500 text-sm text-center md:text-left'>
            © 2026 IftikharShop. All Rights Reserved.
          </p>

          <div className='flex gap-4 text-sm text-gray-500'>
            <span className='hover:text-red-500 cursor-pointer'>Privacy</span>
            <span className='hover:text-red-500 cursor-pointer'>Terms</span>
            <span className='hover:text-red-500 cursor-pointer'>Support</span>
          </div>

        </div>
      </div>

    </footer>
  )
}

export default Footer