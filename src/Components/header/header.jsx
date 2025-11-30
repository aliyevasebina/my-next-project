"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { SlBasket } from "react-icons/sl";
import { RxHamburgerMenu } from "react-icons/rx";
import { AiOutlineClose } from "react-icons/ai";
import { useCart } from "@/context/CartContext";
import Cart from "@/Components/cart/Cart"; 
import "./Header.css";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cartOpen, setCartOpen] = useState(false); // cart açıq/bağlı state
  const { cartCount } = useCart();

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const toggleCart = () => setCartOpen(!cartOpen); // cart aç/bağla

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // body scroll-u menudan və cart-dan asılı olaraq bağla
  useEffect(() => {
    document.body.style.overflow = menuOpen || cartOpen ? "hidden" : "auto";
  }, [menuOpen, cartOpen]);

  return (
    <>
      <header className={`header ${scrolled ? "scrolled" : ""}`}>
        <div className="header-container">
          <div onClick={toggleMenu} className="menu-toggle">
            {menuOpen ? <AiOutlineClose /> : <RxHamburgerMenu />}
          </div>

          <div className="logo">
            <Link href="/" className="site-logo">
              <span className="title">ANGEL</span>
              <span className="tag">Restaurant</span>
            </Link>
          </div>

          <div className="header-right">
            <div className="cart-icon" onClick={toggleCart}>
              <SlBasket className="cart" />
              {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
            </div>
          </div>
        </div>
      </header>

      {/* Hamburger Menu Overlay */}
      <div className={`overlay ${menuOpen ? "open" : ""}`}>
        <div className="overlay-content">
          <ul className="overlay-nav">
            {[
              { name: "Home", path: "/" },
              { name: "Menu", path: "/pages/menu" },
              { name: "Gallery", path: "/pages/gallery" },
              { name: "Blog", path: "/pages/blog" },
              { name: "Online Ordering", path: "/pages/order" },
              { name: "Locations", path: "/pages/locations" },
              { name: "Register", path: "/register" },
              { name: "Contact Us", path: "/pages/contact" },
              { name: "Log in", path: "/login" },
            ].map((item, index) => (
              <li key={index} onClick={toggleMenu}>
                <Link href={item.path}>{item.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Cart Overlay */}
      {cartOpen && <Cart onClose={toggleCart} />}
    </>
  );
};

export default Header;
