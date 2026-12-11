"use client";

import { createContext, useContext, useState } from "react";

const MenuContext = createContext(null);

export function MenuProvider({ children }) {
  const [category, setCategory] = useState("Coffee");
  const [query, setQuery] = useState("");

  const showCategory = (name) => {
    setCategory(name);
    setQuery("");
  };

  return (
    <MenuContext.Provider value={{ category, query, setQuery, showCategory }}>
      {children}
    </MenuContext.Provider>
  );
}

export const useMenu = () => useContext(MenuContext);