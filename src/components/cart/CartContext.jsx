"use client";

import { createContext, useContext, useState, useSyncExternalStore } from "react";
import { MENU, PROMO_CODES } from "@/data/site-data";

const KEY = "abol-cart";
const listeners = new Set();

const read = () => localStorage.getItem(KEY) ?? "{}";

function write(cart) {
  localStorage.setItem(KEY, JSON.stringify(cart));
  listeners.forEach((listener) => listener());
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const raw = useSyncExternalStore(subscribe, read, () => "{}");
  const [isOpen, setOpen] = useState(false);
  const [code, setCode] = useState("");
  const cart = JSON.parse(raw);

  const lines = MENU.filter((i) => cart[i.name]).map((i) => ({ ...i, qty: cart[i.name] }));
  const count = lines.reduce((sum, l) => sum + l.qty, 0);
  const subtotal = lines.reduce((sum, l) => sum + l.price * l.qty, 0);
  const discount = subtotal * (PROMO_CODES[code] ?? 0);
  const total = subtotal - discount;

  const change = (name, delta) => {
    const next = { ...cart, [name]: (cart[name] ?? 0) + delta };
    if (next[name] < 1) delete next[name];
    write(next);
  };

  const applyCode = (value) => {
    const key = value.trim().toUpperCase();
    const valid = key in PROMO_CODES;
    setCode(valid ? key : "");
    return valid;
  };

  return (
    <CartContext.Provider
      value={{ lines, count, discount, total, code, applyCode, change, isOpen, setOpen }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);