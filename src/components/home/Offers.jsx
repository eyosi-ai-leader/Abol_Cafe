"use client";

import { useCart } from "@/components/cart/CartContext";
import Reveal from "@/components/ui/Reveal";
import { OFFERS } from "@/data/page-content";

export default function Offers() {
  const { applyCode, setOpen } = useCart();

  const apply = (code) => {
    applyCode(code);
    setOpen(true);
  };

  return (
    <section id="offers" style={{ paddingBottom: 0 }}>
      <div className="wrap">
        <p className="eyebrow">Offers</p>
        <h2>Good food, <em>better value.</em></h2>
        <div className="mt-9 grid gap-4 min-[821px]:grid-cols-3">
          {OFFERS.map((o) => (
            <Reveal key={o.title} className="flex">
              <div className="w-full rounded-[28px] border-2 border-dashed border-terra bg-white p-[30px]">
                <p className="eyebrow">{o.when}</p>
                <h3 className="mb-2 text-2xl">{o.title}</h3>
                <p>{o.text}</p>
                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  {o.code ? (
                    <>
                      <span className="rounded-lg bg-cream-2 px-3.5 py-2 text-sm font-bold tracking-widest">{o.code}</span>
                      <button onClick={() => apply(o.code)} className="btn btn-ghost" style={{ padding: "8px 18px" }}>Apply to cart</button>
                    </>
                  ) : (
                    <a href="#reserve" className="btn btn-ghost" style={{ padding: "8px 18px" }}>Book a table</a>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}