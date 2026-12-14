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
      <div className="mx-auto max-w-[1240px] px-6 py-7 lg:px-10">
        <div className="grid grid-cols-1 divide-y divide-gray-200 sm:grid-cols-2 sm:gap-5 sm:divide-y-0 md:grid-cols-3 lg:grid-cols-5 lg:gap-0 lg:divide-x">
          {STATS.map((stat) => {
            const Icon = statIconMap[stat.icon];
            return (
              <div
                key={stat.label}
                className="flex items-center gap-3.5 py-4 sm:py-2 lg:px-5 lg:py-3 lg:first:pl-0 lg:last:pr-0"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-navy">
                  <Icon className="h-7 w-7 stroke-[1.5]" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-heading text-[26px] font-bold leading-none text-navy tabular-nums xl:text-[28px]">
                    <CountUpValue value={stat.value} active={hasAnimated} />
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
