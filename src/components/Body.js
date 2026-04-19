import React, { useEffect, useState } from "react";
import ResCard, { withPromotedLable } from "./ResCard";
import Shimmer from "./Shimmer";
import { MAIN_API } from "../../utils/constatnt";
import { useParams, Link } from "react-router-dom";
import { withPromotedLable } from "./ResCard";

const Body = () => {
  const [restoList, setRestoList] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [filteredResto, setFilteredResto] = useState([]);
  const { resId } = useParams();

  const ResCardWithPromotedLable = withPromotedLable(ResCard);

  useEffect(() => {
    getRestList();
  }, []);

  const getRestList = async () => {
    const data = await fetch(MAIN_API);
    const json = await data.json();

    console.log(json);

    setRestoList(
      json?.data?.data?.cards[1].card?.card?.gridElements?.infoWithStyle
        ?.restaurants,
    );
    setFilteredResto(
      json?.data?.data?.cards[1].card?.card?.gridElements?.infoWithStyle
        ?.restaurants,
    );
  };

  if (restoList.length === 0) {
    return <Shimmer />;
  }

  return (
    <div className="Body-Container">
      <div className="black w-150 flex justify-center  ">
        <input
          className=" border m-4 w-80"
          type="text"
          value={searchText}
          onChange={(e) => {
            setSearchText(e.target.value);
          }}
        ></input>
        <button
          className=" bg-amber-100 m-3 rounded-md px-2 cursor-pointer"
          onClick={() => {
            const filteredData = restoList.filter((resto) =>
              resto?.info?.name
                ?.toLowerCase()
                .includes(searchText.toLowerCase()),
            );

            setFilteredResto(filteredData);
          }}
        >
          Search
        </button>
      </div>
      <div className=" Card-Container">
        {filteredResto.map((restaurant) => (
          <Link
            key={restaurant.info.id}
            to={"/restoMenu/" + restaurant.info.id}
          >
            {restaurant.info.avgRating >= 4.5 ? (
              <ResCardWithPromotedLable resData={restaurant} />
            ) : (
              <ResCard resData={restaurant} />
            )}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Body;
