"use client";

import React from "react";
import { useCart } from "@/context/CartContext";
import Image from "next/image";
import { AiOutlineClose } from "react-icons/ai";
import "./cart.css";

const Cart = ({ onClose }) => {
  const { cartItems } = useCart();

  const totalPrice = cartItems.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="cart-overlay">
      <div className="cart-container">
        <div className="cart-header">
          <h3>Səbətiniz ({cartItems.length})</h3>
          <AiOutlineClose className="cart-close" onClick={onClose} />
        </div>

        {cartItems.length === 0 ? (
          <p className="cart-empty">Səbətiniz boşdur</p>
        ) : (
          <>
            <div className="cart-items">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item">
                  <Image src={item.image} alt={item.name} width={80} height={80} />
                  <div className="cart-item-info">
                    <h5>{item.name}</h5>
                    <p>${item.price.toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="cart-total">
              <h4>Ümumi: ${totalPrice.toFixed(2)}</h4>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
