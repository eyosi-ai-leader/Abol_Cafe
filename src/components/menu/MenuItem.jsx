export default function MenuItem({ item }) {
  return (
    <div className="flex flex-col gap-2 border-b border-white/15 py-[22px]">
      <div className="flex items-baseline gap-2.5">
        <h3 className="font-am text-lg">{item.name}</h3>
        <span className="flex-1 border-b-2 border-dotted border-white/25" />
        <span className="whitespace-nowrap font-bold text-gold">{item.price} ETB</span>
      </div>

      <p className="text-sm opacity-70">{item.text}</p>

      <div className="flex gap-2">
        {item.tags.map((tag) => (
          <span key={tag} className="rounded-full border border-white/30 px-2.5 py-0.5 text-[0.68rem] font-bold">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}