"use client";

import { useState } from "react";
import { useCart } from "@/components/cart/CartContext";
import { formatPrice } from "@/data/site-data";

export default function MenuItem({ item }) {
  const { change } = useCart();
  const [added, setAdded] = useState(false);

  const add = () => {
    change(item.name, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 900);
  };

  return (
    <div className="flex flex-col gap-2 border-b border-white/15 py-[22px]">
      <div className="flex items-baseline gap-2.5">
        <h3 className="font-am text-lg">{item.name}</h3>
        <span className="flex-1 border-b-2 border-dotted border-white/25" />
        <span className="whitespace-nowrap font-bold text-gold">{formatPrice(item.price)}</span>
      </div>

      <p className="text-sm opacity-70">{item.text}</p>

      {item.tags.map((tag) => (
        <span key={tag} className="self-start rounded-full border border-white/30 px-2.5 py-0.5 text-[0.68rem] font-bold">
          {tag}
        </span>
      ))}

      <button onClick={add} className="cursor-pointer self-start pt-1 text-sm font-bold text-gold">
        {added ? "Added ✓" : "Add to cart +"}
      </button>
    </div>
  );
}