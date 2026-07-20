export function Marquee({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) {
  const doubled = [...items, ...items];

  return (
    <div className={`relative overflow-hidden ${className ?? ""}`}>
      <div className="marquee-track flex w-max items-center gap-8 whitespace-nowrap">
        {doubled.map((item, i) => (
          <div key={i} className="flex items-center gap-8">
            <span className="text-4xl sm:text-6xl font-extrabold tracking-tight text-outline">
              {item}
            </span>
            <span className="h-2.5 w-2.5 rounded-full bg-white/60" aria-hidden />
          </div>
        ))}
      </div>
    </div>
  );
}
