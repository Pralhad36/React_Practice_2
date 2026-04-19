import React, { useContext } from "react";
import userContext from "../../utils/userContext";

const ResCard = ({ resData }) => {
  const { logedInUser } = useContext(userContext);
  const { name, avgRatingString, id, cloudinaryImageId, cuisines, costForTwo } =
    resData.info;

  return (
    <div className=" text-md bg-[#f0f0f0] m-1 p-2 rounded-md">
      <div className=" w-60  ">
        <img
          className=" h-70 bg-gray-200 rounded-lg"
          src={
            "https://dineout-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/v1675331613/" +
            cloudinaryImageId
          }
          alt="Card-img"
        />
      </div>
      <div className=" p-2 text-sm">
        <h1 className=" font-bold text-lg">{name}</h1>
        <h2>{cuisines.join(", ")}</h2>
        <h3>{avgRatingString}</h3>
        <h3>{costForTwo}</h3>
        <p>{logedInUser}</p>
      </div>
    </div>
  );
};

export const withPromotedLable = (ResCard) => {
  return (resData) => {
    return (
      <div className=" flex flex-col relative">
        <label className=" text-white bg-gray-400 m-4 rounded-lg p-2  w-22 absolute ">
          Promoted
        </label>
        <ResCard {...resData} />
      </div>
    );
  };
};

export default ResCard;
