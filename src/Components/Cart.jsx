import React from 'react'
import { IoMdClose } from "react-icons/io";
import ItemCard from './ItemCard';
import { useSelector, useDispatch } from 'react-redux';
import { toggleCart } from '../redux/Slices/CartSlice';

const Cart = () => {

  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.cart);
  const isCartOpen = useSelector((state) => state.cart.isCartOpen);

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  return (
    <>
      {/* 🔥 Overlay */}
      {isCartOpen && (
        <div 
          onClick={() => dispatch(toggleCart())}
          className="fixed inset-0 bg-black bg-opacity-30 z-40"
        ></div>
      )}

      {/* 🔥 Cart Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full lg:w-[20vw] w-[80vw] bg-white p-5 shadow-lg z-50 
        transition-transform duration-500 ease-in-out
        ${isCartOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        
        <div className='flex justify-between items-center my-3'>
          <span className='text-xl font-bold text-gray-800'>
            My Order
          </span>

          {/* ❌ Close */}
          <IoMdClose 
            onClick={() => dispatch(toggleCart())}
            className='border-2 border-gray-600 text-gray-600 p-1 text-xl 
            rounded-md hover:text-red-300 hover:border-red-300 cursor-pointer'
          />
        </div>

        {/* 🔥 Items */}
        <div className="flex flex-col gap-3 overflow-y-auto h-[70%]">
          {cartItems.length > 0 ? (
            cartItems.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))
          ) : (
            <p className="text-gray-500">Cart is empty</p>
          )}
        </div>

        {/* 🔥 Bottom */}
        <div className='absolute bottom-0'>
          <h3 className='font-semibold text-gray-800'>
            Items : {cartItems.length}
          </h3>

          <h3 className='font-semibold text-gray-800'>
            Total Amount : ₹{totalAmount}
          </h3>

          <hr className='w-[90vw] lg:w-[18vw] my-2 '/>

          <button className='bg-green-500 font-bold px-3 text-white py-2 rounded-lg w-[90vw] lg:w-[18vw] mb-5'>
            Checkout
          </button>
        </div>

      </div>
    </>
  )
}

export default Cart