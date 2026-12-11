"use client";

import { useCart } from "./CartContext";

export default function CartButton() {
  const { count, setOpen } = useCart();

  return (
    <button
      onClick={() => setOpen(true)}
      className="cursor-pointer rounded-full border-[1.5px] border-espresso px-4 py-2 text-sm font-bold"
    >
      Cart <b className="ml-1 rounded-full bg-terra px-2 text-xs text-white">{count}</b>
    </button>
  );
}