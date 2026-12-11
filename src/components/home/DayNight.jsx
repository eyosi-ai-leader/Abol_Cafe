"use client";

import Reveal from "@/components/ui/Reveal";
import { useMenu } from "@/components/menu/MenuContext";

const CARDS = [
  {
    time: "7:00 AM – 4:00 PM",
    title: "The Café",
    text: "Espresso, V60 pour-overs, cold brew and warm pastries. Bring a laptop, meet a friend, take beans home.",
    tags: ["Wi-Fi", "Takeaway", "Roastery shop"],
    category: "Coffee",
    button: "Coffee menu",
    card: "bg-linear-to-br from-[#f7d79a] to-[#e39a52]",
    link: "btn-ghost",
  },
  {
    time: "5:00 PM – 10:00 PM",
    title: "The Kitchen",
    text: "Slow-cooked wot, sizzling tibs and generous sharing platters. Lights low, tables full.",
    tags: ["Reservations", "Events", "Catering"],
    category: "Mains",
    button: "Dinner menu",
    card: "bg-linear-to-br from-night-2 to-night text-cream",
    link: "border-gold bg-gold text-night",
  },
];

export default function DayNight() {
  const { showCategory } = useMenu();

  return (
    <section id="day">
      <div className="wrap">
        <p className="eyebrow">One roof · Two moods</p>
        <Reveal>
          <h2>
            The same door opens to <em>two</em> experiences.
          </h2>
        </Reveal>

        <div className="mt-11 grid gap-4 min-[821px]:grid-cols-2">
          {CARDS.map((c) => (
            <Reveal key={c.title} className="flex">
              <article className={`flex min-h-[340px] w-full flex-col justify-between rounded-[28px] px-[38px] py-11 ${c.card}`}>
                <div>
                  <p className="text-sm font-bold tracking-widest">{c.time}</p>
                  <h3 className="my-3 text-[2.3rem]">{c.title}</h3>
                  <p>{c.text}</p>
                  <ul className="my-5 flex flex-wrap gap-2">
                    {c.tags.map((tag) => (
                      <li key={tag} className="rounded-full border border-current px-3.5 py-1 text-xs opacity-85">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
                <a href="#menu" onClick={() => showCategory(c.category)} className={`btn self-start ${c.link}`}>
                  {c.button}
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}