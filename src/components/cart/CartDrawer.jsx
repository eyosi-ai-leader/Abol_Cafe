"use client";

import { useState } from "react";
import { SITE, formatPrice } from "@/data/site-data";
import { useCart } from "./CartContext";

const INFO = { "Dine-in": "Table number", Pickup: "Pickup time", Delivery: "Delivery address" };
const field = "w-full rounded-[14px] border-[1.5px] border-espresso/15 bg-white px-3.5 py-3";

export default function CartDrawer() {
  const { lines, discount, total, code, applyCode, change, isOpen, setOpen } = useCart();
  const [promo, setPromo] = useState("");
  const [type, setType] = useState("Pickup");
  const [info, setInfo] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const send = () => {
    if (!lines.length) return setError("Your cart is empty.");
    if (!name.trim() || !info.trim()) return setError(`Add your name and ${INFO[type].toLowerCase()}.`);
    setError("");

    const message = [
      "New order",
      ...lines.map((l) => `${l.qty} x ${l.name} — ${formatPrice(l.price * l.qty)}`),
      code && `Promo: ${code}`,
      `Total: ${formatPrice(total)}`,
      `${type}: ${info}`,
      `Name: ${name}`,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  };

  return (
    <>
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-[60] bg-black/40 transition-opacity ${isOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />

      <aside
        inert={!isOpen}
        className={`fixed top-0 right-0 z-[80] flex h-full w-full max-w-[420px] flex-col overflow-y-auto bg-cream p-6 shadow-2xl transition-transform duration-300 ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between">
          <h3 className="text-2xl">Your order</h3>
          <button onClick={() => setOpen(false)} aria-label="Close" className="cursor-pointer text-2xl">✕</button>
        </div>

        <div className="flex-1 py-4">
          {!lines.length && <p className="opacity-60">Your cart is empty. Add something tasty.</p>}

          {lines.map((l) => (
            <div key={l.name} className="flex items-center justify-between gap-2.5 border-b border-espresso/10 py-3 text-sm">
              <span className="flex-1 font-am">{l.name}</span>
              <span className="flex items-center gap-2">
                <button onClick={() => change(l.name, -1)} aria-label={`Remove one ${l.name}`} className="size-7 cursor-pointer rounded-full border border-espresso">−</button>
                {l.qty}
                <button onClick={() => change(l.name, 1)} aria-label={`Add one ${l.name}`} className="size-7 cursor-pointer rounded-full border border-espresso">+</button>
              </span>
              <b>{formatPrice(l.price * l.qty)}</b>
            </div>
          ))}
        </div>

        <div className="grid gap-2.5">
          <div className="flex gap-2">
            <input value={promo} onChange={(e) => setPromo(e.target.value)} placeholder="Promo code" className={field} />
            <button
              onClick={() => setError(applyCode(promo) ? "" : "Invalid promo code.")}
              className="btn btn-ghost"
              style={{ padding: "8px 18px" }}
            >
              Apply
            </button>
          </div>

          <select value={type} onChange={(e) => { setType(e.target.value); setInfo(""); }} className={field}>
            {Object.keys(INFO).map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>

          <input value={info} onChange={(e) => setInfo(e.target.value)} placeholder={INFO[type]} className={field} />
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className={field} />

          <div className="flex justify-between text-lg font-bold">
            <span>{discount ? `Total (−${formatPrice(discount)})` : "Total"}</span>
            <span>{formatPrice(total)}</span>
          </div>

          {error && <p role="alert" className="text-sm text-berbere">{error}</p>}

          <button onClick={send} className="btn justify-center">Send order on WhatsApp →</button>
        </div>
      </aside>
    </>
  );
}