"use client";

import { createContext, useState, useEffect, useContext } from "react";
import axios from "axios";
export const GlobalContext = createContext();
export const GlobalProvider = ({ children }) => {
  const [allData, setAllData] = useState([]);



  
  useEffect(() => {
    const fetchApi = async () => {
      try {
        const res = await axios.get(
          "https://6918bfa421a963594871144f.mockapi.io/products"
        );
        setAllData(res.data.slice(0, 8));
      } catch (err) {
        console.log(err);
      }
    };

    fetchApi();
  }, []);

  return (
    <GlobalContext.Provider value={{ allData }}>
      {children}
    </GlobalContext.Provider>
  );
};

export const useGlobalContext = () => useContext(GlobalContext);
