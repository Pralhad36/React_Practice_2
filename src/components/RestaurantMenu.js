import { useEffect, useState } from "react";
import Shimmer from "./Shimmer";
import { useParams } from "react-router-dom";
import useGetRestorantMenu from "../../utils/useGetRestorantMenu";
import ItemCategory from "./ItemCategory";
import { Image_URL } from "../../utils/constatnt";

const RestaurantMenu = () => {
  const { resId } = useParams();

  const [showItems, setShowItems] = useState(null);

  const resInfo = useGetRestorantMenu(resId);

  // const {} = resInfo?.data

  console.log(resInfo);

  if (resInfo === null) return <Shimmer />;
  const {
    id,
    name,
    cloudinaryImageId,
    locality,
    areaName,
    avgRatingString,
    costForTwoMessage,
    totalRatingsString,
    cuisines,
  } = resInfo?.cards[2].card?.card?.info;

  const category =
    resInfo?.cards[4].groupedCard?.cardGroupMap?.REGULAR?.cards.filter(
      (c) =>
        c.card?.card?.["@type"] ===
        "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory",
    );

  console.log(category);

  return (
    <div className="text-center flex flex-col items-center">
      <h1 className="font-bold">{name}</h1>
      {/* <img src={Image_URL + cloudinaryImageId} /> */}
      <p>
        {cuisines.join(",")} - {costForTwoMessage}
      </p>
      <h2>Menu</h2>
      {category.map((cat, index) => (
        <ItemCategory
          key={cat?.card?.card?.title}
          data={cat?.card?.card}
          showItems={index === showItems ? true : false}
          setShowItems={() => setShowItems(index === showItems ? null : index)}
        />
      ))}
    </div>
  );
};

export default RestaurantMenu;
