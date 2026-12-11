import Photo from "@/components/ui/Photo";
import { GALLERY } from "@/data/page-content";

export default function Gallery() {
  return (
    <section id="gallery" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <p className="eyebrow">Gallery</p>
        <h2>A day in <em>pictures.</em></h2>
        <div className="mt-10 grid auto-rows-[150px] grid-cols-2 gap-3.5 min-[821px]:auto-rows-[190px] min-[821px]:grid-cols-4">
          {GALLERY.map(([tone, label], i) => (
            <Photo
              key={label}
              tone={tone}
              label={label}
              className={`rounded-[28px] ${i === 0 ? "col-span-2 row-span-2" : ""} ${i === 3 ? "col-span-2" : ""}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}