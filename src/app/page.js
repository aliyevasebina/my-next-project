"use client";


import React from "react";
import Hero from "./pages/home/hero";
import FoodCarousel from "@/Components/carousel/foodCarousel";
import Slide from "@/Components/slide/page";
import MenuList from "@/Components/menuList/menuList";
import Shortinfo from "./pages/shortinfo/shortinfo";
import Box from "@/Components/box/box";





export default function Home() {
  return (
    <>
      <main>
    <Hero/>
  <FoodCarousel />
        <Slide />
        <MenuList/>
        <Shortinfo />
        <Box />
      </main>

       
    
      
    </>
  );
}
