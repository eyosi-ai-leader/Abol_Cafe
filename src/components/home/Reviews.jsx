import { REVIEWS } from "@/data/page-content";

export default function Reviews() {
  return (
    <section id="reviews">
      <div className="wrap">
        <p className="eyebrow">Guests love it</p>
        <h2>Kind words from <em>our tables.</em></h2>
        <div className="mt-9 grid gap-4 min-[821px]:grid-cols-3">
          {REVIEWS.map(([text, name]) => (
            <div key={name} className="rounded-[28px] bg-cream-2 p-7">
              <span className="tracking-[3px] text-terra">★★★★★</span>
              <p className="my-3">{text}</p>
              <b>{name}</b>
            </div>
          ))}
        </div>
        <a href="https://maps.google.com" target="_blank" rel="noopener" className="btn btn-ghost mt-6">Leave a Google review ↗</a>
      </div>
    </section>
  );
}