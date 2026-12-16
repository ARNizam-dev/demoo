"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  Eye,
  Flag,
  ShieldCheck,
  Target,
  Users,
} from "lucide-react";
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

type ProfileTab = "overview" | "leadership" | "compliance";

export function About() {
  const [activePillar, setActivePillar] = useState(0);
  const [profileTab, setProfileTab] = useState<ProfileTab>("overview");
  const prefersReduced = useReducedMotion();
  const { openQuoteModal } = useQuoteModal();

  const currentPillar = ABOUT_CONTENT.pillars[activePillar];

  return (
    <section id="about" className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal direction="left" className="lg:col-span-5">
            <div className="group relative mx-auto max-w-[480px] lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 h-full w-full rounded-3xl border-2 border-navy/15 bg-surface transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1"
              />

              <div className="relative h-[320px] w-full overflow-hidden rounded-3xl bg-gray-200 shadow-[0_16px_44px_rgba(10,31,92,0.12)] ring-1 ring-navy/10 sm:h-[400px]">
                <SafeImage
                  src={ABOUT_CONTENT.image}
                  alt={ABOUT_CONTENT.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#061440]/85 via-transparent to-transparent"
                />

                {/* Experience Badge */}
                <div className="absolute left-4 top-4 rounded-2xl border border-white/20 bg-[#030D1C]/80 px-4 py-2.5 text-white backdrop-blur-md">
                  <p className="font-heading text-2xl font-bold leading-none text-[#FFD21E]">
                    5+ Years
                  </p>
                  <p className="mt-1 text-[10px] font-medium uppercase tracking-wider text-white/80">
                    UAE Industry Track Record
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => openQuoteModal()}
                  className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-2xl border border-white/25 bg-navy/90 px-4 py-2.5 text-xs font-semibold text-white shadow-xl backdrop-blur-md transition-all hover:bg-navy-dark"
                >
                  <span className="h-2 w-2 rounded-full bg-[#FFD21E]" />
                  <span>Partner With Us</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#FFD21E]" aria-hidden="true" />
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

            {/* Company Profile Sub-Tabs: Background, Leadership, Compliance & HSE */}
            <div className="mt-6 flex flex-wrap gap-2 border-b border-gray-100 pb-4">
              {(
                [
                  { id: "overview", label: "Background & Vision", icon: Target },
                  { id: "leadership", label: "Leadership Team", icon: Users },
                  { id: "compliance", label: "Licences & HSE", icon: ShieldCheck },
                ] as const
              ).map((tab) => {
                const TabIcon = tab.icon;
                const active = profileTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setProfileTab(tab.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                      active
                        ? "bg-navy text-white shadow-sm"
                        : "bg-surface text-navy hover:bg-navy/10"
                    }`}
                  >
                    <TabIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-5">
              <AnimatePresence mode="wait">
                {profileTab === "overview" && (
                  <motion.div
                    key="overview"
                    initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {ABOUT_CONTENT.history}
                    </p>

                    <div
                      role="tablist"
                      aria-label="About GTCGlobal Pillars"
                      className="mt-5 grid grid-cols-3 gap-2.5 sm:gap-3.5"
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
                                  ? "bg-white/15 text-[#FFD21E]"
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

                    <div className="mt-4 rounded-2xl border border-navy/10 bg-surface/70 p-4 sm:p-5">
                      <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                        {currentPillar.description}
                      </p>
                    </div>
                  </motion.div>
                )}

                {profileTab === "leadership" && (
                  <motion.div
                    key="leadership"
                    initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="grid grid-cols-1 gap-3.5 sm:grid-cols-3"
                  >
                    {ABOUT_CONTENT.leadership.map((leader) => (
                      <div
                        key={leader.name}
                        className="rounded-2xl border border-navy/10 bg-surface/70 p-4"
                      >
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy text-white">
                          <Users className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <h3 className="mt-3 font-heading text-sm font-bold text-navy">
                          {leader.name}
                        </h3>
                        <p className="text-[11px] font-semibold text-[#2BA5F7]">
                          {leader.role}
                        </p>
                        <p className="mt-1.5 text-[11px] font-medium text-navy/80">
                          {leader.experience}
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-muted">
                          {leader.focus}
                        </p>
                      </div>
                    ))}
                  </motion.div>
                )}

                {profileTab === "compliance" && (
                  <motion.div
                    key="compliance"
                    initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {ABOUT_CONTENT.complianceHighlights.map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-3 rounded-xl border border-navy/10 bg-surface/70 p-3.5"
                        >
                          <Award
                            className="h-5 w-5 shrink-0 text-navy"
                            aria-hidden="true"
                          />
                          <span className="text-xs font-semibold text-navy sm:text-[13px]">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                          aria-hidden="true"
                        />
                        <p className="text-xs leading-relaxed text-emerald-950">
                          <strong>HSE Commitment:</strong> Every GTCGlobal
                          deployment follows strict UAE occupational safety
                          protocols—pre-mobilization medicals, certified PPE,
                          toolbox briefings, and continuous site safety audits.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
