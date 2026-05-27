import React from "react";
import { AiFillStar } from "react-icons/ai";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/Slices/CartSlice";

const FoodCard = ({ id, name, price, desc, img, rating }) => {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        id,
        name,
        price,
        img,
        rating,
        qty: 1,
      })
    );
  };

  return (
    <div className="font-bold w-[250px] bg-white p-5 flex flex-col rounded-lg gap-2 shadow-lg">
      
      <img
        src={img}
        alt={name}
        className="w-full h-[130px] object-cover rounded-md hover:scale-110 cursor-pointer transition-all duration-500"
      />

      <div className="text-sm flex justify-between">
        <h2>{name}</h2>
        <span className="text-green-500">₹{price}</span>
      </div>

      <p className="text-sm font-normal">{desc.slice(0, 50)}..</p>

      <div className="flex justify-between items-center">
        <span className="flex items-center">
          <AiFillStar className="mr-1 text-yellow-400" />
          {rating}
        </span>

        <button
          onClick={handleAddToCart}
          className="p-1 px-2 text-white bg-green-500 hover:bg-green-600 rounded-lg text-sm"
        >
          Add To Cart
        </button>
      </div>
    </div>
  );
};

export default FoodCard;