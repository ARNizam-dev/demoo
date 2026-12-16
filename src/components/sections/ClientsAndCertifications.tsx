"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Award,
  Building2,
  CheckCircle2,
  Handshake,
  ShieldCheck,
} from "lucide-react";
import { CLIENTS_PARTNERS_DATA } from "@/data/content";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SectionLabel } from "@/components/ui/SectionLabel";

type CredentialTab = "clients" | "partners" | "certifications" | "approvals";

const TABS: { id: CredentialTab; label: string; icon: typeof Building2 }[] = [
  { id: "clients", label: "Our Clients", icon: Building2 },
  { id: "partners", label: "Our Partners", icon: Handshake },
  { id: "certifications", label: "Our Certifications", icon: Award },
  { id: "approvals", label: "Our Approvals", icon: ShieldCheck },
];

const LOGO_SHOWCASE = [
  {
    code: "ISO 9001",
    label: "Quality Management",
    sub: "2015 Certified",
    accent: "bg-navy text-white",
  },
  {
    code: "ISO 45001",
    label: "Health & Safety",
    sub: "2018 Certified",
    accent: "bg-[#2BA5F7] text-[#030D1C]",
  },
  {
    code: "MOHRE",
    label: "UAE Labour Compliant",
    sub: "Licensed Supply",
    accent: "bg-emerald-600 text-white",
  },
  {
    code: "ISO 14001",
    label: "Environmental Mgmt",
    sub: "2015 Standard",
    accent: "bg-navy-dark text-[#FFD21E]",
  },
  {
    code: "NEBOSH",
    label: "HSE Supervision",
    sub: "Zero-Harm Culture",
    accent: "bg-[#FFD21E] text-[#051024]",
  },
  {
    code: "SIRA",
    label: "Security Aligned",
    sub: "Commercial Guarding",
    accent: "bg-slate-900 text-white",
  },
  {
    code: "CIVIL DEFENCE",
    label: "Life & Fire Safety",
    sub: "UAE Standards",
    accent: "bg-navy text-[#FFD21E]",
  },
  {
    code: "MUNICIPALITY",
    label: "Cleaning & Hygiene",
    sub: "Approved Protocols",
    accent: "bg-[#2BA5F7] text-[#030D1C]",
  },
];

export function ClientsAndCertifications() {
  const [activeTab, setActiveTab] = useState<CredentialTab>("clients");
  const prefersReduced = useReducedMotion();

  const items = CLIENTS_PARTNERS_DATA[activeTab];
  const logoTrack = [...LOGO_SHOWCASE, ...LOGO_SHOWCASE];

  return (
    <section id="credentials" className="bg-surface py-16 lg:py-20">
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <SectionLabel text={CLIENTS_PARTNERS_DATA.label} centered />
          <h2 className="mt-3 font-heading text-2xl font-bold leading-snug text-navy sm:text-3xl lg:text-[34px]">
            {CLIENTS_PARTNERS_DATA.heading}
          </h2>
          <p className="mt-3 text-sm text-muted sm:text-[15px]">
            {CLIENTS_PARTNERS_DATA.subtitle}
          </p>
        </Reveal>

        {/* High-Visibility Auto-Sliding Logo & Credential Marquee */}
        <div className="group relative mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
          <div className="flex w-max animate-marquee items-center gap-4 py-2">
            {logoTrack.map((logo, idx) => (
              <div
                key={`${logo.code}-${idx}`}
                className="flex min-w-[230px] items-center gap-3.5 rounded-2xl border border-navy/10 bg-white px-4 py-3.5 shadow-card transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#2BA5F7]/50"
              >
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl font-heading text-[10px] font-bold tracking-tight text-center leading-tight px-1 shadow-sm ${logo.accent}`}
                >
                  {logo.code}
                </div>
                <div className="min-w-0">
                  <p className="truncate font-heading text-sm font-bold text-navy">
                    {logo.label}
                  </p>
                  <p className="flex items-center gap-1 text-[11px] font-medium text-muted">
                    <CheckCircle2
                      className="h-3 w-3 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    <span className="truncate">{logo.sub}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Category Tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-all sm:text-sm ${
                  active
                    ? "bg-navy text-white shadow-md"
                    : "border border-navy/15 bg-white text-navy hover:border-navy/40"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {items.map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-2xl border border-navy/10 bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-[#2BA5F7]/40"
              >
                <div>
                  <span className="inline-block rounded-full bg-surface px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#2BA5F7]">
                    {item.badge}
                  </span>
                  <h3 className="mt-4 font-heading text-base font-bold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        <p className="mt-6 text-center text-[11px] text-muted">
          Client brand marks and project references are published strictly with
          client authorization.
        </p>
      </div>
    </section>
  );
}
