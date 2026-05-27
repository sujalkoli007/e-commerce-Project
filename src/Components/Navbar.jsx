import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toggleCart } from '../redux/Slices/CartSlice'
import { FaShoppingCart } from "react-icons/fa";

const Navbar = () => {

  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.cart);

  return (
    <nav className='flex justify-between items-center py-3 mx-6 mb-10'>

      <div>
        <h1 className='text-2xl font-bold'>Flavoro Foods</h1>
      </div>

      <div className='flex items-center gap-4'>

        <div className='relative cursor-pointer' onClick={() => dispatch(toggleCart())}>
          
          <FaShoppingCart className='text-2xl text-gray-700' />

          <span className='absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1 rounded-full'>
            {cartItems.length}
          </span>

        </div>

      </div>

    </nav>
  )
}

export default Navbar