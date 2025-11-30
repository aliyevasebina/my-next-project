"use client";
import React, { useState } from "react";
import { useAdmin } from "@/context/AdminContext";

export default function Products() {
  const { products, addProduct, deleteProduct } = useAdmin();
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const handleAdd = () => {
    if (!name || !price) return;
    addProduct({ name, price: Number(price) });
    setName(""); setPrice("");
  };

  return (
    <div>
      <h1>Products</h1>
      <div style={{ marginBottom: "20px" }}>
        <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
        <input placeholder="Price" value={price} onChange={e => setPrice(e.target.value)} />
        <button onClick={handleAdd}>Add Product</button>
      </div>
      <ul>
        {products.map(p => (
          <li key={p.id}>
            {p.name} - ${p.price} 
            <button onClick={() => deleteProduct(p.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
