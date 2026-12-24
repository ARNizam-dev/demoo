"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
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
          <section className="bg-gradient-to-b from-[#030D1C] to-[#0A1F5C] px-6 pt-56 text-center">
            <p className="text-sm font-semibold text-[#2BA5F7]">{division.title}</p>
            <h1 className="mx-auto mt-4 max-w-4xl font-heading text-4xl font-bold leading-tight text-white sm:text-6xl">Clean, secure and well managed spaces</h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/75">{division.description}</p>
            <Link href="/contact" className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-navy">
              Get a site visit <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <div className="relative mx-auto mt-14 h-72 max-w-[1240px] translate-y-12 overflow-hidden rounded-3xl shadow-card sm:h-[480px]">
              <SafeImage src="/images/facility.jpg" alt="Managed facility" fill priority sizes="1240px" className="object-cover" />
            </div>
          </section>

          <section className="mx-auto max-w-[1240px] px-6 pb-24 pt-36 lg:px-10">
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

          <section className="bg-navy py-20 text-white">
            <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
              <h2 className="font-heading text-3xl font-bold">Everything under one contract</h2>
              <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {division.serviceAreas.map((area) => (
                  <li key={area} className="flex items-center gap-3 rounded-2xl bg-white/5 px-5 py-4 text-sm font-semibold">
                    <Check className="h-5 w-5 shrink-0 text-[#2BA5F7]" aria-hidden="true" /> {area}
                  </li>
                ))}
              </ul>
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
