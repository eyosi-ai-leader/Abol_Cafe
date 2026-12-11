"use client";

import { fieldClass, formClass, labelClass, openWhatsApp } from "@/components/ui/form";

export default function Events() {
  const submit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    openWhatsApp(["Event inquiry", `Name: ${f.get("name")}`, `Type: ${f.get("type")}`, `Date: ${f.get("date")}`, `Guests: ${f.get("guests")}`, f.get("details")]);
  };

  return (
    <section id="events" className="bg-cream-2">
      <div className="wrap grid gap-12 min-[821px]:grid-cols-2">
        <div>
          <p className="eyebrow">Events &amp; catering</p>
          <h2>Bring us to <em>your occasion.</em></h2>
          <p className="mt-5 opacity-85">Private dining, weddings, office lunches and coffee-ceremony experiences — at our space or yours.</p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {["Weddings", "Corporate lunches", "Birthdays", "Coffee ceremony", "Live music Fri"].map((t) => (
              <span key={t} className="rounded-full border border-espresso px-4 py-1.5 text-sm">{t}</span>
            ))}
          </div>
        </div>

        <form onSubmit={submit} className={formClass}>
          <label className={labelClass}>Name<input name="name" required className={fieldClass} /></label>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className={labelClass}>Event
              <select name="type" className={fieldClass}>
                <option>Private dining</option><option>Corporate catering</option><option>Wedding</option><option>Coffee ceremony</option>
              </select>
            </label>
            <label className={labelClass}>Date<input type="date" name="date" className={fieldClass} /></label>
          </div>
          <label className={labelClass}>Guests<input type="number" name="guests" min="1" defaultValue="20" className={fieldClass} /></label>
          <label className={labelClass}>Details<textarea name="details" rows="3" placeholder="Menu wishes, venue, budget…" className={fieldClass} /></label>
          <button className="btn justify-center">Send inquiry →</button>
        </form>
      </div>
    </section>
  );
}