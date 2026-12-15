"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Eye, Flag, Target } from "lucide-react";
import { ABOUT_CONTENT } from "@/data/content";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { useQuoteModal } from "@/components/ui/QuoteModal";
import { SafeImage } from "@/components/ui/SafeImage";
import { SectionLabel } from "@/components/ui/SectionLabel";

const pillarIconMap = {
  target: Target,
  eye: Eye,
  flag: Flag,
};

export function About() {
  const [activePillar, setActivePillar] = useState(0);
  const prefersReduced = useReducedMotion();
  const { openQuoteModal } = useQuoteModal();

  const currentPillar = ABOUT_CONTENT.pillars[activePillar];

  return (
    <section id="about" className="bg-white py-16 lg:py-20">
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
        <Reveal direction="left" className="lg:col-span-5">
          <div className="group relative mx-auto max-w-[480px] lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -bottom-3 -right-3 h-full w-full rounded-3xl border-2 border-navy/15 bg-surface transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1"
            />

            <div className="relative h-[300px] w-full overflow-hidden rounded-3xl bg-gray-200 shadow-[0_16px_44px_rgba(10,31,92,0.12)] ring-1 ring-navy/10 sm:h-[370px]">
              <SafeImage
                src={ABOUT_CONTENT.image}
                alt={ABOUT_CONTENT.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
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

              <button
                type="button"
                onClick={() => openQuoteModal()}
                className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-2xl border border-white/25 bg-navy/90 px-4 py-2.5 text-xs font-semibold text-white shadow-xl backdrop-blur-md transition-all hover:bg-navy-dark"
              >
                <span className="h-2 w-2 rounded-full bg-accent" />
                <span>Partner With Us</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal direction="right" delay={0.1} className="lg:col-span-7">
          <SectionLabel text={ABOUT_CONTENT.label} />

          <h2 className="mt-3 font-heading text-2xl font-bold leading-snug text-navy sm:text-3xl lg:text-[34px]">
            {ABOUT_CONTENT.heading}
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[15px]">
            {ABOUT_CONTENT.description}
          </p>

          {/* Interactive Pillar Selector */}
          <div
            role="tablist"
            aria-label="About GTCGlobal Pillars"
            className="mt-7 grid grid-cols-3 gap-2.5 sm:gap-3.5"
          >
            {ABOUT_CONTENT.pillars.map((pillar, idx) => {
              const Icon = pillarIconMap[pillar.icon];
              const isSelected = idx === activePillar;
              return (
                <button
                  key={pillar.title}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActivePillar(idx)}
                  className={`relative flex flex-col items-start rounded-2xl border p-3.5 text-left transition-all duration-200 sm:p-4 ${
                    isSelected
                      ? "border-navy bg-navy text-white shadow-card"
                      : "border-navy/10 bg-surface/60 text-navy hover:border-navy/25 hover:bg-white"
                  }`}
                >
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-xl transition-colors ${
                      isSelected
                        ? "bg-white/15 text-accent"
                        : "bg-white text-navy shadow-sm"
                    }`}
                  >
                    <Icon className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
                  </div>
                  <span className="mt-2.5 font-heading text-xs font-semibold sm:text-sm">
                    {pillar.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 min-h-[76px] rounded-2xl border border-navy/10 bg-surface/70 p-4 sm:p-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPillar.title}
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
              >
                <p className="text-[11px] font-semibold uppercase tracking-wider text-navy/60">
                  {currentPillar.title}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-text">
                  {currentPillar.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
