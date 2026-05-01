import React from "react";
import { FaTrash, FaMinus, FaPlus } from "react-icons/fa";

const Cart = ({
  activePanel,
  cart,
  removeFromCart,
  handleClose,
  quantityIncrement,
  quantityDecrement,
  subtotal,
  shippingFee,
  orderTotal,
  setOrderSummary
}) => {
  return (
    <div
      className={`flex flex-col justify-between gap-3 sm:gap-5 bg-zinc-100 fixed bottom-0 right-0 top-0 z-40 left-auto w-full sm:w-[420px] md:w-[500px] border border-zinc-300 p-3 sm:p-5 md:p-7 transform transition-transform duration-300 ${
        activePanel === "cart" ? "translate-x-0" : "translate-x-full"
      }`}
    >
      {/* Heading */}
      <div className="px-2 sm:px-6 md:px-10">
        <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-zinc-800 text-center">
          Your Cart
        </h3>
      </div>

      {/* Cart Items */}
      <div className="space-y-3 overflow-y-auto max-h-[50vh] pr-1 sm:pr-2">
        {cart.length === 0 ? (
          <p className="text-center text-lg sm:text-xl md:text-2xl text-zinc-500 font-semibold">
            Your cart is empty.
          </p>
        ) : (
          cart.map((product, index) => {
            return (
              <div
                key={index}
                className={`flex items-center gap-2 sm:gap-3 px-2 sm:px-4 md:px-5 py-2 border-y border-zinc-300 ${
                  index % 2 === 0 ? "bg-blue-200" : "bg-white"
                }`}
              >
                <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 shrink-0">
                  <img
                    src={product.image}
                    alt=""
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex justify-between gap-2">
                    <h3 className="font-bold text-sm sm:text-lg md:text-xl truncate">
                      {product.name}
                    </h3>

                    <button
                      className="w-7 h-7 sm:w-8 sm:h-8 bg-red-600 rounded-full text-white flex items-center justify-center cursor-pointer active:bg-red-800 shrink-0"
                      onClick={() => removeFromCart(product.id)}
                    >
                      <FaTrash className="text-xs sm:text-sm" />
                    </button>
                  </div>

                  <div className="flex justify-between items-center gap-2 mt-1">
                    <div className="text-xs sm:text-sm md:text-base">
                      {product.onSale && (
                        <span className="font-bold text-zinc-600 line-through mr-1 sm:mr-2">
                          ${product.oldPrice}
                        </span>
                      )}

                      <span className="font-bold text-red-500">
                        ${product.price}
                      </span>
                    </div>

                    <div className="flex gap-1 sm:gap-3 items-center shrink-0">
                      <button
                        className="w-6 h-6 sm:w-7 sm:h-7 bg-blue-600 rounded-full text-white flex items-center justify-center text-[10px] sm:text-[14px] cursor-pointer active:bg-blue-800"
                        onClick={() => quantityDecrement(product)}
                      >
                        <FaMinus />
                      </button>

                      <span className="text-sm sm:text-base">
                        {product.quantity}
                      </span>

                      <button
                        className="w-6 h-6 sm:w-7 sm:h-7 bg-blue-600 rounded-full text-white flex items-center justify-center text-[10px] sm:text-[14px] cursor-pointer active:bg-blue-800"
                        onClick={() => quantityIncrement(product)}
                      >
                        <FaPlus />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* cart total */}
      <div className="px-2 sm:px-6 md:px-10 border-y border-zinc-300 mt-auto text-sm sm:text-base">
        <div className="flex justify-between pt-2">
          <span className="text-zinc-800">Subtotal</span>
          <span className="text-zinc-800">${subtotal.toFixed(2)}</span>
        </div>

        <div className="flex justify-between py-2">
          <span className="text-zinc-800">Shipping & Handling</span>
          <span className="text-zinc-800">${shippingFee.toFixed(2)}</span>
        </div>

        <div className="flex justify-between py-2 border-t border-zinc-300">
          <span className="text-base sm:text-lg text-blue-600 font-bold">
            Order Total
          </span>
          <span className="text-base sm:text-lg text-blue-600 font-bold">
            ${orderTotal.toFixed(2)}
          </span>
        </div>
      </div>

      {/* Button */}
      <div className="flex gap-x-2 px-1 sm:px-2">
        <button
          className="bg-blue-600 text-white text-sm sm:text-lg flex-1 h-[42px] sm:h-[6vh] cursor-pointer active:bg-blue-800"
          onClick={handleClose}
        >
          close
        </button>

        <button
          className={`text-white text-sm sm:text-lg flex-1 h-[42px] sm:h-[6vh] cursor-not-allowed active:bg-blue-800 ${
            cart.length === 0
              ? "bg-gray-500"
              : "bg-blue-600 cursor-pointer"
          }`}
          disabled={cart.length === 0}
          onClick={() => {
            setOrderSummary(true);
          }}
        >
          Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;