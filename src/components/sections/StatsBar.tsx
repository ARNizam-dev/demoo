import { Building2, Calendar, Clock, HardHat, Users } from "lucide-react";
import { STATS } from "@/data/content";

const statIconMap = {
  calendar: Calendar,
  "hard-hat": HardHat,
  clock: Clock,
  users: Users,
  building: Building2,
};

export function StatsBar() {
  return (
    <section
      aria-label="Key Statistics"
      className="border-b border-gray-100 bg-white"
    >
      <div className="mx-auto max-w-[1240px] px-6 py-7 lg:px-10">
        <div className="grid grid-cols-1 divide-y divide-gray-200 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5 lg:divide-x">
          {STATS.map((stat) => {
            const Icon = statIconMap[stat.icon];
            return (
              <div
                key={stat.label}
                className="flex items-center gap-3.5 py-4 sm:px-5 sm:py-3 lg:first:pl-0 lg:last:pr-0"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-navy">
                  <Icon className="h-7 w-7 stroke-[1.5]" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-heading text-[26px] font-bold leading-none text-navy xl:text-[28px]">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-muted">
                    {stat.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
