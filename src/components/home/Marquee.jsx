import { MARQUEE_ITEMS } from "@/data/site-data";

export default function Marquee() {
  return (
    <div
      aria-hidden="true"
      className="mt-12 overflow-hidden border-y border-espresso/15 bg-cream-2 py-[18px]"
    >
      <div className="flex w-max animate-marquee gap-12 whitespace-nowrap font-serif text-2xl italic motion-reduce:animate-none">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
          <span key={i}>
            {item}
            <span className="ml-12 not-italic text-terra">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}