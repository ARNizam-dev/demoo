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
        </Reveal>

        <StaggerGrid className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_US_ITEMS.map((item) => {
            const Icon = whyIconMap[item.icon];
            return (
              <StaggerItem
                key={item.title}
                className="group rounded-2xl border border-navy/10 bg-surface/60 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-navy/25 hover:bg-white hover:shadow-card"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-navy shadow-sm transition-colors duration-200 group-hover:bg-navy group-hover:text-white">
                  <Icon className="h-5 w-5 stroke-[1.6]" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-heading text-sm font-semibold text-navy">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">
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
