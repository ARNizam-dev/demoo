import {
  FACILITIES_SERVICES,
  MANPOWER_SERVICES,
} from "@/data/content";

const MARQUEE_ITEMS = [
  ...MANPOWER_SERVICES.map((s) => s.title),
  ...FACILITIES_SERVICES.map((s) => s.title),
];

export function SectorMarquee() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-label="Core Sectors"
      className="group relative overflow-hidden border-y border-navy/10 bg-navy py-3.5 text-white"
    >
      <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
        {items.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-8">
            <span className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-white/90 sm:text-[13px]">
              {label}
            </span>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-accent"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
