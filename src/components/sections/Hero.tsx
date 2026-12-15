"use client";

import Link from "next/link";
import type { MouseEvent } from "react";
import {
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
  Cog,
  Fuel,
  Shield,
  Utensils,
  Zap,
} from "lucide-react";
import { useQuoteModal } from "@/components/ui/QuoteModal";
import { SafeImage } from "@/components/ui/SafeImage";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const HERO_SECTORS = [
  { label: "Oil & Gas", icon: Fuel, href: "#manpower-solutions" },
  { label: "Civil & Infra", icon: Building2, href: "#manpower-solutions" },
  { label: "Mechanical", icon: Cog, href: "#manpower-solutions" },
  { label: "Electrical", icon: Zap, href: "#manpower-solutions" },
  { label: "Hospitality", icon: Utensils, href: "#facilities-management" },
  { label: "Security", icon: Shield, href: "#facilities-management" },
  { label: "Offshore", icon: Anchor, href: "#facilities-management" },
];

const PARTICLES = [
  { left: "12%", top: "24%", size: 3, duration: 9, delay: 0 },
  { left: "24%", top: "68%", size: 2, duration: 11, delay: 1.5 },
  { left: "38%", top: "32%", size: 4, duration: 13, delay: 0.8 },
  { left: "54%", top: "74%", size: 2.5, duration: 10, delay: 2.2 },
  { left: "67%", top: "22%", size: 3, duration: 12, delay: 0.4 },
  { left: "78%", top: "58%", size: 2, duration: 9.5, delay: 1.8 },
  { left: "88%", top: "34%", size: 3.5, duration: 14, delay: 1.1 },
  { left: "18%", top: "48%", size: 2, duration: 11.5, delay: 2.6 },
];

export function Hero() {
  const prefersReduced = useReducedMotion();
  const { openQuoteModal } = useQuoteModal();

  // Interactive cursor spotlight
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(45);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });
  const spotlightBg = useMotionTemplate`radial-gradient(520px circle at ${smoothX}% ${smoothY}%, rgba(43, 165, 247, 0.16), transparent 70%)`;

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(((e.clientX - rect.left) / rect.width) * 100);
    mouseY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  const mobileMarqueeItems = [...HERO_SECTORS, ...HERO_SECTORS];

  return (
    <section
      id="home"
      aria-label="Hero"
      onMouseMove={handleMouseMove}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#030D1C] pt-20 text-white sm:pt-28"
    >
      {/* Full-bleed atmospheric background with slow Ken Burns drift */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <motion.div
          animate={
            prefersReduced
              ? undefined
              : { scale: [1, 1.07, 1], x: [0, -10, 0] }
          }
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <SafeImage
            src="/images/hero-worker.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-30 saturate-50 contrast-110"
          />
        </motion.div>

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

      {/* Drifting ambient glow orbs */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : {
                x: [-20, 30, -20],
                y: [-15, 25, -15],
                opacity: [0.22, 0.36, 0.22],
              }
        }
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-[#2BA5F7]/20 blur-[90px] sm:h-96 sm:w-96 sm:blur-[110px]"
      />
      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : {
                x: [25, -25, 25],
                y: [20, -20, 20],
                opacity: [0.16, 0.28, 0.16],
              }
        }
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-20 bottom-1/4 h-80 w-80 rounded-full bg-[#1D4ED8]/25 blur-[100px] sm:h-[420px] sm:w-[420px] sm:blur-[120px]"
      />

      {/* Subtle sweeping oceanic light rays */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : { opacity: [0.18, 0.45, 0.18], x: [-12, 12, -12] }
        }
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute right-[14%] top-0 h-[72%] w-16 -skew-x-12 bg-gradient-to-b from-sky-300/15 via-sky-400/5 to-transparent blur-xl"
      />
      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : { opacity: [0.12, 0.35, 0.12], x: [10, -10, 10] }
        }
        transition={{
          duration: 12,
          delay: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute left-[18%] top-0 h-[60%] w-12 skew-x-12 bg-gradient-to-b from-sky-200/10 via-sky-400/5 to-transparent blur-xl"
      />

      {/* Floating ambient particles */}
      {!prefersReduced && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2] overflow-hidden"
        >
          {PARTICLES.map((p, idx) => (
            <motion.span
              key={idx}
              style={{
                left: p.left,
                top: p.top,
                width: p.size,
                height: p.size,
              }}
              animate={{
                y: [0, -32, 0],
                x: [0, 8, -6, 0],
                opacity: [0.15, 0.65, 0.15],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute rounded-full bg-sky-300/70 shadow-[0_0_8px_rgba(56,189,248,0.6)]"
            />
          ))}
        </div>
      )}

      {/* Centered Hero Copy */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-4xl flex-col items-center px-5 py-8 text-center sm:px-6 sm:py-16">
        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="text-[10px] font-medium uppercase tracking-[0.16em] text-white/55 sm:text-xs sm:tracking-[0.2em]"
        >
          <span className="sm:hidden">
            {"{ MANPOWER · FACILITIES · UAE }"}
          </span>
          <span className="hidden sm:inline">
            {"{ MANPOWER SOLUTIONS }  ·  { FACILITIES MANAGEMENT }  ·  { UAE OPERATIONS }"}
          </span>
        </motion.p>

        <motion.h1
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08, ease: EASE }}
          className="mt-4 font-heading text-[34px] font-bold leading-[1.12] tracking-tight sm:mt-5 sm:text-6xl lg:text-[64px] lg:leading-[1.08]"
        >
          <span className="block bg-gradient-to-r from-[#2BA5F7] via-[#7DD3FC] to-[#2BA5F7] bg-[length:200%_auto] bg-clip-text text-transparent animate-pulse [animation-duration:4s]">
            Skilled Workforce
          </span>
          <span className="mt-1 block text-white">At Your Fingertips</span>
        </motion.h1>

        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.18, ease: EASE }}
          className="mt-4 max-w-md text-[13px] leading-relaxed text-white/75 sm:mt-6 sm:max-w-xl sm:text-base sm:leading-relaxed"
        >
          A fully guided manpower supply and facilities management partner in
          the UAE: Higher operational reliability with lower overhead.
        </motion.p>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 14, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.26, ease: EASE }}
          className="mt-7 sm:mt-9"
        >
          <motion.button
            type="button"
            onClick={() => openQuoteModal()}
            whileHover={prefersReduced ? undefined : { scale: 1.03, y: -2 }}
            whileTap={prefersReduced ? undefined : { scale: 0.98 }}
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#FFD21E] px-6 py-3 text-[11px] font-bold uppercase tracking-[0.12em] text-[#051024] shadow-[0_0_28px_rgba(255,210,30,0.28)] transition-shadow duration-200 hover:bg-[#ffe055] hover:shadow-[0_0_44px_rgba(255,210,30,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD21E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#030D1C] sm:px-7 sm:py-3.5 sm:text-xs"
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
            <span className="relative z-10">Schedule a Call</span>
            <ArrowUpRight
              className="relative z-10 h-4 w-4 stroke-[2.25] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </motion.button>
        </motion.div>

        {/* Subtle animated scroll indicator */}
        <motion.a
          href="#services"
          aria-label="Scroll to services"
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-7 inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-white/40 transition-colors hover:text-white/75 sm:mt-10"
        >
          <span>Explore</span>
          <motion.span
            animate={prefersReduced ? undefined : { y: [0, 4, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
          </motion.span>
        </motion.a>
      </div>

      {/* Bottom Trust & Sector Strip */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.35, ease: EASE }}
        className="relative z-10 border-t border-white/10 bg-[#030D1C]/65 backdrop-blur-md"
      >
        {/* Mobile: clean single-line marquee strip with fade edges */}
        <div className="flex flex-col gap-3 py-4 lg:hidden">
          <p className="px-5 text-center text-[11px] tracking-wide text-white/55">
            Trusted across{" "}
            <span className="font-semibold text-white/85">100+ projects</span>{" "}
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
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-white/75 transition-colors hover:border-[#2BA5F7]/40 hover:text-white"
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

        {/* Desktop: structured left-label + right sector row */}
        <div className="mx-auto hidden max-w-[1240px] items-center justify-between gap-6 px-10 py-6 lg:flex">
          <p className="shrink-0 text-xs leading-snug text-white/55">
            Trusted across{" "}
            <span className="font-semibold text-white/85">100+ projects</span>
            <br />
            from infrastructure to energy:
          </p>

          <div className="flex items-center gap-8 xl:gap-10">
            {HERO_SECTORS.map((sector, idx) => {
              const Icon = sector.icon;
              return (
                <motion.div
                  key={sector.label}
                  initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.4 + idx * 0.05,
                    ease: EASE,
                  }}
                >
                  <Link
                    href={sector.href}
                    className="group inline-flex items-center gap-2 text-white/55 transition-colors hover:text-white/95"
                  >
                    <Icon
                      className="h-4 w-4 text-white/45 transition-transform duration-200 group-hover:scale-110 group-hover:text-[#2BA5F7]"
                      aria-hidden="true"
                    />
                    <span className="font-heading text-sm font-semibold tracking-wide">
                      {sector.label}
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
