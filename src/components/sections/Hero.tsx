"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { MessageCircle, Wrench } from "lucide-react";
import { SITE_INFO } from "@/data/content";
import { useQuoteModal } from "@/components/ui/QuoteModal";
import { SafeImage } from "@/components/ui/SafeImage";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Hero() {
  const prefersReduced = useReducedMotion();
  const { openQuoteModal } = useQuoteModal();

  return (
    <section
      id="home"
      aria-label="Hero"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-[#020917] pb-14 pt-24 text-white sm:pb-20 sm:pt-36 lg:justify-end lg:pb-24 lg:pt-48"
    >
      {/* Full-Bleed Industrial Photo with Dark Blue Gradient Wash & Gentle Motion */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <motion.div
          initial={prefersReduced ? false : { scale: 1.08, opacity: 0.7 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: EASE }}
          className="absolute inset-0"
        >
          <SafeImage
            src="/images/hero-worker.jpg"
            alt="GTCGlobal industrial engineer working on UAE site"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>

        {/* GTCGlobal Deep Dark Blue Gradient Wash */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(115deg, rgba(2, 9, 23, 0.96) 0%, rgba(6, 20, 64, 0.88) 45%, rgba(10, 31, 92, 0.72) 78%, rgba(2, 132, 199, 0.45) 100%)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#020917]/90 via-transparent to-[#030D1C]/70" />
      </div>

      {/* Subtle animated ambient glow */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : { opacity: [0.2, 0.4, 0.2], x: [0, 20, 0] }
        }
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-24 bottom-12 h-80 w-80 rounded-full bg-[#0284C7]/25 blur-[100px]"
      />

      {/* Main Content with Smooth Staggered Reveal */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
            className="relative inline-flex items-center"
          >
            <span
              aria-hidden="true"
              className="absolute -left-2 top-0 h-6 w-8 -skew-x-12 bg-[#0284C7]/75"
            />
            <span className="relative z-10 text-xs font-semibold uppercase tracking-[0.14em] text-[#7DD3FC] sm:text-[13px]">
              UAE Manpower &amp; Facilities
            </span>
          </motion.div>

          {/* Masked Line-by-Line Headline Reveal */}
          <h1 className="mt-4 font-sans text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[58px]">
            <span className="block overflow-hidden">
              <motion.span
                initial={prefersReduced ? false : { y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.75, delay: 0.18, ease: EASE }}
                className="block"
              >
                Powering Industries with
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={prefersReduced ? false : { y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.75, delay: 0.32, ease: EASE }}
                className="block text-[#7DD3FC]"
              >
                Skilled Manpower.
              </motion.span>
            </span>
          </h1>

          {/* Subtitle Reveal */}
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.48, ease: EASE }}
            className="mt-4 max-w-lg text-sm leading-relaxed text-white/80 sm:text-base"
          >
            Delivering reliable workforce and integrated facilities management
            solutions across the UAE.
          </motion.p>

          {/* CTA Buttons Staggered Reveal */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.62, ease: EASE }}
            className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-3.5"
          >
            <motion.button
              type="button"
              onClick={() => openQuoteModal()}
              whileHover={prefersReduced ? undefined : { x: 3 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              className="group inline-flex h-12 items-stretch overflow-hidden rounded-sm shadow-xl sm:h-14"
            >
              <span className="flex w-12 items-center justify-center bg-[#061440] text-accent transition-colors group-hover:bg-accent group-hover:text-[#061440] sm:w-14">
                <Wrench
                  className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12 sm:h-5 sm:w-5"
                  aria-hidden="true"
                />
              </span>
              <span className="flex items-center bg-[#0284C7] px-5 text-xs font-semibold text-white transition-colors group-hover:bg-[#0A1F5C] sm:px-7 sm:text-sm">
                Request a Quotation
              </span>
            </motion.button>

            <Link
              href={`${SITE_INFO.whatsappHref}?text=${encodeURIComponent(
                "Hello GTCGlobal, I would like to enquire about your manpower / facility management services."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-sm border border-white/25 bg-white/10 px-4 text-xs font-semibold text-white backdrop-blur-sm transition-colors hover:border-emerald-400/60 hover:bg-emerald-600/80 sm:h-14 sm:gap-2.5 sm:px-6 sm:text-sm"
            >
              <MessageCircle className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>WhatsApp Enquiry</span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
