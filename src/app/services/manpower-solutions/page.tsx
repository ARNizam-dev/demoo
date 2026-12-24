"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { BUSINESS_DIVISIONS, MANPOWER_ROLES, MANPOWER_SERVICES } from "@/data/content";
import { CTABanner } from "@/components/layout/CTABanner";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { QuoteProvider } from "@/components/ui/QuoteModal";
import { SafeImage } from "@/components/ui/SafeImage";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";

export default function ManpowerPage() {
  const division = BUSINESS_DIVISIONS[0];
  const [active, setActive] = useState(MANPOWER_SERVICES[0]);
  return (
    <QuoteProvider>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1 bg-white">
          <section className="grid bg-navy-dark text-white lg:grid-cols-2">
            <div className="flex flex-col justify-center px-6 pb-20 pt-56 lg:pl-[max(2.5rem,calc((100vw-1240px)/2))] lg:pr-16">
              <p className="text-sm font-semibold text-[#2BA5F7]">{division.title}</p>
              <h1 className="mt-4 font-heading text-4xl font-bold leading-tight sm:text-6xl">Skilled people. Site ready.</h1>
              <p className="mt-6 max-w-lg text-base leading-8 text-white/70">{division.description}</p>
              <Link href="/contact" className="mt-9 inline-flex w-fit items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-navy">
                Request manpower <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="relative min-h-[360px]">
              <SafeImage src="/images/manpower.jpg" alt="GTCGlobal workforce" fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </section>

          <section className="mx-auto max-w-[1240px] px-6 py-24 lg:px-10">
            <h2 className="font-heading text-3xl font-bold text-navy sm:text-4xl">Choose your sector</h2>
            <div className="mt-10 grid gap-10 lg:grid-cols-[320px_1fr]">
              <div className="flex flex-col">
                {MANPOWER_SERVICES.map((s) => (
                  <button key={s.id} type="button" onClick={() => setActive(s)} aria-pressed={active.id === s.id}
                    className={`flex items-center justify-between border-l-4 px-5 py-4 text-left font-heading text-lg font-bold transition-colors ${active.id === s.id ? "border-[#2BA5F7] bg-surface text-navy" : "border-navy/10 text-navy/50 hover:text-navy"}`}>
                    {s.title} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                ))}
              </div>
              <div>
                <div className="relative h-72 overflow-hidden rounded-3xl sm:h-96">
                  <SafeImage key={active.id} src={active.image} alt={active.imageAlt} fill sizes="(min-width: 1024px) 860px, 100vw" className="object-cover" />
                </div>
                <p className="mt-8 text-base leading-8 text-slate-600">{active.fullDescription}</p>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                  {active.highlights.map((h) => (
                    <li key={h} className="flex gap-3 text-sm font-medium text-navy">
                      <Check className="h-5 w-5 shrink-0 text-[#2BA5F7]" aria-hidden="true" /> {h}
                    </li>
                  ))}
                </ul>
                <Link href={active.href} className="mt-8 inline-block text-sm font-bold text-[#2BA5F7]">More about {active.title} →</Link>
              </div>
            </div>
          </section>

          <section className="bg-surface py-20 text-center">
            <h2 className="font-heading text-3xl font-bold text-navy">Roles we supply</h2>
            <div className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-3 px-6">
              {MANPOWER_ROLES.map((r) => (
                <span key={r.title} className="rounded-full border border-navy/10 bg-white px-6 py-3 text-sm font-semibold text-navy">{r.title}</span>
              ))}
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
