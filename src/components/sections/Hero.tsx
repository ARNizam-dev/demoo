"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type TouchEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { SITE_INFO } from "@/data/content";
import { useQuoteModal } from "@/components/ui/QuoteModal";
import { SafeImage } from "@/components/ui/SafeImage";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const HERO_CONTENT_SLIDES = [
  {
    id: "slide-1",
    eyebrow: "UAE Manpower & Facilities",
    line1: "Powering Industries with",
    line2: "Skilled Manpower.",
    subtitle:
      "Delivering reliable workforce and integrated facilities management across the UAE.",
  },
  {
    id: "slide-2",
    eyebrow: "Engineering & Technical Trades",
    line1: "Trade-Tested Talent",
    line2: "On Every Project Site.",
    subtitle:
      "Certified engineers, welders, HVAC technicians, and safety officers ready to deploy.",
  },
  {
    id: "slide-3",
    eyebrow: "Integrated Facilities Management",
    line1: "Complete Facility Support",
    line2: "Tailored For Your Business.",
    subtitle:
      "Commercial cleaning, hospitality staffing, security, and offshore support.",
  },
  {
    id: "slide-4",
    eyebrow: "Oil & Gas · Onshore & Offshore",
    line1: "Safety-Certified Crews",
    line2: "For Energy Operations.",
    subtitle:
      "6G welders, pipe fitters, and HSE officers supporting UAE energy facilities.",
  },
  {
    id: "slide-5",
    eyebrow: "Hospitality & Commercial Security",
    line1: "Dependable Staffing for",
    line2: "Hotels & Properties.",
    subtitle:
      "Front office, F&B teams, deep cleaning, and 24/7 commercial security personnel.",
  },
  {
    id: "slide-6",
    eyebrow: "Rapid UAE Mobilization",
    line1: "100+ Projects Delivered",
    line2: "With Zero-Harm HSE.",
    subtitle:
      "MOHRE-compliant, ISO-certified workforce deployment across every Emirate.",
  },
];

export function Hero() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const prefersReduced = useReducedMotion();
  const { openQuoteModal } = useQuoteModal();

  useEffect(() => {
    if (paused || prefersReduced) return;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_CONTENT_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused, prefersReduced]);

  const handleTouchStart = (e: TouchEvent<HTMLElement>) => {
    touchStartX.current = e.touches[0].clientX;
    setPaused(true);
  };

  const handleTouchEnd = (e: TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        setSlideIndex((prev) => (prev + 1) % HERO_CONTENT_SLIDES.length);
      } else {
        setSlideIndex(
          (prev) =>
            (prev - 1 + HERO_CONTENT_SLIDES.length) %
            HERO_CONTENT_SLIDES.length
        );
      }
    }
    touchStartX.current = null;
    setPaused(false);
  };

  const currentSlide = HERO_CONTENT_SLIDES[slideIndex];

  return (
    <section
      id="home"
      aria-label="Hero"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-[#020917] pb-14 pt-24 text-white sm:pb-20 sm:pt-36 lg:justify-end lg:pb-24 lg:pt-48"
    >
      {/* Static Full-Bleed Industrial Photo */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <SafeImage
          src="/images/hero-worker.jpg"
          alt="GTCGlobal industrial engineer working on UAE site"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Tight Top-Only Dark Navy Gradient (fades out by 38%) */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(2, 9, 23, 0.88) 0%, rgba(6, 20, 64, 0.52) 16%, rgba(10, 31, 92, 0.14) 30%, rgba(2, 9, 23, 0) 38%)",
          }}
        />
        {/* Mobile readability scrim + light desktop left scrim */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#020917]/65 via-[#020917]/45 to-[#020917]/25 sm:from-[#020917]/30 sm:via-transparent sm:to-transparent" />
      </div>

      {/* Main Content — 3 Concise Content-Only Slides */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <div className="min-h-[185px] sm:min-h-[210px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id}
                initial={prefersReduced ? false : { opacity: 0, x: 32 }}
                animate={{ opacity: 1, x: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, x: -32 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <div className="relative inline-flex items-center">
                  <span
                    aria-hidden="true"
                    className="absolute -left-2 top-0 h-6 w-8 -skew-x-12 bg-[#0284C7]/75"
                  />
                  <span className="relative z-10 text-xs font-semibold uppercase tracking-[0.14em] text-[#7DD3FC] sm:text-[13px]">
                    {currentSlide.eyebrow}
                  </span>
                </div>

                <h1 className="mt-4 font-sans text-4xl font-bold leading-[1.08] tracking-tight text-white drop-shadow-[0_2px_12px_rgba(2,9,23,0.65)] sm:text-5xl lg:text-[58px]">
                  <span className="block">{currentSlide.line1}</span>
                  <span className="block text-[#7DD3FC]">
                    {currentSlide.line2}
                  </span>
                </h1>

                <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/90 drop-shadow-[0_1px_8px_rgba(2,9,23,0.75)] sm:text-base sm:text-white/85">
                  {currentSlide.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* CTA Buttons */}
          <div className="mt-6 flex flex-wrap items-center gap-3.5 sm:mt-7">
            <motion.button
              type="button"
              onClick={() => openQuoteModal()}
              whileHover={prefersReduced ? undefined : { y: -2 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              className="group relative inline-flex h-12 items-center gap-3 overflow-hidden rounded-[4px] bg-white px-6 text-xs font-bold uppercase tracking-[0.1em] text-[#030D1C] shadow-[0_12px_32px_rgba(0,0,0,0.35)] transition-colors duration-200 hover:bg-[#7DD3FC] sm:h-13 sm:px-7 sm:text-[13px]"
            >
              <span>Request a Quotation</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-[3px] bg-[#030D1C] text-white transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </motion.button>

            <Link
              href={`${SITE_INFO.whatsappHref}?text=${encodeURIComponent(
                "Hello GTCGlobal, I would like to enquire about your manpower / facility management services."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-12 items-center gap-2.5 rounded-[4px] border border-white/25 bg-white/[0.06] px-5 text-xs font-semibold uppercase tracking-[0.08em] text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400/70 hover:bg-emerald-500/15 sm:h-13 sm:px-6 sm:text-[13px]"
            >
              <MessageCircle
                className="h-4 w-4 text-emerald-400 transition-transform duration-200 group-hover:scale-110"
                aria-hidden="true"
              />
              <span>WhatsApp Enquiry</span>
            </Link>
          </div>

          {/* Minimal Slide Dots */}
          <div
            role="tablist"
            aria-label="Hero Content Slides"
            className="mt-7 flex items-center gap-2"
          >
            {HERO_CONTENT_SLIDES.map((s, idx) => {
              const active = idx === slideIndex;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Slide ${idx + 1}`}
                  onClick={() => setSlideIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    active
                      ? "w-7 bg-[#7DD3FC]"
                      : "w-2 bg-white/35 hover:bg-white/65"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
