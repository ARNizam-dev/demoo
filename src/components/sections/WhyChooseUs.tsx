import { Handshake, Layers, ShieldCheck, Users } from "lucide-react";
import {
  WHY_CHOOSE_US_HEADER,
  WHY_CHOOSE_US_ITEMS,
} from "@/data/content";
import { SectionLabel } from "@/components/ui/SectionLabel";

const whyIconMap = {
  "shield-check": ShieldCheck,
  users: Users,
  layers: Layers,
  handshake: Handshake,
};

export function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="bg-white py-14 lg:py-16">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-8 px-6 lg:flex-row lg:items-center lg:gap-10 lg:px-10">
        <div className="shrink-0 lg:w-[270px]">
          <SectionLabel text={WHY_CHOOSE_US_HEADER.label} />
          <h2 className="mt-3 font-heading text-2xl font-bold leading-snug text-navy sm:text-[26px]">
            {WHY_CHOOSE_US_HEADER.heading}
          </h2>
        </div>

        <div className="grid flex-1 grid-cols-1 divide-y divide-gray-200 sm:grid-cols-2 sm:gap-6 sm:divide-y-0 lg:grid-cols-4 lg:gap-0 lg:divide-x">
          {WHY_CHOOSE_US_ITEMS.map((item, index) => {
            const Icon = whyIconMap[item.icon];
            return (
              <div
                key={item.title}
                className={`py-4 sm:py-2 lg:px-5 lg:py-1 ${
                  index === 0 ? "lg:pl-0" : ""
                } ${index === WHY_CHOOSE_US_ITEMS.length - 1 ? "lg:pr-0" : ""}`}
              >
                <Icon
                  className="h-7 w-7 text-navy stroke-[1.5]"
                  aria-hidden="true"
                />
                <h3 className="mt-3 font-heading text-sm font-semibold text-navy">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
