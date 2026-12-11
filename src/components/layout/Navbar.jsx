import { NAV_LINKS } from "@/data/site-data";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-espresso/10 bg-cream/85 backdrop-blur-md">
      <div className="wrap flex h-[70px] items-center justify-between">
        <a href="#top" className="font-serif text-[1.4rem] font-semibold">
          Abol<span className="text-terra">.</span> Café &amp; Kitchen
        </a>

        <ul className="hidden gap-7 text-sm font-medium min-[1100px]:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="hover:text-terra">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="#reserve" className="btn" style={{ padding: "10px 22px" }}>
          Reserve
        </a>
      </div>
    </nav>
  );
}