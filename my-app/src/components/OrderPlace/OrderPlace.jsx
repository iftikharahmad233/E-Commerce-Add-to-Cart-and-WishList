import React from 'react'

const OrderPlace = ({ setOrderPlaced }) => {
  return (
    <section className='flex items-center justify-center h-screen bg-black/95 text-white fixed inset-0 z-50'>
        <div className='bg-zinc-100 p-8 text-center w-[400px] rounded-lg border-1 border-zinc-300 '>
            <h2 className='text-3xl text-green-600 font-bold'>Order Placed!</h2>
            <p className='text-zinc-800 my-4'>Thank you for your purchase!</p>
            <button className='px-6 py-3 text-white bg-blue-600 active:bg-blue-700 rounded-lg' onClick={()=>{setOrderPlaced(false)}}>Close</button>
        </div>
    </section>
  )
}

export default OrderPlace