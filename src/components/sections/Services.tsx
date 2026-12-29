"use client";

import { useEffect, useState } from "react";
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
import { Reveal, StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";
import { SlidingOverlayCards } from "@/components/ui/SlidingOverlayCards";
import { useQuoteModal } from "@/components/ui/QuoteModal";
import { SafeImage } from "@/components/ui/SafeImage";
import { SectionLabel } from "@/components/ui/SectionLabel";

type DivisionFilter = "manpower" | "facilities" | "all";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Services() {
  const [activeTab, setActiveTab] = useState<DivisionFilter>("manpower");
  const prefersReduced = useReducedMotion();
  const { openQuoteModal } = useQuoteModal();

  useEffect(() => {
    const scrollToTargetWhenReady = (targetId: string, attempts = 0) => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      if (attempts < 20) {
        setTimeout(() => scrollToTargetWhenReady(targetId, attempts + 1), 50);
      }
    };

    const syncFromHashOrEvent = (division: "manpower" | "facilities") => {
      setActiveTab(division);
      const targetId =
        division === "facilities"
          ? "facilities-management"
          : "manpower-solutions";
      scrollToTargetWhenReady(targetId);
    };

    const handleHash = () => {
      const hash = window.location.hash;
      if (hash === "/services/facilities-management") {
        syncFromHashOrEvent("facilities");
      } else if (hash === "/services/manpower-solutions") {
        syncFromHashOrEvent("manpower");
      }
    };

    const handleCustomEvent = (e: Event) => {
      const detail = (e as CustomEvent<{ division?: "manpower" | "facilities" }>)
        .detail;
      if (detail?.division) {
        syncFromHashOrEvent(detail.division);
      }
    };

    handleHash();
    window.addEventListener("hashchange", handleHash);
    window.addEventListener("gtc-select-division", handleCustomEvent);
    return () => {
      window.removeEventListener("hashchange", handleHash);
      window.removeEventListener("gtc-select-division", handleCustomEvent);
    };
  }, []);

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
          <h2 className="mt-3 font-sans text-2xl font-bold leading-snug text-navy-dark sm:text-3xl lg:text-[38px]">
            {SERVICES_HEADER.heading}
          </h2>
          <p className="mt-3 text-sm text-muted sm:text-[15px]">
            {SERVICES_HEADER.subtitle}
          </p>
        </Reveal>

        {/* Restyled Interactive Division Bento Cards */}
        <StaggerGrid className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {BUSINESS_DIVISIONS.map((division, idx) => {
            const isSelected =
              (idx === 0 && activeTab === "manpower") ||
              (idx === 1 && activeTab === "facilities");
            return (
              <StaggerItem key={division.number} className="flex">
                <button
                  type="button"
                  onClick={() => handleDivisionCardClick(idx)}
                  className={`group relative flex min-h-[340px] w-full flex-col justify-between overflow-hidden rounded-3xl p-7 text-left transition-all duration-300 sm:p-8 ${
                    isSelected
                      ? "ring-2 ring-[#0284C7] shadow-[0_22px_50px_rgba(6,20,64,0.22)]"
                      : "ring-1 ring-navy/15 hover:ring-[#0284C7]/60"
                  }`}
                >
                  {/* Full-Bleed Background Image + Deep Navy Gradient */}
                  <SafeImage
                    src={division.image}
                    alt={division.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 transition-opacity duration-300 ${
                      isSelected
                        ? "bg-gradient-to-t from-[#020917]/95 via-[#061440]/85 to-[#0A1F5C]/70"
                        : "bg-gradient-to-t from-[#020917]/95 via-[#061440]/88 to-[#061440]/80 group-hover:via-[#061440]/80"
                    }`}
                  />

                  {/* Top Status Pill */}
                  <div className="relative z-10 flex items-center justify-between">
                    <span
                      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] backdrop-blur-md ${
                        isSelected
                          ? "border-accent/50 bg-accent/15 text-accent"
                          : "border-white/20 bg-white/10 text-white/85"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isSelected ? "bg-accent" : "bg-[#7DD3FC]"
                        }`}
                      />
                      <span>Core Division</span>
                    </span>

                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300 ${
                        isSelected
                          ? "bg-accent text-[#030D1C]"
                          : "border border-white/20 bg-white/10 text-white group-hover:bg-[#0284C7] group-hover:border-[#0284C7]"
                      }`}
                    >
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>

                  {/* Bottom Title, Description & Glass Tags */}
                  <div className="relative z-10 mt-10">
                    <h3 className="font-sans text-2xl font-bold text-white sm:text-[28px]">
                      {division.title}
                    </h3>
                    <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-white/80">
                      {division.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {division.serviceAreas.map((area) => (
                        <span
                          key={area}
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white/90 backdrop-blur-sm"
                        >
                          <CheckCircle2
                            className="h-3.5 w-3.5 text-accent"
                            aria-hidden="true"
                          />
                          <span>{area}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              </StaggerItem>
            );
          })}
        </StaggerGrid>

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
                <Reveal className="max-w-3xl">
                  <SectionLabel text={MANPOWER_SECTION.label} />
                  <h3 className="mt-3 font-heading text-2xl font-bold leading-snug text-navy sm:text-[30px]">
                    {MANPOWER_SECTION.heading}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
                    {MANPOWER_SECTION.description}
                  </p>
                </Reveal>

                <div className="mt-8">
                  <SlidingOverlayCards
                    items={MANPOWER_SERVICES.map((s) => ({
                      id: s.id,
                      title: s.title,
                      description: s.description,
                      image: s.image,
                      imageAlt: s.imageAlt,
                      href: s.href,
                    }))}
                  />
                </div>

                {/* Available Professionals Showcase (Clean 3-Group Light Editorial Grid) */}
                <Reveal className="mt-10 rounded-2xl border border-navy/10 bg-white p-6 shadow-subtle sm:p-8">
                  <div className="flex flex-col justify-between gap-4 border-b border-gray-100 pb-5 sm:flex-row sm:items-center">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0284C7]">
                        AVAILABLE WORKFORCE CATEGORIES
                      </p>
                      <h4 className="mt-1 font-sans text-lg font-bold text-navy-dark sm:text-xl">
                        Trade-Tested Professionals Ready for Deployment
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={() => openQuoteModal("Manpower Solutions")}
                      className="inline-flex shrink-0 items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#0284C7]"
                    >
                      <span>Request Workforce</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <StaggerGrid className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
                    {(
                      [
                        "Engineering",
                        "Technical Trade",
                        "Safety & Support",
                      ] as const
                    ).map((group) => {
                      const roles = MANPOWER_ROLES.filter(
                        (r) => r.category === group
                      );
                      return (
                        <StaggerItem
                          key={group}
                          className="rounded-xl border border-navy/10 bg-surface/60 p-5"
                        >
                          <div className="flex items-center gap-2.5 border-b border-navy/10 pb-3">
                            <HardHat
                              className="h-4 w-4 text-[#0284C7]"
                              aria-hidden="true"
                            />
                            <h5 className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-navy">
                              {group}
                            </h5>
                          </div>
                          <ul className="mt-3.5 space-y-2">
                            {roles.map((role) => (
                              <li key={role.title}>
                                <button
                                  type="button"
                                  onClick={() =>
                                    openQuoteModal("Manpower Solutions")
                                  }
                                  className="group flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs font-medium text-navy transition-colors hover:bg-white hover:text-[#0284C7] sm:text-[13px]"
                                >
                                  <span className="flex items-center gap-2">
                                    <CheckCircle2
                                      className="h-3.5 w-3.5 shrink-0 text-[#0284C7]"
                                      aria-hidden="true"
                                    />
                                    <span>{role.title}</span>
                                  </span>
                                  <ArrowRight
                                    className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100"
                                    aria-hidden="true"
                                  />
                                </button>
                              </li>
                            ))}
                          </ul>
                        </StaggerItem>
                      );
                    })}
                  </StaggerGrid>
                </Reveal>
              </div>
            )}

            {(activeTab === "facilities" || activeTab === "all") && (
              <div id="facilities-management" className="scroll-mt-24">
                <Reveal className="max-w-3xl">
                  <SectionLabel text={FACILITIES_SECTION.label} />
                  <h3 className="mt-3 font-heading text-2xl font-bold leading-snug text-navy sm:text-[30px]">
                    {FACILITIES_SECTION.heading}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
                    {FACILITIES_SECTION.description}
                  </p>
                </Reveal>

                <div className="mt-8">
                  <SlidingOverlayCards
                    items={FACILITIES_SERVICES.map((s) => ({
                      id: s.id,
                      title: s.title,
                      description: s.description,
                      image: s.image,
                      imageAlt: s.imageAlt,
                      href: s.href,
                    }))}
                  />
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
