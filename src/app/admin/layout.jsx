"use client";

import Sidebar from "@/Components/admin/Sidebar";
import { Provider } from "react-redux";
import { store } from "@/app/redux/app/store";

export default function AdminLayout({ children }) {
  return (
    <Provider store={store}>
      <div style={{ display: "flex", minHeight: "100vh" }}>
        <Sidebar />
        <main style={{ flex: 1, padding: "20px" }}>{children}</main>
      </div>
    </Provider>
  );
}
