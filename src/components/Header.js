import React, { useContext } from "react";
import { Link } from "react-router-dom";
import useOnlineStatus from "../../utils/useOnlineStatus";
import userContext from "../../utils/userContext";
import { useSelector } from "react-redux";

const Header = () => {
  const { logedInUser } = useContext(userContext);
  const onlineStatus = useOnlineStatus();

  const cartItems = useSelector((store) => store.cart.items);

  console.log();
  return (
    <div className=" flex justify-between p-2 bg-orange-100 font-bold shadow-xl">
      <div className=" w-18 bg-amber-500 rounded-2xl ">
        <img
          className=" rounded-4xl"
          src="https://media.istockphoto.com/id/1138202866/vector/banner-for-breakfast-time-with-fork-and-knife.jpg?s=1024x1024&w=is&k=20&c=pKejQMr-5_CWAkQaixWxFPZhwpDZN5ShPW8kjB1daOA="
          alt="logo-img"
        />
      </div>
      <div className=" flex justify-between items-center text-sm  w-[45vw] m-2 p-2">
        <ul className=" flex items-center justify-evenly w-120  ">
          <li className="">
            <Link to={"/"}>Home</Link>
          </li>
          <li>
            <Link to={"/about"}>AboutUs</Link>
          </li>
          <li>
            <Link to={"/cart"}>
              <p> Cart ({cartItems.length})</p>
            </Link>
          </li>
          <p>{logedInUser}</p>
        </ul>
        <h3>online status {onlineStatus ? "🟩" : "🟥"}</h3>
      </div>
    </div>
  );
};

export default Header;
