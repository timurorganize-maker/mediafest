import { Marquee } from "@/components/ui/Marquee";

const items = ["СНИМИ ИНТЕРВЬЮ", "СОЗДАЙ ДИЗАЙН", "ПОЙМАЙ КАДР", "ЗАПУСТИ ПРОЕКТ"];

export function MarqueeStrip() {
  return (
    <div className="relative border-y border-white/10 py-8">
      <Marquee items={items} />
    </div>
  );
}
