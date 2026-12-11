import { SITE } from "@/data/site-data";

export const formClass = "grid gap-3 rounded-[28px] bg-white p-8 text-espresso shadow-xl shadow-espresso/5";
export const labelClass = "grid gap-1.5 text-xs font-bold uppercase tracking-wider text-espresso/70";
export const fieldClass = "w-full rounded-[14px] border-[1.5px] border-espresso/15 bg-cream px-3.5 py-3 text-base font-medium normal-case tracking-normal text-espresso";

export const openWhatsApp = (lines) =>
  window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");