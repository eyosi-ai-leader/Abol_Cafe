"use client";

import Reveal from "@/components/ui/Reveal";
import { useMenu } from "@/components/menu/MenuContext";

export default function DayNight() {
  const { showCategory } = useMenu();

  return (
    <section id="day">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">One house, two moods</p>
          <h2>
            From first cup to <em>last course.</em>
          </h2>
        </Reveal>

        <div className="mt-11 grid gap-4 min-[821px]:grid-cols-2">
          <Reveal className="flex">
            <div className="flex min-h-[380px] w-full flex-col justify-end rounded-[28px] bg-linear-to-br from-[#f7d79a] to-[#e39a52] p-11">
              <small className="font-bold uppercase tracking-[0.2em]">7:00 AM – 12:00 PM</small>
              <h3 className="my-2.5 text-[2.3rem]">Mornings</h3>
              <p>Jebena coffee, fresh bread, firfir and a quiet corner to start slow.</p>
              <a href="#menu" onClick={() => showCategory("Breakfast")} className="btn mt-5 self-start">
                Breakfast menu
              </a>
            </div>
          </Reveal>

          <Reveal className="flex">
            <div className="flex min-h-[380px] w-full flex-col justify-end rounded-[28px] bg-linear-to-br from-night-2 to-night p-11 text-cream">
              <small className="font-bold uppercase tracking-[0.2em]">6:00 PM – 11:00 PM</small>
              <h3 className="my-2.5 text-[2.3rem]">Evenings</h3>
              <p>Shekla tibs, doro wot, grilled fish, soft lights and good company.</p>
              <a
                href="#menu"
                onClick={() => showCategory("Dinner")}
                className="btn mt-5 self-start border-gold bg-gold text-night"
              >
                Dinner menu
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}