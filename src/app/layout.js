"use client";

import "./globals.css";
import Header from "@/Components/header/header";
import Footer from "@/Components/footer/footer";
import { CartProvider } from "@/context/CartContext";
import { GlobalProvider } from "@/Context/contextApiGlobal";
import { Provider } from "react-redux";
import { store } from "@/app/redux/app/store";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
       
        <Provider store={store} >
     <GlobalProvider>
        <CartProvider>

          <Header />
          {children}
          <Footer />
        </CartProvider>
     </GlobalProvider>
        </Provider>

      
        

      </body>
    </html>
  );
}
