import { useDispatch, useSelector } from "react-redux";
import ItemList from "./ItemList";
import { clearCart } from "../slices/cartSlice";

const Cart = () => {
  const cartItems = useSelector((store) => store.cart.items);

  const dispatch = useDispatch();

  console.log(cartItems);

  const handleClear = () => {
    dispatch(clearCart());
  };

  return (
    <div className="  w-full flex flex-col  m-auto">
      <button
        onClick={handleClear}
        className=" bg-black w-  text-white  px-4 py-2 rounded-lg"
      >
        clear cart
      </button>
      {cartItems.map((item, index) => (
        <div key={index} className=" w-200 m-auto shadow-sm my-10">
          <ItemList data={item} />
        </div>
      ))}
    </div>
  );
};

export default Cart;
