"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import "./menu.css";
import { useGlobalContext } from "@/Context/contextApiGlobal";
import MenuList from "@/Components/menuList/menuList";

import { useDispatch, useSelector } from "react-redux";
// import { getApiProducts, getFilter } from "@/app/redux/_provider";
import RecipeReviewCard from "@/Components/cardBox/cardBox";
import Variants from "@/Components/loadingBox/loadingBox";

const Page = () => {
  const { allData } = useGlobalContext();

  // const dispatch = useDispatch();
  // const { data, loading } = useSelector((state) => state.products);
  // Əgər lazım olsa, aşağıdakıları aktiv edin:
  // const { category, categorFilter } = useSelector((state) => state.products);

  const [menuData, setMenuData] = useState([]);

  // useEffect(() => {
  //   dispatch(getApiProducts()).then((res) => {
  //     setMenuData(res.payload || []);
  //   });
  // }, [dispatch]);


  const displayData = menuData.length > 0 ? menuData : allData;

  return (
    <>
      <div className="page-heading">
        <h1>Our Menu</h1>
      </div>

      <div className="menu">
        <MenuList items={displayData} />
      </div>

      <div className="page-heading-salads">
        <h1>Salads</h1>
      </div>
      <div className="menu">
        <MenuList items={displayData} />
      </div>

      <div className="page-heading-pizza">
        <h1>Pizza</h1>
      </div>
      <div className="menu">
        <MenuList items={displayData} />
      </div>

      <div className="page-heading-burgers">
        <h1>Burgers</h1>
      </div>
      <div className="menu">
        <MenuList items={displayData} />
      </div>

      <div className="page-heading-sushi">
        <h1>Sushi</h1>
      </div>
      <div className="menu">
        <MenuList items={displayData} />
      </div>

      <div className="page-heading-dinner">
        <h1>Dinner</h1>
      </div>
      <div className="menu">
        <MenuList items={displayData} />
      </div>
    </>
  );
};

export default Page;
