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
import { Reveal, StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";
import { SafeImage } from "@/components/ui/SafeImage";
import { SectionLabel } from "@/components/ui/SectionLabel";

type CredentialTab = "clients" | "partners" | "certifications" | "approvals";

const TABS: {
  id: CredentialTab;
  label: string;
  icon: typeof Building2;
}[] = [
  { id: "clients", label: "Our Clients", icon: Building2 },
  { id: "partners", label: "Our Partners", icon: Handshake },
  { id: "certifications", label: "Our Certifications", icon: Award },
  { id: "approvals", label: "Our Approvals", icon: ShieldCheck },
];

// Client logos: files in public/images/clients/
// The name on the left must match the title in data/content.ts
const CLIENT_LOGOS: Record<string, string> = {
  "NOON": "/images/clients/01_noon.png",
  "BINGHAATI": "/images/clients/02_binghaati.png",
  "SOBHA": "/images/clients/03_sobha.png",
  "DAMAC": "/images/clients/04_damac.png",
  "MAPA LIMAK": "/images/clients/05_mapa_limak.png",
  "CHINA HARBOUR": "/images/clients/06_china_harbour.png",
  "CRCC": "/images/clients/07_crcc.png",
  "AL FUTTAIM": "/images/clients/08_al_futtaim.png",
  "EMIRATES GLASS INDUSTRY": "/images/clients/09_emirates_glass_industry.png",
  "SPLASH": "/images/clients/10_splash.png",
  "ZED MARK INTERIOR": "/images/clients/11_zed_mark_interior.png",
  "TROJAN CONSTRUCTION HOLDING": "/images/clients/12_trojan_construction_holding.png",
};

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
    accent: "bg-[#0284C7] text-white",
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
    accent: "bg-navy-dark text-accent",
  },
  {
    code: "NEBOSH",
    label: "HSE Supervision",
    sub: "Zero-Harm Culture",
    accent: "bg-accent text-navy-dark",
  },
  {
    code: "SIRA",
    label: "Security Aligned",
    sub: "Commercial Guarding",
    accent: "bg-[#030D1C] text-white",
  },
  {
    code: "CIVIL DEF",
    label: "Life & Fire Safety",
    sub: "UAE Standards",
    accent: "bg-navy text-accent",
  },
  {
    code: "DM / UAE",
    label: "Cleaning & Hygiene",
    sub: "Approved Protocols",
    accent: "bg-[#0284C7] text-white",
  },
];

export function ClientsAndCertifications() {
  const [activeTab, setActiveTab] = useState<CredentialTab>("clients");
  const prefersReduced = useReducedMotion();

  const items = CLIENTS_PARTNERS_DATA[activeTab];
  const logoTrack = [...LOGO_SHOWCASE, ...LOGO_SHOWCASE];
  const ActiveIcon =
    TABS.find((t) => t.id === activeTab)?.icon ?? ShieldCheck;

  return (
    <section id="credentials" className="bg-surface py-16 lg:py-24">
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <SectionLabel text={CLIENTS_PARTNERS_DATA.label} centered />
          <h2 className="mt-3 font-sans text-2xl font-bold leading-snug text-navy-dark sm:text-3xl lg:text-[38px]">
            {CLIENTS_PARTNERS_DATA.heading}
          </h2>
          <p className="mt-3 text-sm text-muted sm:text-[15px]">
            {CLIENTS_PARTNERS_DATA.subtitle}
          </p>
        </Reveal>

        {/* Sleek Pill-Shaped Auto-Sliding Logo & Credential Marquee */}
        <div className="group relative mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
          <div className="flex w-max animate-marquee items-center gap-4 py-2">
            {logoTrack.map((logo, idx) => (
              <div
                key={`${logo.code}-${idx}`}
                className="flex items-center gap-3 rounded-full border border-navy/10 bg-white py-2 pl-2.5 pr-5 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#0284C7]/40"
              >
                <div
                  className={`flex h-10 min-w-[64px] shrink-0 items-center justify-center rounded-full px-3 font-sans text-[10px] font-bold tracking-wider uppercase ${logo.accent}`}
                >
                  {logo.code}
                </div>
                <div className="min-w-0">
                  <p className="whitespace-nowrap font-sans text-xs font-bold text-navy sm:text-sm">
                    {logo.label}
                  </p>
                  <p className="flex items-center gap-1 text-[10px] font-medium text-muted">
                    <CheckCircle2
                      className="h-3 w-3 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    <span className="whitespace-nowrap">{logo.sub}</span>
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

        {/* Redesigned Leaf/Architectural Corner-Cut Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <StaggerGrid className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-5 lg:grid-cols-4">
              {items.map((item) => (
                <StaggerItem key={item.title} className="flex">
                  <div className="group relative flex w-full flex-col justify-between overflow-hidden rounded-tl-[20px] rounded-br-[20px] rounded-tr-md rounded-bl-md border border-navy/10 bg-white p-3.5 shadow-subtle transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0284C7]/45 hover:shadow-subtle-3 sm:rounded-tl-[28px] sm:rounded-br-[28px] sm:rounded-tr-lg sm:rounded-bl-lg sm:p-6">
                    {/* Top-right diagonal architectural corner accent */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-6 -top-6 h-12 w-12 rotate-45 bg-gradient-to-br from-[#0284C7]/15 to-accent/25 transition-transform duration-300 group-hover:scale-125 sm:h-16 sm:w-16"
                    />

                    <div>
                      <div className="flex items-center justify-between gap-2">
                        {CLIENT_LOGOS[item.title] ? (
                          <span className="relative block h-14 w-28 sm:h-20 sm:w-40">
                            <SafeImage src={CLIENT_LOGOS[item.title]} alt={`${item.title} logo`} fill sizes="160px" className="object-contain object-left" />
                          </span>
                        ) : (
                          <span className="flex h-8 w-8 items-center justify-center rounded-tl-lg rounded-br-lg rounded-tr-sm rounded-bl-sm bg-gradient-to-br from-[#061440] to-[#0A1F5C] text-accent shadow-sm transition-colors duration-300 group-hover:from-[#0284C7] group-hover:to-[#0A1F5C] group-hover:text-white sm:h-11 sm:w-11 sm:rounded-tl-xl sm:rounded-br-xl">
                            <ActiveIcon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                          </span>
                        )}

                        <span className="rounded-full border border-[#0284C7]/25 bg-[#0284C7]/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#0284C7] sm:px-3 sm:py-1 sm:text-[10px]">
                          {item.badge}
                        </span>
                      </div>

                      <h3 className="mt-3 font-sans text-xs font-bold leading-snug text-navy-dark transition-colors group-hover:text-[#0284C7] sm:mt-5 sm:text-base">
                        {item.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-muted sm:mt-2 sm:text-xs">
                        {item.subtitle}
                      </p>
                    </div>

                    {/* Bottom subtle accent line */}
                    <div
                      aria-hidden="true"
                      className="mt-3 h-[2px] w-8 bg-navy/15 transition-all duration-300 group-hover:w-full group-hover:bg-gradient-to-r group-hover:from-[#0284C7] group-hover:to-accent sm:mt-5 sm:w-10"
                    />
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}