import React from "react";
import "./Footer.css";
import Link from "next/link";
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { SiTripadvisor } from "react-icons/si";
// "use client"
const Footer = () => {
  return (
    <footer>
     <div className="footer-container">

        <div className="logo">
          <Link href="/" className="site-logo">
            <span className="title">ANGEL</span>
            <span className="tag">Restaurant</span>
          </Link>
        <div className="footer-content">
          <p>Via Monte Napoleone 10 20121 Milan, Italy</p>
          <p className="telephone">+39 02 98765432</p>
          <span>Open until 22:00</span>
        </div>
      <div className="footer-social">

          <Link href="/" className="social">
            <FaFacebookF />
          </Link>
              <Link href="/" className="social">
         <FaInstagram />
          </Link>
              <Link href="/" className="social">
            <SiTripadvisor />
          </Link>
      </div>

{/* 
            <FaInstagram />
            <SiTripadvisor /> */}
         
       
        
        </div>
     </div>
      
    </footer>
  );
};

export default Footer;
