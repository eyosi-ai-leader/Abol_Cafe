"use client";

import { useCart } from "@/components/cart/CartContext";
import { SITE } from "@/data/site-data";

const link = "rounded-full px-5 py-2.5 text-sm font-bold";

export default function MobileBar() {
  const { setOpen } = useCart();

  return (
    <div className="fixed bottom-[calc(14px+env(safe-area-inset-bottom,0px))] left-1/2 z-[55] flex -translate-x-1/2 gap-1 rounded-full bg-espresso p-1.5 text-cream shadow-2xl">
      <a href={`tel:${SITE.phone.replace(/[^+\d]/g, "")}`} className={link}>Call</a>
      <a href={`https://maps.google.com/?q=${encodeURIComponent(SITE.address)}`} target="_blank" rel="noopener" className={link}>Map</a>
      <a href="#menu" className={link}>Menu</a>
      <button onClick={() => setOpen(true)} className={`${link} cursor-pointer bg-terra`}>Cart</button>
    </div>
  );
}