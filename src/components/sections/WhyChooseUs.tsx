import { Handshake, Layers, ShieldCheck, Users } from "lucide-react";
import {
  WHY_CHOOSE_US_HEADER,
  WHY_CHOOSE_US_ITEMS,
} from "@/data/content";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";
import { SectionLabel } from "@/components/ui/SectionLabel";

const whyIconMap = {
  "shield-check": ShieldCheck,
  users: Users,
  layers: Layers,
  handshake: Handshake,
};

export function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="bg-white py-16 lg:py-20">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-8 px-6 lg:flex-row lg:items-center lg:gap-10 lg:px-10">
        <Reveal direction="left" className="shrink-0 lg:w-[270px]">
          <SectionLabel text={WHY_CHOOSE_US_HEADER.label} />
          <h2 className="mt-3 font-heading text-2xl font-bold leading-snug text-navy sm:text-[28px]">
            {WHY_CHOOSE_US_HEADER.heading}
          </h2>
          <p className="mt-3 text-xs leading-relaxed text-muted sm:text-sm">
            Committed to compliance, rapid mobilization, and zero-harm site
            delivery across the UAE.
          </p>
        </Reveal>

        <StaggerGrid className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_US_ITEMS.map((item) => {
            const Icon = whyIconMap[item.icon];
            return (
              <StaggerItem
                key={item.title}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-b from-surface/80 to-white p-6 shadow-subtle transition-all duration-300 hover:-translate-y-1.5 hover:shadow-subtle-2"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-navy via-[#0284C7] to-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-white shadow-sm transition-colors duration-300 group-hover:bg-[#0284C7]">
                  <Icon className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-heading text-base font-bold text-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {item.description}
                </p>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
