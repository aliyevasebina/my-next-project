"use client";

import React, { useState } from "react";
import "./Hero.css";
import FoodCarousel from "@/Components/carousel/foodCarousel";
import Slide from "@/Components/slide/page";
import Box from "@/Components/box/box";
import MenuList from "@/Components/menuList/menuList";
import Shortinfo from "../shortinfo/shortinfo";
import { useGlobalContext } from "@/Context/contextApiGlobal";



export default function Hero() {
  const [shadowStyle, setShadowStyle] = useState({});
  const { allData } = useGlobalContext();

  const handleMouseMove = (e) => {
    const { left, top, width, height } =
      e.currentTarget.getBoundingClientRect();
    const x = e.clientX - left - width / 2;
    const y = e.clientY - top - height / 2;

    setShadowStyle({
      textShadow: `${(x / width) * 25}px ${
        (y / height) * 25
      }px 25px rgba(0,0,0,0.8)`,
    });
  };

  return (
    <>
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <p>123 Main Street, Uni 21, New York City</p>
          <h1
            style={shadowStyle}
            onMouseMove={handleMouseMove}
            onMouseLeave={() =>
              setShadowStyle({ textShadow: "0 0 15px rgba(0,0,0,0.5)" })
            }
          >
            ANGEL Restaurant
          </h1>
          <p>Welcome to Angel! Discover a world of culinary delights…</p>
          <button> Our Menu</button>

      
        </div>
      </section>

      <section style={{ marginTop: "60px" }}>
      
      </section>
    </>
  );
}
