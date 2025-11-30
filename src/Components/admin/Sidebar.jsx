"use client";

import Link from "next/link";

export default function Sidebar() {
  return (
    <div style={{
      width: "200px",
      background: "#222",
      color: "#fff",
      padding: "20px",
      minHeight: "100vh"
    }}>
      <h2>Admin Panel</h2>
      <nav>
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li><Link href="/admin/products" style={{ color: "#fff" }}>Products</Link></li>
          <li><Link href="/admin/orders" style={{ color: "#fff" }}>Orders</Link></li>
        </ul>
      </nav>
    </div>
  );
}
