"use client";

import { useEffect, useRef, useState } from "react";
import { Building2, Calendar, Clock, HardHat, Users } from "lucide-react";
import { STATS } from "@/data/content";

const statIconMap = {
  calendar: Calendar,
  "hard-hat": HardHat,
  clock: Clock,
  users: Users,
  building: Building2,
};

function parseStatValue(raw: string): { target: number; suffix: string } {
  const match = raw.match(/^(\d+)(.*)$/);
  if (!match) return { target: 0, suffix: raw };
  return { target: Number(match[1]), suffix: match[2] };
}

function CountUpValue({
  value,
  active,
}: {
  value: string;
  active: boolean;
}) {
  const { target, suffix } = parseStatValue(value);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || target === 0) {
      setDisplay(target);
      return;
    }

    const duration = 1100;
    let startTime: number | null = null;
    let frameId = 0;

    const step = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(target * eased));

      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [active, target]);

  return (
    <>
      {active ? display : 0}
      {suffix}
    </>
  );
}

export function StatsBar() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasAnimated(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Key Statistics"
      className="border-b border-gray-100 bg-white"
    >
      <div className="mx-auto max-w-[1240px] px-4 py-5 sm:px-6 lg:px-10 lg:py-7">
        <div className="grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-3 lg:grid-cols-5 lg:gap-0 lg:divide-x lg:divide-gray-200">
          {STATS.map((stat, index) => {
            const Icon = statIconMap[stat.icon];
            const isLast = index === STATS.length - 1;
            return (
              <div
                key={stat.label}
                className={`flex items-center gap-2.5 rounded-xl border border-gray-100 bg-surface/60 p-3 sm:gap-3.5 sm:p-3.5 lg:rounded-none lg:border-0 lg:bg-transparent lg:px-5 lg:py-3 lg:first:pl-0 lg:last:pr-0 ${
                  isLast
                    ? "col-span-2 justify-center sm:col-span-1 sm:justify-start"
                    : ""
                }`}
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-navy shadow-sm sm:h-11 sm:w-11 lg:bg-transparent lg:shadow-none">
                  <Icon
                    className="h-5 w-5 stroke-[1.5] sm:h-6 sm:w-6 lg:h-7 lg:w-7"
                    aria-hidden="true"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-heading text-xl font-bold leading-none text-navy tabular-nums sm:text-[26px] xl:text-[28px]">
                    <CountUpValue value={stat.value} active={hasAnimated} />
                  </p>
                  <p className="mt-1 text-[11px] font-medium leading-tight text-muted sm:text-xs">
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
