import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";
import OpenStatus from "./OpenStatus";
import Marquee from "./Marquee";

export default function Hero() {
  return (
    <header id="top" className="pt-[70px] pb-10">
      <div className="wrap grid items-center gap-12 min-[821px]:grid-cols-[1.15fr_.85fr]">
        <Reveal>
          <OpenStatus />
          <h1>
            Coffee by <em>morning,</em> kitchen by <em>night.</em>
          </h1>
          <p className="mt-6 mb-8 max-w-[480px] text-lg opacity-85">
            Single-origin coffee, a bakery that opens at sunrise and a full
            Ethiopian kitchen — one table, all day long.
          </p>
          <p className="font-am -mt-3.5 mb-7 opacity-70">ጠዋት ቡና፣ ማታ ማዕድ</p>
          <div className="flex flex-wrap gap-3">
            <a href="#menu" className="btn">See the menu →</a>
            <a href="#reserve" className="btn btn-ghost">Reserve a table</a>
          </div>
        </Reveal>

        <Reveal className="grid grid-cols-2 gap-3.5">
          <Photo
            tone="a"
            label="Pour-over bar"
            className="row-span-2 min-h-[260px] rounded-t-[200px] rounded-b-[28px] min-[821px]:min-h-[420px]"
          />
          <Photo tone="c" label="Dining room" className="min-h-40 rounded-[28px]" />
          <Photo tone="b" label="Fresh bakery" className="min-h-40 rounded-[28px]" />
        </Reveal>
      </div>

      <Marquee />
    </header>
  );
}