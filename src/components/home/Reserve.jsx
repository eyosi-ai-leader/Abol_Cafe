"use client";

import { fieldClass, formClass, labelClass, openWhatsApp } from "@/components/ui/form";
import { SITE } from "@/data/site-data";

const SELECTS = [
  ["time", "Time", ["Dinner (6–9)", "Breakfast (8–11)", "Lunch (12–3)"]],
  ["guests", "Guests", ["3–4", "1–2", "5–8", "9+"]],
  ["occasion", "Occasion", ["Just a meal", "Birthday", "Business"]],
];

export default function Reserve() {
  const submit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    openWhatsApp(["Reservation request", `Name: ${f.get("name")}`, `Date: ${f.get("date")}`, ...SELECTS.map(([key, label]) => `${label}: ${f.get(key)}`)]);
  };

  return (
    <section id="reserve" className="bg-cream-2">
      <div className="wrap grid gap-12 min-[821px]:grid-cols-2">
        <div>
          <p className="eyebrow">Reservations</p>
          <h2>Save your <em>seat.</em></h2>
          <p className="mt-5 max-w-[420px] opacity-85">Tell us when you&apos;re coming. Your request opens in WhatsApp so we can confirm right away.</p>
          <div id="visit" className="mt-8 grid gap-2">
            <p className="flex justify-between border-b border-dashed border-espresso/20 pb-2"><span>Mon – Fri</span><b>7:00 AM – 10:00 PM</b></p>
            <p className="flex justify-between border-b border-dashed border-espresso/20 pb-2"><span>Sat – Sun</span><b>8:00 AM – 11:00 PM</b></p>
            <p>📍 {SITE.address}</p>
            <p>📞 {SITE.phone}</p>
            <p>✉️ {SITE.email}</p>
            <iframe title="Map" loading="lazy" className="mt-3 h-[220px] w-full rounded-[20px]" src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.address)}&output=embed`} />
          </div>
        </div>

        <form onSubmit={submit} className={`${formClass} self-start`}>
          <label className={labelClass}>Name<input name="name" required placeholder="Your name" className={fieldClass} /></label>
          <label className={labelClass}>Date<input type="date" name="date" required className={fieldClass} /></label>
          {SELECTS.map(([key, label, options]) => (
            <label key={key} className={labelClass}>{label}
              <select name={key} className={fieldClass}>
                {options.map((o) => <option key={o}>{o}</option>)}
              </select>
            </label>
          ))}
          <button className="btn justify-center">Request on WhatsApp →</button>
        </form>
      </div>
    </section>
  );
}