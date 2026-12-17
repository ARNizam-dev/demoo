"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { SafeImage } from "@/components/ui/SafeImage";

export interface SlidingOverlayCardItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
}

export function SlidingOverlayCards({
  items,
}: {
  items: SlidingOverlayCardItem[];
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative overflow-hidden rounded-2xl border border-navy/10 shadow-card">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, idx) => {
          const isActive = activeIndex === idx;

          return (
            <motion.div
              key={item.id}
              initial={prefersReduced ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{
                type: "spring",
                stiffness: 210,
                damping: 20,
                delay: idx * 0.08,
              }}
            >
              <div
                role="button"
                tabIndex={0}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                className="group relative flex h-[270px] cursor-pointer flex-col justify-end overflow-hidden border-b border-white/10 bg-[#061440] sm:h-[320px] sm:border-b-0 sm:border-r sm:last:border-r-0 lg:h-[380px]"
              >
                {/* Background Photo */}
                <SafeImage
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className={`object-cover transition-transform duration-700 ${
                    isActive ? "scale-105" : "scale-100"
                  }`}
                />

                {/* GTCGlobal Navy / Ocean Blue Gradient Overlay (clears when active) */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isActive ? "opacity-15" : "opacity-90"
                  }`}
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(6, 20, 64, 0.72) 0%, rgba(10, 31, 92, 0.85) 55%, rgba(2, 132, 199, 0.78) 100%)",
                  }}
                />

                {/* Resting Title (shown when card is not active) */}
                <div
                  className={`relative z-10 p-6 transition-all duration-300 sm:p-7 ${
                    isActive
                      ? "pointer-events-none translate-y-4 opacity-0"
                      : "translate-y-0 opacity-100"
                  }`}
                >
                  <h4 className="font-sans text-xl font-bold leading-snug text-white sm:text-2xl">
                    {item.title}
                  </h4>
                  <span className="mt-1.5 inline-block text-[11px] font-medium uppercase tracking-wider text-[#7DD3FC] lg:hidden">
                    Tap to view details
                  </span>
                </div>

                {/* Sliding White Description Box */}
                <motion.div
                  initial={false}
                  animate={
                    prefersReduced
                      ? { opacity: isActive ? 1 : 0 }
                      : {
                          y: isActive ? 0 : "100%",
                          opacity: isActive ? 1 : 0,
                        }
                  }
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 26,
                  }}
                  className="absolute inset-x-0 bottom-0 z-20 mr-5 bg-white p-5 pr-12 shadow-xl sm:p-6 sm:pr-12"
                >
                  <h4 className="font-sans text-lg font-bold leading-tight text-navy-dark sm:text-xl">
                    {item.title}
                  </h4>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-600 sm:mt-2.5 sm:text-[13px]">
                    {item.description}
                  </p>

                  {/* Only the Blue Arrow Button navigates to the service page */}
                  <Link
                    href={item.href}
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`View ${item.title} details`}
                    className="absolute bottom-0 right-0 flex h-11 w-11 items-center justify-center bg-[#0284C7] text-white transition-colors hover:bg-navy"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom GTCGlobal Navy/Blue Accent Bar */}
      <div
        aria-hidden="true"
        className="h-2 w-full bg-gradient-to-r from-[#0A1F5C] via-[#0284C7] to-accent"
      />
    </div>
  );
}
