"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import "./foodCarousel.css";

const FoodCarousel = () => {
  const trackRef = useRef(null);

  const images = [
    "/images/food1.jpg",
    "/images/food2.jpg",
    "/images/food3.jpg",
    "/images/food4.jpg",
    "/images/food5.jpg",
  ];

  useEffect(() => {
    const track = trackRef.current;

    const animation = track.animate(
      [{ transform: "translateX(0)" }, { transform: "translateX(-50%)" }],
      {
        duration: 12000,
        iterations: Infinity,
        easing: "linear",
      }
    );

    return () => animation.cancel();
  }, []);

  return (
    <>
      <div className="heading">
        <p className="subtitle">Delivery Service</p>
        <h1 className="title">Order Online</h1>
      </div>

      <div className="carousel">
        <div className="track" ref={trackRef}>
          {[...images, ...images].map((src, index) => (
            <div className="slide" key={index}>
              <Image
                src={src}
                alt={`food-${index}`}
                fill
                style={{ objectFit: "cover", borderRadius: "6px" }}
                priority={true}
              />
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default FoodCarousel;

