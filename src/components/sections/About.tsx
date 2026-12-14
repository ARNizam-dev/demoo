import { Eye, Flag, Target } from "lucide-react";
import { ABOUT_CONTENT } from "@/data/content";
import { SafeImage } from "@/components/ui/SafeImage";
import { SectionLabel } from "@/components/ui/SectionLabel";

const pillarIconMap = {
  target: Target,
  eye: Eye,
  flag: Flag,
};

export function About() {
  return (
    <section id="about" className="bg-white py-16 lg:py-20">
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-[480px] lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -bottom-3 -right-3 h-full w-full rounded-3xl border-2 border-navy/15 bg-surface"
            />

            <div className="relative h-[300px] w-full overflow-hidden rounded-3xl bg-gray-200 shadow-[0_16px_44px_rgba(10,31,92,0.12)] ring-1 ring-navy/10 sm:h-[360px]">
              <SafeImage
                src={ABOUT_CONTENT.image}
                alt={ABOUT_CONTENT.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />

              <svg
                aria-hidden="true"
                viewBox="0 0 150 230"
                preserveAspectRatio="none"
                className="pointer-events-none absolute left-0 top-0 h-[60%] w-[32%]"
              >
                <polygon points="0,0 142,0 0,224" fill="#1E40AF" opacity="0.45" />
                <polygon points="0,0 120,0 0,192" fill="#0A1F5C" />
              </svg>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <SectionLabel text={ABOUT_CONTENT.label} />

          <h2 className="mt-3 font-heading text-2xl font-bold leading-snug text-navy sm:text-3xl lg:text-[34px]">
            {ABOUT_CONTENT.heading}
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[15px]">
            {ABOUT_CONTENT.description}
          </p>

          <div className="mt-8 grid grid-cols-1 divide-y divide-gray-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {ABOUT_CONTENT.pillars.map((pillar, index) => {
              const Icon = pillarIconMap[pillar.icon];
              return (
                <div
                  key={pillar.title}
                  className={`py-4 sm:py-0 ${
                    index === 0
                      ? "sm:pr-5"
                      : index === 1
                        ? "sm:px-5"
                        : "sm:pl-5"
                  }`}
                >
                  <Icon
                    className="h-7 w-7 text-navy stroke-[1.5]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-3 font-heading text-sm font-semibold text-navy">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
