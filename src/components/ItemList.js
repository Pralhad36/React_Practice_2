import { useDispatch } from "react-redux";
import { Image_URL } from "../../utils/constatnt";
import { addToCart } from "../slices/cartSlice";

const ItemList = ({ data }) => {
  const { name, description, price, imageId } = data?.info;

  console.log(data);
  return (
    <div className=" flex justify-between  p-2 m-2 ">
      <div className=" flex flex-col items-start">
        <span>{name}</span>
        <span>{description}</span>
        <span>Rs - {price / 100}</span>
      </div>
      <div className="flex items-center justify-center relative">
        <img
          className=" rounded-lg w-40"
          src={Image_URL + imageId}
          alt="image"
        />
      </div>
    </div>
  );
};

export default ItemList;
