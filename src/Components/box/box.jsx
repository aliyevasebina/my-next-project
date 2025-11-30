"use client";

import React from "react";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import "./Box.css";

const dishes = [
  {
    id: 1,
    name: "Foie Gras with Vegetable Salad",
    title: "Fresh vegetable salad with pan-seared foie gras.",
    image: "/images/foie-salad.jpg",
    price: 7.99,
  },
  {
    id: 2,
    name: "Spicy Salmon Spaghetti",
    title: "Al dente spaghetti tossed in a zesty tomato sauce.",
    image: "/images/salmon-Spaghetti.jpg",
    price: 12.99,
  },
  {
    id: 3,
    name: "Spicy Tuna Roll",
    title: "Fresh tuna mixed with spicy mayo and cucumber.",
    image: "/images/spicy-tuna-roll.jpg",
    price: 23.99,
  },
];

const Box = () => {
  const { addToCart } = useCart();

  return (
    <section className="featured-dishes py-5">
      <div className="container">
        <div className="heading">
          <p className="subtitle">Best Sellers for Delivery</p>
          <h2 className="text-center mb-4 title">Featured Dishes</h2>
        </div>

        <div className="row">
          {dishes.map((item) => (
            <div key={item.id} className="col-md-4 mb-4">
              <div className="card h-100 card-hover">
                <div
                  className="card-img-top position-relative"
                  style={{ height: "220px" }}
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    style={{ objectFit: "cover" }}
                  />
                </div>

                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{item.name}</h5>
                  <p className="card-text">{item.title}</p>
                  <div className="mt-auto d-flex justify-content-between align-items-center">
                    <span className="btn-price">${item.price}</span>
                    <button
                      className="btn btn-outline-primary btn-sm"
                      onClick={() => addToCart(item)}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Box;
