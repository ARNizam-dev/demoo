"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type MouseEvent, type TouchEvent } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import {
  Anchor,
  ArrowUpRight,
  Building2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Cog,
  Fuel,
  MessageCircle,
  Shield,
  Utensils,
  Zap,
} from "lucide-react";
import { SITE_INFO } from "@/data/content";
import { useQuoteModal } from "@/components/ui/QuoteModal";
import { SafeImage } from "@/components/ui/SafeImage";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const HERO_SLIDES = [
  {
    id: "manpower",
    tag: "OIL & GAS · MECHANICAL · ELECTRICAL · CIVIL",
    highlight: "Powering Industries",
    restTitle: "with Skilled Manpower & Integrated Facility Solutions.",
    subtitle:
      "Delivering reliable workforce, technical expertise and integrated facilities management solutions across the UAE.",
    image: "/images/hero-worker.jpg",
    imageAlt: "Skilled industrial engineer overlooking UAE facility",
  },
  {
    id: "mechanical",
    tag: "ENGINEERS · WELDERS · HVAC · PIPE FITTERS",
    highlight: "Trade-Tested Talent",
    restTitle: "for Complex Industrial & MEP Operations.",
    subtitle:
      "Mobilizing Mechanical, Electrical, and Civil Engineers alongside certified technicians and safety officers across the Emirates.",
    image: "/images/service-mechanical.jpg",
    imageAlt: "Mechanical technician inspecting industrial piping",
  },
  {
    id: "facilities",
    tag: "CLEANING · HOSPITALITY · SECURITY · MAINTENANCE",
    highlight: "Complete Facility",
    restTitle: "Management Tailored to Your Business.",
    subtitle:
      "From commercial deep cleaning and hotel staffing to 24/7 security and building maintenance under one trusted partner.",
    image: "/images/service-hospitality.jpg",
    imageAlt: "Hospitality and facility management team in Dubai",
  },
  {
    id: "offshore",
    tag: "ONSHORE & OFFSHORE OIL & GAS SUPPORT",
    highlight: "Trusted Onshore",
    restTitle: "& Offshore Workforce Deployment.",
    subtitle:
      "Safety-certified manpower, camp management, and technical support engineered for demanding energy environments.",
    image: "/images/service-offshore.jpg",
    imageAlt: "Offshore oil and gas facility operations",
  },
];

const HERO_SECTORS = [
  { label: "Oil & Gas", icon: Fuel, href: "/services/oil-gas" },
  { label: "Civil & Infra", icon: Building2, href: "/services/civil-construction" },
  { label: "Mechanical", icon: Cog, href: "/services/mechanical" },
  { label: "Electrical", icon: Zap, href: "/services/electrical" },
  { label: "Hospitality", icon: Utensils, href: "/services/hospitality-services" },
  { label: "Security", icon: Shield, href: "/services/security-services" },
  { label: "Offshore", icon: Anchor, href: "/services/onshore-offshore-facilities" },
];

export function Hero() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const prefersReduced = useReducedMotion();
  const { openQuoteModal } = useQuoteModal();

  // Interactive cursor spotlight
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(45);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });
  const spotlightBg = useMotionTemplate`radial-gradient(520px circle at ${smoothX}% ${smoothY}%, rgba(43, 165, 247, 0.16), transparent 70%)`;

  useEffect(() => {
    if (paused || prefersReduced) return;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused, prefersReduced]);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(((e.clientX - rect.left) / rect.width) * 100);
    mouseY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  const prevSlide = () =>
    setSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () =>
    setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);

  const handleTouchStart = (e: TouchEvent<HTMLElement>) => {
    touchStartX.current = e.touches[0].clientX;
    setPaused(true);
  };

  const handleTouchEnd = (e: TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
    touchStartX.current = null;
    setPaused(false);
  };

  const currentSlide = HERO_SLIDES[slideIndex];
  const mobileMarqueeItems = [...HERO_SECTORS, ...HERO_SECTORS];

  return (
    <section
      id="home"
      aria-label="Hero"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#030D1C] pt-20 text-white sm:pt-28"
    >
      {/* Animated Full-Bleed Slide Background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <AnimatePresence mode="sync">
          <motion.div
            key={currentSlide.id}
            initial={prefersReduced ? false : { opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            transition={{ duration: 1.1, ease: EASE }}
            className="absolute inset-0"
          >
            <SafeImage
              src={currentSlide.image}
              alt={currentSlide.imageAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center opacity-40 saturate-75 contrast-110"
            />
          </motion.div>
        </AnimatePresence>

        {/* Deep oceanic midnight-blue vignette & gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#030D1C]/85 via-[#04142B]/55 to-[#030D1C]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#030D1C]/85 via-transparent to-[#030D1C]/85" />
      </div>

      {/* Interactive cursor-following spotlight */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlightBg }}
          className="pointer-events-none absolute inset-0 z-[1] hidden sm:block"
        />
      )}

      {/* Desktop Left/Right Slide Arrows */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous slide"
        className="absolute left-5 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/75 backdrop-blur-md transition-all hover:border-[#2BA5F7]/60 hover:bg-white/15 hover:text-white lg:flex"
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute right-5 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/75 backdrop-blur-md transition-all hover:border-[#2BA5F7]/60 hover:bg-white/15 hover:text-white lg:flex"
      >
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>

      {/* Centered Hero Copy */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-5xl flex-col items-center px-5 py-8 text-center sm:px-12 sm:py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="flex flex-col items-center"
          >
            <p className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7DD3FC] backdrop-blur-sm sm:text-xs sm:tracking-[0.2em]">
              {currentSlide.tag}
            </p>

            <h1 className="mt-5 font-heading text-[30px] font-bold leading-[1.15] tracking-tight sm:text-5xl lg:text-[54px] lg:leading-[1.1]">
              <span className="bg-gradient-to-r from-[#2BA5F7] via-[#7DD3FC] to-[#2BA5F7] bg-[length:200%_auto] bg-clip-text text-transparent">
                {currentSlide.highlight}
              </span>{" "}
              <span className="text-white">{currentSlide.restTitle}</span>
            </h1>

            <p className="mt-4 max-w-xl text-[13px] leading-relaxed text-white/75 sm:mt-5 sm:max-w-2xl sm:text-base sm:leading-relaxed">
              {currentSlide.subtitle}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Primary Request Quotation + WhatsApp Enquiry CTAs */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5 sm:mt-8">
          <motion.button
            type="button"
            onClick={() => openQuoteModal()}
            whileHover={prefersReduced ? undefined : { scale: 1.03, y: -2 }}
            whileTap={prefersReduced ? undefined : { scale: 0.98 }}
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#FFD21E] px-6 py-3.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#051024] shadow-[0_0_28px_rgba(255,210,30,0.3)] transition-shadow duration-200 hover:bg-[#ffe055] hover:shadow-[0_0_44px_rgba(255,210,30,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD21E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#030D1C] sm:px-7 sm:text-xs"
          >
            {!prefersReduced && (
              <motion.span
                aria-hidden="true"
                animate={{ x: ["-120%", "220%"] }}
                transition={{
                  duration: 3.2,
                  repeat: Infinity,
                  repeatDelay: 2.5,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-20 bg-gradient-to-r from-transparent via-white/45 to-transparent"
              />
            )}
            <span className="relative z-10">Request a Quotation</span>
            <ArrowUpRight
              className="relative z-10 h-4 w-4 stroke-[2.25] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </motion.button>

          <Link
            href={`${SITE_INFO.whatsappHref}?text=${encodeURIComponent(
              "Hello GTCGlobal, I would like to enquire about your manpower / facility management services."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-6 py-3.5 text-[11px] font-bold uppercase tracking-[0.12em] text-emerald-300 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400/70 hover:bg-emerald-500/25 hover:text-white sm:px-7 sm:text-xs"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp Enquiry</span>
          </Link>
        </div>

        {/* Slide Indicator Dots + Mobile Arrow Controls */}
        <div className="mt-7 flex items-center gap-3">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 backdrop-blur-sm transition-colors hover:border-[#2BA5F7]/60 hover:text-white lg:hidden"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <div
            role="tablist"
            aria-label="Hero Slides"
            className="flex items-center gap-2"
          >
            {HERO_SLIDES.map((s, idx) => {
              const active = idx === slideIndex;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Slide ${idx + 1}: ${s.highlight}`}
                  onClick={() => setSlideIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    active
                      ? "w-7 bg-[#FFD21E]"
                      : "w-2 bg-white/30 hover:bg-white/60"
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 backdrop-blur-sm transition-colors hover:border-[#2BA5F7]/60 hover:text-white lg:hidden"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Explore Scroll Link */}
        <a
          href="#services"
          aria-label="Scroll to services"
          className="mt-5 inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-white/45 transition-colors hover:text-white/80"
        >
          <span>Explore</span>
          <motion.span
            animate={prefersReduced ? undefined : { y: [0, 4, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
          </motion.span>
        </a>
      </div>

      {/* Bottom Trust & Sector Strip */}
      <div className="relative z-10 border-t border-white/10 bg-[#030D1C]/70 backdrop-blur-md">
        <div className="flex flex-col gap-3 py-4 lg:hidden">
          <p className="px-5 text-center text-[11px] tracking-wide text-white/65">
            Trusted across{" "}
            <span className="font-semibold text-white">100+ projects</span>{" "}
            from infrastructure to energy
          </p>
          <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <div className="flex w-max animate-marquee items-center gap-3 whitespace-nowrap px-4">
              {mobileMarqueeItems.map((sector, idx) => {
                const Icon = sector.icon;
                return (
                  <Link
                    key={`${sector.label}-${idx}`}
                    href={sector.href}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-medium text-white/85 transition-colors hover:border-[#2BA5F7]/50 hover:text-white"
                  >
                    <Icon
                      className="h-3.5 w-3.5 text-[#2BA5F7]"
                      aria-hidden="true"
                    />
                    <span>{sector.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mx-auto hidden max-w-[1240px] items-center justify-between gap-6 px-10 py-5 lg:flex">
          <p className="shrink-0 text-xs leading-snug text-white/65">
            Trusted across{" "}
            <span className="font-semibold text-white">100+ projects</span>
            <br />
            from infrastructure to energy:
          </p>

          <div className="flex items-center gap-7 xl:gap-9">
            {HERO_SECTORS.map((sector) => {
              const Icon = sector.icon;
              return (
                <Link
                  key={sector.label}
                  href={sector.href}
                  className="group inline-flex items-center gap-2 text-white/70 transition-colors hover:text-white"
                >
                  <Icon
                    className="h-4 w-4 text-[#2BA5F7] transition-transform duration-200 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <span className="font-heading text-sm font-semibold tracking-wide">
                    {sector.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
