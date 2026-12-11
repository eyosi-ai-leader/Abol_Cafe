"use client";

import { MENU, MENU_CATEGORIES } from "@/data/site-data";
import MenuItem from "./MenuItem";
import { useMenu } from "./MenuContext";

export default function Menu() {
  const { category, query, setQuery, showCategory } = useMenu();
  const search = query.trim().toLowerCase();

  const items = MENU.filter((item) =>
    search
      ? `${item.name} ${item.text} ${item.tags.join(" ")}`.toLowerCase().includes(search)
      : item.category === category
  );

  return (
    <section id="menu" className="bg-night text-cream [&_em]:text-gold">
      <div className="wrap">
        <p className="eyebrow text-gold">The Menu</p>
        <h2>
          Made today, <em>every day.</em>
        </h2>

        <div className="mt-9 mb-7 flex flex-wrap gap-2.5">
          {MENU_CATEGORIES.map((name) => (
            <button
              key={name}
              onClick={() => showCategory(name)}
              className={`cursor-pointer rounded-full border px-5 py-2.5 text-sm font-semibold ${
                !search && name === category ? "border-gold bg-gold text-night" : "border-white/30"
              }`}
            >
              {name}
            </button>
          ))}

          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search the menu…"
            aria-label="Search the menu"
            className="min-w-[180px] rounded-full border border-white/30 px-4 py-2.5 min-[821px]:ml-auto"
          />
        </div>

        <div className="grid gap-x-12 min-[821px]:grid-cols-2">
          {items.length ? (
            items.map((item) => <MenuItem key={item.name} item={item} />)
          ) : (
            <p>Nothing matches “{query}”.</p>
          )}
        </div>
      </div>
    </section>
  );
}