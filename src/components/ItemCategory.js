import { useEffect, useState } from "react";
import ItemList from "./ItemList";
import { useDispatch } from "react-redux";
import { addToCart } from "../slices/cartSlice";

const ItemCategory = ({ data, showItems, setShowItems }) => {
  const dispatch = useDispatch(addToCart(data));
  const OnclickShowItems = () => {
    setShowItems();
  };
  const onClickHandler = (data) => {
    dispatch(addToCart(data));
  };
  return (
    <div>
      <div
        onClick={OnclickShowItems}
        className=" flex justify-between p-4 bg-gray-100 m-1 font-semibold rounded-lg mx-2 w-200 items-center text-lg shadow cursor-pointer"
      >
        <span>{data.title}</span>
        <span>⬇️</span>
      </div>
      {showItems && (
        <div>
          {data.itemCards.map((item, index) => (
            <div className=" relative" key={item.card.info.id}>
              <ItemList data={item.card} />
              <button
                onClick={() => onClickHandler(item.card)}
                className=" absolute px-4 flex  py-1 top-20 right-15 m-1 bg-black cursor-pointer rounded-lg text-white"
              >
                Add
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ItemCategory;
