import React, { useEffect, useState } from "react";
import { RESTO_INFO } from "./constatnt";

const useGetRestorantMenu = (resId) => {
  const [resInfo, setResInfo] = useState(null);

  const getResInfo = async () => {
    const data = await fetch(RESTO_INFO + resId);

    const json = await data.json();

    setResInfo(json.data);

    console.log(json.data);
  };

  useEffect(() => {
    getResInfo();
  }, []);
  return resInfo;
};

export default useGetRestorantMenu;
