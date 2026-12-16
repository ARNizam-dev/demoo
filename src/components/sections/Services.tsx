"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, HardHat } from "lucide-react";
import {
  BUSINESS_DIVISIONS,
  FACILITIES_SECTION,
  FACILITIES_SERVICES,
  MANPOWER_ROLES,
  MANPOWER_SECTION,
  MANPOWER_SERVICES,
  SERVICES_HEADER,
} from "@/data/content";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { useQuoteModal } from "@/components/ui/QuoteModal";
import { SafeImage } from "@/components/ui/SafeImage";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ServiceCard } from "@/components/ui/ServiceCard";

type DivisionFilter = "manpower" | "facilities" | "all";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Services() {
  const [activeTab, setActiveTab] = useState<DivisionFilter>("manpower");
  const prefersReduced = useReducedMotion();
  const { openQuoteModal } = useQuoteModal();

  const handleDivisionCardClick = (index: number) => {
    setActiveTab(index === 0 ? "manpower" : "facilities");
    const targetId =
      index === 0 ? "manpower-solutions" : "facilities-management";
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  };

  return (
    <section id="services" className="bg-surface py-16 lg:py-20">
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        {/* Main Business Divisions */}
        <Reveal className="mx-auto max-w-2xl text-center">
          <SectionLabel text={SERVICES_HEADER.label} centered />
          <h2 className="mt-3 font-heading text-2xl font-bold leading-snug text-navy sm:text-3xl lg:text-[34px]">
            {SERVICES_HEADER.heading}
          </h2>
          <p className="mt-3 text-sm text-muted sm:text-[15px]">
            {SERVICES_HEADER.subtitle}
          </p>
        </Reveal>

        {/* Interactive Division Selector Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {BUSINESS_DIVISIONS.map((division, idx) => {
            const isSelected =
              (idx === 0 && activeTab === "manpower") ||
              (idx === 1 && activeTab === "facilities");
            return (
              <button
                key={division.number}
                type="button"
                onClick={() => handleDivisionCardClick(idx)}
                className={`group flex h-full flex-col overflow-hidden rounded-2xl border bg-white text-left shadow-card transition-all duration-300 hover:-translate-y-1 ${
                  isSelected
                    ? "border-navy ring-2 ring-navy/20 shadow-[0_18px_42px_rgba(10,31,92,0.16)]"
                    : "border-navy/10 hover:border-navy/30"
                }`}
              >
                <div className="relative flex h-40 w-full flex-col justify-between overflow-hidden bg-navy p-6 sm:p-7">
                  <SafeImage
                    src={division.image}
                    alt={division.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-r from-[#0A1F5C]/95 via-[#0A1F5C]/85 to-[#061440]/70"
                  />

                  <div className="relative z-10 flex w-full items-center justify-between">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isSelected ? "bg-accent" : "bg-white/60"
                        }`}
                      />
                      Business Division {division.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-heading text-4xl font-bold leading-none text-white/20"
                    >
                      {division.number}
                    </span>
                  </div>

                  <h3 className="relative z-10 font-heading text-2xl font-bold text-white sm:text-[26px]">
                    {division.title}
                  </h3>
                </div>

                <div className="flex w-full flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <p className="text-sm leading-relaxed text-muted">
                      {division.description}
                    </p>

                    <div className="mt-5 grid grid-cols-1 gap-2.5 border-t border-gray-100 pt-5 sm:grid-cols-2">
                      {division.serviceAreas.map((area) => (
                        <div
                          key={area}
                          className="flex items-start gap-2 text-xs font-medium text-navy"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-navy"
                            aria-hidden="true"
                          />
                          <span>{area}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-4 text-xs font-semibold uppercase tracking-wider text-navy">
                    <span>
                      {isSelected ? "Viewing Services" : `View ${division.title}`}
                    </span>
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors duration-200 ${
                        isSelected
                          ? "bg-navy text-white"
                          : "bg-surface text-navy group-hover:bg-navy group-hover:text-white"
                      }`}
                    >
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Filter Tabs */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
          {(
            [
              { id: "manpower", label: "Manpower Solutions" },
              { id: "facilities", label: "Facilities Management" },
              { id: "all", label: "View All Services" },
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative rounded-full px-5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? "text-white"
                    : "border border-navy/15 bg-white text-navy hover:border-navy/40"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="services-tab-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-navy shadow-sm"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Service Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="mt-10 space-y-14"
          >
            {(activeTab === "manpower" || activeTab === "all") && (
              <div id="manpower-solutions" className="scroll-mt-24">
                <div className="max-w-3xl">
                  <SectionLabel text={MANPOWER_SECTION.label} />
                  <h3 className="mt-3 font-heading text-2xl font-bold leading-snug text-navy sm:text-[30px]">
                    {MANPOWER_SECTION.heading}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
                    {MANPOWER_SECTION.description}
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {MANPOWER_SERVICES.map((service) => (
                    <ServiceCard
                      key={service.id}
                      service={service}
                      divisionName="Manpower Solutions"
                    />
                  ))}
                </div>

                {/* Available Professionals Showcase */}
                <div className="mt-10 rounded-2xl border border-navy/10 bg-white p-6 shadow-card sm:p-8">
                  <div className="flex flex-col justify-between gap-4 border-b border-gray-100 pb-5 sm:flex-row sm:items-center">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#2BA5F7]">
                        AVAILABLE WORKFORCE CATEGORIES
                      </p>
                      <h4 className="mt-1 font-heading text-lg font-bold text-navy sm:text-xl">
                        Trade-Tested Professionals Ready for Deployment
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={() => openQuoteModal("Manpower Solutions")}
                      className="inline-flex shrink-0 items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-navy-dark"
                    >
                      <span>Request Workforce</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                    {MANPOWER_ROLES.map((role) => (
                      <button
                        key={role.title}
                        type="button"
                        onClick={() => openQuoteModal("Manpower Solutions")}
                        className="group flex items-center gap-2.5 rounded-xl border border-navy/10 bg-surface/60 px-3.5 py-3 text-left transition-all hover:border-navy/30 hover:bg-navy hover:text-white"
                      >
                        <HardHat
                          className="h-4 w-4 shrink-0 text-[#2BA5F7] transition-colors group-hover:text-[#FFD21E]"
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-navy group-hover:text-white">
                            {role.title}
                          </p>
                          <p className="text-[10px] text-muted group-hover:text-white/70">
                            {role.category}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {(activeTab === "facilities" || activeTab === "all") && (
              <div id="facilities-management" className="scroll-mt-24">
                <div className="max-w-3xl">
                  <SectionLabel text={FACILITIES_SECTION.label} />
                  <h3 className="mt-3 font-heading text-2xl font-bold leading-snug text-navy sm:text-[30px]">
                    {FACILITIES_SECTION.heading}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
                    {FACILITIES_SECTION.description}
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {FACILITIES_SERVICES.map((service) => (
                    <ServiceCard
                      key={service.id}
                      service={service}
                      divisionName="Facilities Management"
                    />
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
