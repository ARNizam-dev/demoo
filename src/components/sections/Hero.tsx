"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type TouchEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { SITE_INFO } from "@/data/content";
import { useQuoteModal } from "@/components/ui/QuoteModal";
import { SafeImage } from "@/components/ui/SafeImage";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const HERO_CONTENT_SLIDES = [
  {
    id: "slide-newyear",
    eyebrow: "",
    line1: "",
    line2: "",
    subtitle: "",
    image: "/images/new-year-2027.jpg",
    imageAlt: "Happy New Year 2027",
    zoomDirection: "in" as const,
    tone: "dark" as const,
  },
  {
    id: "slide-1",
    eyebrow: "UAE Manpower & Facilities",
    line1: "Powering Industries with",
    line2: "Skilled Manpower.",
    subtitle:
      "Delivering reliable workforce and integrated facilities management across the UAE.",
    image: "/images/manpower.jpg",
    imageAlt: "Skilled technician grinding steel structure with sparks at night",
    zoomDirection: "in" as const,
    tone: "dark" as const,
  },
  {
    id: "slide-2",
    eyebrow: "Engineering & Technical Trades",
    line1: "Trade-Tested Talent",
    line2: "On Every Project Site.",
    subtitle:
      "Certified engineers, welders, HVAC technicians, and safety officers ready to deploy.",
    image: "/images/engineering_tech.jpg",
    imageAlt: "Certified welder working on industrial steel fabrication",
    zoomDirection: "out" as const,
    tone: "dark" as const,
  },
  {
    id: "slide-3",
    eyebrow: "Integrated Facilities Management",
    line1: "Complete Facility Support",
    line2: "Tailored For Your Business.",
    subtitle:
      "Commercial cleaning, hospitality staffing, security, and offshore support.",
    image: "/images/facility.jpg",
    imageAlt: "Modern commercial glass towers and cranes in Dubai",
    zoomDirection: "in" as const,
    tone: "light" as const,
  },
  {
    id: "slide-4",
    eyebrow: "Oil & Gas · Onshore & Offshore",
    line1: "Safety-Certified Crews",
    line2: "For Energy Operations.",
    subtitle:
      "6G welders, pipe fitters, and HSE officers supporting UAE energy facilities.",
    image: "/images/oil-gas.jpg",
    imageAlt: "Offshore oil and gas platform at sunset in the Arabian Gulf",
    zoomDirection: "out" as const,
    tone: "dark" as const,
  },
  {
    id: "slide-5",
    eyebrow: "Hospitality & Commercial Security",
    line1: "Dependable Staffing for",
    line2: "Hotels & Properties.",
    subtitle:
      "Front office, F&B teams, deep cleaning, and 24/7 commercial security personnel.",
    image: "/images/security.jpg",
    imageAlt:
      "Traditional UAE security guard standing before heritage fort with UAE flag",
    zoomDirection: "in" as const,
    tone: "dark" as const,
  },
  {
    id: "slide-6",
    eyebrow: "Rapid UAE Mobilization",
    line1: "100+ Projects Delivered",
    line2: "With Zero-Harm HSE.",
    subtitle:
      "MOHRE-compliant, ISO-certified workforce deployment across every Emirate.",
    image: "/images/rapid-uae.png",
    imageAlt: "Modern blue transit rail and skyscrapers in Dubai",
    zoomDirection: "out" as const,
    tone: "light" as const,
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
    }, 5000);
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
  const isLight = currentSlide.tone === "light";
  const isBanner = currentSlide.id === "slide-newyear";

  return (
    <section
      id="home"
      aria-label="Hero"
      style={isBanner ? { backgroundColor: "#002fb3" } : undefined}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-[#020917] pb-14 pt-24 text-white sm:pb-20 sm:pt-36 lg:justify-end lg:pb-24 lg:pt-48"
    >
      {/* Per-Slide Background Photo with Smooth Crossfade + Zoom In/Out */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <AnimatePresence mode="sync">
          <motion.div
            key={currentSlide.id}
            initial={
              prefersReduced
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    scale: isBanner ? 0.9 : currentSlide.zoomDirection === "in" ? 1 : 1.1, x: isBanner ? 80 : 0,
                  }
            }
            animate={
              prefersReduced
                ? { opacity: 1 }
                : {
                    opacity: 1,
                    scale: isBanner ? 1 : currentSlide.zoomDirection === "in" ? 1.1 : 1, x: 0,
                  }
            }
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.1, ease: EASE },
              x: { duration: 0.9, ease: EASE },
              scale: { duration: isBanner ? 2.5 : 6.5, ease: "easeOut" },
            }}
            className="absolute inset-0 will-change-transform"
          >
            <SafeImage
              src={currentSlide.image}
              alt={currentSlide.imageAlt}
              fill
              priority
              quality={95}
              sizes="100vw"
              className={isBanner ? "object-contain object-center lg:object-bottom" : "object-cover object-center brightness-[1.15] contrast-[1.04] saturate-[1.05]"}
            />
          </motion.div>
        </AnimatePresence>

        {/* Top gradient strictly behind Navbar (keeps logo & links crisp on all slides) */}
        <div
          className="absolute inset-0 z-[1]"
          style={{
            background:
              "linear-gradient(180deg, rgba(2, 9, 23, 0.88) 0%, rgba(6, 20, 64, 0.55) 16%, rgba(2, 9, 23, 0) 32%)",
          }}
        />

        {/* Soft dark-slide left readability wash only (NO white gradient on light slides!) */}
        {!isLight && !isBanner && (
          <div
            className="absolute inset-0 z-[1] transition-opacity duration-700"
            style={{
              background:
                "linear-gradient(90deg, rgba(2, 9, 23, 0.48) 0%, rgba(2, 9, 23, 0.18) 38%, rgba(2, 9, 23, 0) 65%)",
            }}
          />
        )}
      </div>

      {/* Main Content — 6 Concise Slides with Adaptive Light/Dark Text */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <div className={`min-h-[185px] sm:min-h-[210px] ${isBanner ? "invisible" : ""}`}>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id}
                initial={prefersReduced ? false : { opacity: 0, x: 32 }}
                animate={{ opacity: 1, x: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, x: -32 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <div
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 backdrop-blur-md transition-colors duration-300 ${
                    isLight
                      ? "border-navy/20 bg-white/80 text-navy"
                      : "border-[#7DD3FC]/30 bg-[#020917]/55 text-[#7DD3FC]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${
                      isLight ? "bg-[#0284C7]" : "bg-accent"
                    }`}
                  />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] sm:text-xs">
                    {currentSlide.eyebrow}
                  </span>
                </div>

                <h1
                  className={`mt-4 font-sans text-4xl font-bold leading-[1.08] tracking-tight transition-colors duration-300 sm:text-5xl lg:text-[58px] ${
                    isLight
                      ? "text-[#030D1C] drop-shadow-[0_1px_14px_rgba(255,255,255,0.85)]"
                      : "text-white drop-shadow-[0_2px_12px_rgba(2,9,23,0.65)]"
                  }`}
                >
                  <span className="block">{currentSlide.line1}</span>
                  <span
                    className={`block ${
                      isLight ? "text-[#0369A1]" : "text-[#7DD3FC]"
                    }`}
                  >
                    {currentSlide.line2}
                  </span>
                </h1>

                <p
                  className={`mt-4 max-w-lg text-sm leading-relaxed transition-colors duration-300 sm:text-base ${
                    isLight
                      ? "font-semibold text-[#061440] drop-shadow-[0_1px_12px_rgba(255,255,255,0.9)]"
                      : "text-white/90 drop-shadow-[0_1px_8px_rgba(2,9,23,0.75)]"
                  }`}
                >
                  {currentSlide.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* CTA Buttons (adapt smoothly to slide tone) */}
          <div className={`mt-6 flex flex-wrap items-center gap-3.5 sm:mt-7 ${isBanner ? "invisible" : ""}`}>
            <motion.button
              type="button"
              onClick={() => openQuoteModal()}
              whileHover={prefersReduced ? undefined : { y: -2 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              className={`group relative inline-flex h-12 items-center gap-3 overflow-hidden rounded-[4px] px-6 text-xs font-bold uppercase tracking-[0.1em] shadow-[0_12px_32px_rgba(0,0,0,0.22)] transition-colors duration-300 sm:h-13 sm:px-7 sm:text-[13px] ${
                isLight
                  ? "bg-[#061440] text-white hover:bg-[#0284C7]"
                  : "bg-white text-[#030D1C] hover:bg-[#7DD3FC]"
              }`}
            >
              <span>Request a Quotation</span>
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-[3px] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
                  isLight
                    ? "bg-white text-[#061440]"
                    : "bg-[#030D1C] text-white"
                }`}
              >
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </motion.button>

            <Link
              href={`${SITE_INFO.whatsappHref}?text=${encodeURIComponent(
                "Hello GTCGlobal, I would like to enquire about your manpower / facility management services."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`group inline-flex h-12 items-center gap-2.5 rounded-[4px] border px-5 text-xs font-semibold uppercase tracking-[0.08em] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 sm:h-13 sm:px-6 sm:text-[13px] ${
                isLight
                  ? "border-[#061440]/25 bg-white/80 text-[#061440] hover:border-emerald-600 hover:bg-emerald-50"
                  : "border-white/25 bg-[#020917]/40 text-white hover:border-emerald-400/70 hover:bg-emerald-500/20"
              }`}
            >
              <MessageCircle
                className={`h-4 w-4 transition-transform duration-200 group-hover:scale-110 ${
                  isLight ? "text-emerald-600" : "text-emerald-400"
                }`}
                aria-hidden="true"
              />
              <span>WhatsApp Enquiry</span>
            </Link>
          </div>

          {/* Sleek Glass Arrow Controls (no numbers, tone-adaptive) */}
          <div
            className={`${isBanner ? "lg:-translate-x-52" : ""} mt-8 inline-flex items-center gap-3 rounded-full border p-1.5 shadow-[0_10px_28px_rgba(2,9,23,0.25)] backdrop-blur-md transition-colors duration-300 ${
              isLight
                ? "border-[#061440]/15 bg-white/75"
                : "border-white/20 bg-[#030D1C]/55"
            }`}
          >
            <button
              type="button"
              onClick={() =>
                setSlideIndex(
                  (prev) =>
                    (prev - 1 + HERO_CONTENT_SLIDES.length) %
                    HERO_CONTENT_SLIDES.length
                )
              }
              aria-label="Previous slide"
              className={`group flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-200 ${
                isLight
                  ? "border-[#061440]/15 bg-[#061440]/10 text-[#061440] hover:border-[#061440] hover:bg-[#061440] hover:text-white"
                  : "border-white/15 bg-white/10 text-white hover:border-white hover:bg-white hover:text-[#030D1C]"
              }`}
            >
              <ArrowLeft
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
            </button>

            <div className="px-1">
              <div
                className={`h-[2px] w-16 overflow-hidden rounded-full ${
                  isLight ? "bg-[#061440]/15" : "bg-white/20"
                }`}
              >
                <motion.div
                  key={currentSlide.id}
                  initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: paused ? 0 : 5,
                    ease: "linear",
                  }}
                  style={{ transformOrigin: "left" }}
                  className={`h-full w-full bg-gradient-to-r ${
                    isLight
                      ? "from-[#061440] to-[#0284C7]"
                      : "from-[#7DD3FC] to-accent"
                  }`}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                setSlideIndex((prev) => (prev + 1) % HERO_CONTENT_SLIDES.length)
              }
              aria-label="Next slide"
              className={`group flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-200 ${
                isLight
                  ? "border-[#061440]/15 bg-[#061440]/10 text-[#061440] hover:border-[#061440] hover:bg-[#061440] hover:text-white"
                  : "border-white/15 bg-white/10 text-white hover:border-white hover:bg-white hover:text-[#030D1C]"
              }`}
            >
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
