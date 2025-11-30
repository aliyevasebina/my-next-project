
"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
 import "./gallery.css"

export default function GalleryPage() {
  const [images, setImages] = useState([]);

  useEffect(() => {
    async function getData() {
      const res = await fetch(
        "https://6918bfa421a963594871144f.mockapi.io/products"
      );
      const data = await res.json();

     setImages(data.slice(0, 15));

    }

    getData();
  }, []);
  return (
    <>
      <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');
            
                * {
                    font-family: 'Poppins', sans-serif;
                }
            `}</style>
<div className="image-gallery-container">

      <div className="flex flex-wrap items-center justify-center mt-24 mb-24 gap-4  ">
        {images.map((item) => (
          <div
            key={item.id}
            className="relative group rounded-lg overflow-hidden  object-cover "
          >
            <Image
              width={300}
              height={200}
              unoptimized
              src={item.image}
              alt={item.name}
              className="size-56 object-cover object-top"
            />
            <div className="absolute inset-0 flex flex-col justify-end p-7 text-white bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300">
              <h1 className="text-xl font-medium">{item.name}</h1>
              <a
                href="#"
                className="flex items-center gap-1 text-sm text-white/70"
              >
                Show More
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 13 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M8.125 1.625H11.375V4.875"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M5.41602 7.58333L11.3743 1.625"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9.75 7.04167V10.2917C9.75 10.579 9.63586 10.8545 9.4327 11.0577C9.22953 11.2609 8.95398 11.375 8.66667 11.375H2.70833C2.42102 11.375 2.14547 11.2609 1.9423 11.0577C1.73914 10.8545 1.625 10.579 1.625 10.2917V4.33333C1.625 4.04602 1.73914 3.77047 1.9423 3.5673C2.14547 3.36414 2.42102 3.25 2.70833 3.25H5.95833"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </div>
        ))}

       
      </div>
</div>
    </>
  );
}
