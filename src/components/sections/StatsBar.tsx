"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { STATS } from "@/data/content";

const STAT_DESCRIPTIONS: Record<string, string> = {
  "Years of Experience": "Proven industrial & facility delivery across the UAE.",
  "Finished Projects": "Successfully mobilized & delivered on schedule.",
  "Ongoing Projects": "Active workforce & site operations across Emirates.",
  "Skilled Professionals": "Trade-tested engineers, technicians & safety staff.",
  "Core Business Divisions": "Manpower Solutions & Facilities Management.",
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
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });

  const rawY = useTransform(scrollYProgress, [0, 1], [16, -64]);
  const smoothY = useSpring(rawY, { stiffness: 140, damping: 24 });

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
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Key Statistics"
      className="relative z-20 bg-surface py-10 sm:py-12"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
        <motion.div
          style={prefersReduced ? undefined : { y: smoothY }}
          initial={prefersReduced ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.45 }}
          className="border border-navy/10 bg-white px-6 py-9 text-text shadow-[0_24px_60px_rgba(3,13,28,0.12)] sm:px-10 sm:py-11 lg:px-12"
        >
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-3 lg:grid-cols-5 lg:gap-x-8">
            {STATS.map((stat, index) => {
              const isLast = index === STATS.length - 1;
              return (
                <motion.div
                  key={stat.label}
                  initial={prefersReduced ? false : { opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    type: "spring",
                    stiffness: 210,
                    damping: 20,
                    delay: index * 0.07,
                  }}
                  className={`group flex flex-col ${
                    isLast
                      ? "col-span-2 items-center text-center md:col-span-1 md:items-start md:text-left"
                      : "items-start"
                  }`}
                >
                  <p className="font-sans text-3xl font-bold leading-none tracking-tight text-navy-dark tabular-nums sm:text-[42px]">
                    <CountUpValue value={stat.value} active={hasAnimated} />
                  </p>

                  {/* Short Accent Bar */}
                  <span
                    aria-hidden="true"
                    className="mt-3.5 h-[3px] w-11 bg-[#0284C7] transition-all duration-300 group-hover:w-16 group-hover:bg-accent"
                  />

                  <h3 className="mt-4 font-sans text-sm font-bold text-navy sm:text-base">
                    {stat.label}
                  </h3>

                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {STAT_DESCRIPTIONS[stat.label] ?? ""}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
