interface SectionLabelProps {
  text: string;
  centered?: boolean;
  light?: boolean;
}

export function SectionLabel({
  text,
  centered = false,
  light = false,
}: SectionLabelProps) {
  return (
    <div
      className={`flex items-center gap-3 ${centered ? "justify-center" : ""}`}
    >
      <span
        className={`text-[11px] font-semibold uppercase tracking-[0.18em] ${
          light ? "text-white/90" : "text-navy"
        }`}
      >
        {text}
      </span>
      <span
        aria-hidden="true"
        className={`h-[1px] w-10 ${light ? "bg-white/45" : "bg-navy/35"}`}
      />
    </div>
  );
}
