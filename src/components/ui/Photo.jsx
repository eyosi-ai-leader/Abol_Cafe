const TONES = {
  a: "radial-gradient(circle at 30% 20%, #d98a4a, #6b3a1c 70%)",
  b: "radial-gradient(circle at 70% 30%, #e8c27a, #9a5b22 70%)",
  c: "radial-gradient(circle at 40% 40%, #2c5a4f, #10231f 75%)",
  d: "radial-gradient(circle at 60% 30%, #c4513f, #5a1a14 75%)",
  e: "radial-gradient(circle at 30% 60%, #8aa37a, #344a2c 75%)",
};

export default function Photo({ tone = "a", label, className = "" }) {
  return (
    <div
      className={`relative flex items-end overflow-hidden p-[18px] text-xs font-bold uppercase tracking-wider text-white ${className}`}
      style={{ background: TONES[tone] }}
    >
      <div className="absolute inset-0 bg-linear-to-t from-black/45 to-transparent to-55%" />
      <span className="relative">{label}</span>
    </div>
  );
}