import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";
import { STATS } from "@/data/page-content";

export default function Story() {
  return (
    <section id="story">
      <div className="wrap grid items-center gap-14 min-[821px]:grid-cols-2">
        <Reveal>
          <Photo tone="a" label="Our roastery" className="min-h-[300px] rounded-[28px] rounded-tr-[200px] min-[821px]:min-h-[480px]" />
        </Reveal>
        <Reveal>
          <p className="eyebrow">Our story</p>
          <h2>Rooted in <em>heritage,</em> served with care.</h2>
          <p className="mt-5 max-w-[480px] opacity-85">
            We started with one roaster and a simple idea: coffee and food belong at the same table.
            Today we roast, bake and cook in-house, so everything you taste is made a few steps from where you sit.
          </p>
          <div className="mt-8 flex gap-9">
            {STATS.map(([value, label]) => (
              <div key={label}>
                <b className="block font-serif text-[2.6rem] leading-none text-terra">{value}</b>
                <small className="opacity-70">{label}</small>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}