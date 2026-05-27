import React from "react";
import FoodCard from "./FoodCard";

const foodData = [
  {
    id: 1,
    name: "Onion Pizza",
    price: 200,
    desc: "Tasty onion pizza",
    img: "https://source.unsplash.com/200x200/?pizza",
    rating: 4.5,
  },
  {
    id: 2,
    name: "Burger",
    price: 150,
    desc: "Cheesy burger",
    img: "https://source.unsplash.com/200x200/?burger",
    rating: 4.2,
  },
  {
    id: 3,
    name: "Pasta",
    price: 180,
    desc: "Creamy pasta",
    img: "https://source.unsplash.com/200x200/?pasta",
    rating: 4.3,
  },
];

const FoodList = () => {
  return (
    <div className="flex gap-5 flex-wrap">
      {foodData.map((item) => (
        <FoodCard
          key={item.id}
          id={item.id}
          name={item.name}
          price={item.price}
          desc={item.desc}
          img={item.img}
          rating={item.rating}
        />
      ))}
    </div>
  );
};

export default FoodList;