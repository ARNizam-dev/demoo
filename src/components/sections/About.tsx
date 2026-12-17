"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ABOUT_CONTENT } from "@/data/content";
import { BounceImage } from "@/components/ui/MotionPrimitives";
import { SafeImage } from "@/components/ui/SafeImage";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function About() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="about"
      className="bg-white py-16 text-text lg:py-24"
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
        {/* Left: Parent-triggered Staggered Framer Motion Text Reveal */}
        <motion.div
          initial={prefersReduced ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.12 },
            },
          }}
          className="border-l border-gray-100 pl-0 sm:pl-8 lg:col-span-5"
        >
          <motion.p
            variants={{
              hidden: { opacity: 0, x: -18 },
              visible: {
                opacity: 1,
                x: 0,
                transition: { duration: 0.55, ease: EASE },
              },
            }}
            className="text-xs font-semibold tracking-wide text-[#0284C7] sm:text-sm"
          >
            About Us
          </motion.p>

          <motion.h2
            variants={{
              hidden: { opacity: 0, y: 22 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.65, ease: EASE },
              },
            }}
            className="mt-3 font-sans text-3xl font-bold leading-[1.15] tracking-tight text-navy-dark sm:text-4xl"
          >
            Building a State of Art
            <br />
            Reality Everyday
          </motion.h2>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 18 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.65, ease: EASE },
              },
            }}
            className="mt-5 text-sm leading-relaxed text-slate-500 sm:text-[15px]"
          >
            {ABOUT_CONTENT.history}
          </motion.p>
        </motion.div>

        {/* Right: Clean Architectural Photograph */}
        <BounceImage className="lg:col-span-7">
          <div className="relative h-[300px] w-full overflow-hidden bg-gray-100 sm:h-[400px] lg:h-[440px]">
            <SafeImage
              src={ABOUT_CONTENT.image}
              alt={ABOUT_CONTENT.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
        </BounceImage>
      </div>
    </section>
  );
}
