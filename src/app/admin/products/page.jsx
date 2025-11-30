"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getApiProducts } from "@/app/redux/features/user/productsSlice";

export default function ProductsAdminPage() {
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(getApiProducts());
  }, [dispatch]);

  if (loading) return <p>Loading products...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h1>Admin: Products</h1>
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Price</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>${item.newPrice}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
