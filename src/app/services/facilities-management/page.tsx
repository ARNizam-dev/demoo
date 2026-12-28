"use client";

import Link from "next/link";
import {
  Anchor,
  ArrowRight,
  Shield,
  Sparkles,
  Utensils,
} from "lucide-react";
import { BUSINESS_DIVISIONS, FACILITIES_SERVICES } from "@/data/content";
import { CTABanner } from "@/components/layout/CTABanner";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { QuoteProvider } from "@/components/ui/QuoteModal";
import { SafeImage } from "@/components/ui/SafeImage";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";

export default function FacilitiesPage() {
  const division = BUSINESS_DIVISIONS[1];
  return (
    <QuoteProvider>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1 bg-white">
          {/* Banner (matches Careers & Contact pages) */}
          <section className="relative bg-navy-dark pb-32 pt-56 text-white">
            <SafeImage
              src="/images/facility.jpg"
              alt="Managed facility"
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-40"
              fallbackClassName="!bg-navy-dark"
            />
            <div className="relative mx-auto max-w-[1240px] px-6 lg:px-10">
              <p className="text-sm font-bold uppercase tracking-wider text-[#2BA5F7]">
                {division.title}
              </p>
              <h1 className="mt-3 max-w-3xl font-heading text-3xl font-bold leading-snug sm:text-5xl">
                Clean, secure and well managed spaces
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-white/80">
                {division.description}
              </p>
            </div>
          </section>

          <section className="mx-auto max-w-[1240px] px-6 py-20 lg:px-10">
            <h2 className="font-heading text-3xl font-bold text-navy sm:text-4xl">Our facility services</h2>
            <div className="mt-10 grid gap-5 md:grid-cols-6">
              {FACILITIES_SERVICES.map((s, i) => (
                <Link key={s.id} href={s.href} className={`group relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-3xl bg-navy-dark p-7 text-white ${i % 4 === 0 || i % 4 === 3 ? "md:col-span-4" : "md:col-span-2"}`}>
                  <SafeImage src={s.image} alt={s.imageAlt} fill sizes="(min-width: 768px) 800px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#030D1C] via-[#030D1C]/40 to-transparent" />
                  <div className="relative">
                    <h3 className="font-heading text-2xl font-bold">{s.title}</h3>
                    <p className="mt-2 line-clamp-2 max-w-xl text-sm leading-6 text-white/80">{s.description}</p>
                    <span className="mt-4 flex items-center gap-2 text-sm font-bold">View service <ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          <section className="border-t border-navy/10 bg-surface py-20 lg:py-24">
            <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div className="max-w-xl">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0284C7]">
                    INTEGRATED FACILITIES
                  </p>
                  <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-navy-dark sm:text-4xl">
                    Everything under one contract
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    Streamlined operations, single point of contact, and
                    consistent quality across every facility discipline.
                  </p>
                </div>

                <Link
                  href="/contact"
                  className="inline-flex w-fit items-center gap-2 rounded-full bg-navy px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#0284C7]"
                >
                  <span>Request Proposal</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {division.serviceAreas.map((area, idx) => {
                  const icons = [Sparkles, Utensils, Shield, Anchor];
                  const descriptions = [
                    "Daily commercial cleaning, deep sanitization, and executive housekeeping.",
                    "Trained hotel staff, F&B service teams, and front office guest relations.",
                    "24/7 access control, CCTV monitoring, and routine building maintenance.",
                    "Camp management, catering, and technical support for remote energy sites.",
                  ];
                  const Icon = icons[idx % icons.length];
                  return (
                    <div
                      key={area}
                      className="group flex flex-col justify-between rounded-2xl border border-navy/10 bg-white p-6 shadow-subtle transition-all duration-300 hover:-translate-y-1 hover:border-[#0284C7]/45 hover:shadow-subtle-2"
                    >
                      <div>
                        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-accent transition-colors duration-300 group-hover:bg-[#0284C7] group-hover:text-white">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <h3 className="mt-5 font-heading text-base font-bold leading-snug text-navy-dark">
                          {area}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-muted">
                          {descriptions[idx % descriptions.length]}
                        </p>
                      </div>
                      <div
                        aria-hidden="true"
                        className="mt-5 h-[2px] w-10 bg-[#0284C7]/35 transition-all duration-300 group-hover:w-full group-hover:bg-[#0284C7]"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          <CTABanner />
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </QuoteProvider>
  );
}
