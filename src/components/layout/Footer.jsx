"use client";

import { SITE } from "@/data/site-data";

export default function Footer() {
  const subscribe = (e) => {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email");
    window.location.href = `mailto:${SITE.email}?subject=Subscribe&body=${encodeURIComponent(`Please add me: ${email}`)}`;
  };

  return (
    <footer className="bg-espresso pt-16 pb-8 text-cream">
      <div className="wrap">
        <div className="flex flex-wrap justify-between gap-8">
          <div>
            <p className="font-serif text-3xl">Abol<span className="text-terra">.</span> Café &amp; Kitchen</p>
            <p className="mt-2 opacity-60">Coffee by morning, kitchen by night.</p>
          </div>
          <div>
            <b>Explore</b>
            <p className="grid opacity-70"><a href="#menu">Menu</a><a href="#story">Story</a><a href="#reserve">Reserve</a></p>
          </div>
          <div>
            <b>Follow</b>
            <p className="grid opacity-70"><span>Instagram</span><span>Facebook</span><span>TikTok</span></p>
          </div>
        </div>
        <form onSubmit={subscribe} className="mt-6 flex flex-wrap gap-2">
          <input type="email" name="email" required placeholder="Email for specials & events" className="w-full max-w-[280px] rounded-[14px] border border-white/20 bg-white/10 px-3.5 py-3" />
          <button className="btn border-terra bg-terra">Subscribe</button>
        </form>
        <small className="mt-9 block opacity-55">© 2026 Abol Café &amp; Kitchen</small>
      </div>
    </footer>
  );
}