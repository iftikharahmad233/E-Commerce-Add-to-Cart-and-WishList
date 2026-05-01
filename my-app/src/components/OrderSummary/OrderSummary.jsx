import React from 'react'

const OrderSummary = ({ cart,subtotal,shippingFee,orderTotal,setOrderPlaced,setOrderSummary,setCart }) => {
 
     const handlePlaceOrder = () =>{
        setOrderSummary(false);
        setOrderPlaced(true);
        setCart([]);
     }


  return (
    <section className='flex items-center justify-center h-screen bg-black/95 text-white fixed inset-0 z-50'>
        <div className='bg-zinc-100 p-8 w-[600px] rounded-lg border-1 border-zinc-300 '>
            <h2 className='text-3xl text-zinc-800 font-bold mb-5 text-center'>Order Summary</h2>
            <div className='space-y-4 '>
                {cart.map((item) => (
                    <div key={item.id} className='flex justify-between items-center border-b-1 border-zinc-300 pb-3'>
                        <span className='text-zinc-900 py-2'>{item.name}</span>
                        <span className='text-zinc-900 py-2'>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>

                ))}
            </div>

               <div className='flex justify-between items-center'>
                        <span className='text-zinc-800'>SubTotal</span>
                        <span className='text-zinc-800'>${subtotal.toFixed(2)}</span>
                </div>

                <div className='flex justify-between items-center'>
                        <span className='text-zinc-800'>Shipping Fee</span>
                        <span className='text-zinc-800'>${shippingFee.toFixed(2)}</span>
                </div>

                <div className='flex justify-between items-center mt-4 pt-4 border-t border-zinc-300'>
                        <span className='text-blue-800 font-bold text-xl'>Order Total</span>
                        <span className='text-blue-800 font-bold text-xl'>${orderTotal.toFixed(2)}</span>
                </div>

                <div className='flex mt-10 gap-x-3'>
                    
                    <button className='bg-gray-500 active:bg-gray-700 text-white font-bold py-3 px-4 rounded ml-2' onClick={()=>setOrderSummary(false)}>
                        Cancal
                    </button>
                    <button className='bg-blue-500 active:bg-blue-700 text-white font-bold py-3 px-4 rounded' onClick={handlePlaceOrder}>
                        place order
                    </button>
                </div>

        </div>
    </section>
  )
}

export default OrderSummary