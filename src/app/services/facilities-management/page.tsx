"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { BUSINESS_DIVISIONS, FACILITIES_SERVICES, WHY_CHOOSE_US_HEADER, WHY_CHOOSE_US_ITEMS } from "@/data/content";
import { CTABanner } from "@/components/layout/CTABanner";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { QuoteProvider } from "@/components/ui/QuoteModal";
import { SafeImage } from "@/components/ui/SafeImage";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";

const STEPS = [
  { title: "Site visit", text: "We see your premises and understand your needs." },
  { title: "Service plan", text: "We agree the scope, team and schedule." },
  { title: "Team setup", text: "Staff and equipment are arranged for your site." },
  { title: "Ongoing support", text: "We review the work with you and adjust as needed." },
];
const FAQS = [
  { q: "Can I choose only one service?", a: "Yes, send us the service you need and we will discuss the scope." },
  { q: "Which types of sites do you cover?", a: "Tell us about your building or camp and location, and we will confirm." },
  { q: "How do I get a price?", a: "Request a site visit so the quote can be based on your actual needs." },
];

export default function FacilitiesPage() {
  const division = BUSINESS_DIVISIONS[1];
  return (
    <QuoteProvider>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1 bg-white">
          {/* Banner: change the image path below */}
          <section className="relative flex items-center justify-center overflow-hidden bg-navy-dark px-6 pb-32 pt-56 text-center text-white">
            <SafeImage src="/images/facility.jpg" alt="Managed facility" fill priority sizes="100vw" className="object-cover opacity-40" />
            <div className="relative">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#2BA5F7]">{division.title}</p>
              <h1 className="mx-auto mt-4 max-w-4xl font-heading text-4xl font-bold leading-tight sm:text-6xl">Clean, secure and well managed spaces</h1>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/85">{division.description}</p>
              <Link href="/contact" className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-navy">
                Get a site visit <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </section>

          <section className="mx-auto max-w-[1240px] px-6 py-24 lg:px-10">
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

          {/* Each service in detail */}
          <section className="bg-surface py-20">
            <div className="mx-auto max-w-[1240px] space-y-10 px-6 lg:px-10">
              <h2 className="text-center font-heading text-3xl font-bold text-navy">What each service includes</h2>
              {FACILITIES_SERVICES.map((s, i) => (
                <motion.article key={s.id} className="grid overflow-hidden rounded-3xl bg-white shadow-card lg:grid-cols-2" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6, delay: 0 }}>
                  <div className="p-8 lg:p-12">
                    <h3 className="font-heading text-2xl font-bold text-navy">{s.title}</h3>
                    <p className="mt-4 text-[15px] leading-8 text-slate-600">{s.fullDescription}</p>
                    <ul className="mt-6 space-y-3">
                      {s.highlights.map((h) => (
                        <li key={h} className="flex gap-3 text-sm font-medium text-navy">
                          <Check className="h-5 w-5 shrink-0 text-[#2BA5F7]" aria-hidden="true" /> {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className={`relative min-h-[300px] ${i % 2 === 1 ? "lg:order-first" : ""}`}>
                    <SafeImage src={s.image} alt={s.imageAlt} fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
                  </div>
                </motion.article>
              ))}
            </div>
          </section>

          {/* How it works */}
          <section className="mx-auto max-w-[1240px] px-6 py-20 lg:px-10">
            <h2 className="text-center font-heading text-3xl font-bold text-navy">How we work</h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((step, i) => (
                <motion.div key={step.title} className="rounded-2xl border-t-4 border-[#2BA5F7] bg-surface p-6" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6, delay: i * 0.15 }}>
                  <span className="font-heading text-3xl font-bold text-navy/25">0{i + 1}</span>
                  <h3 className="mt-3 font-heading text-lg font-bold text-navy">{step.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{step.text}</p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Why us */}
          <section className="bg-navy-dark py-20 text-white">
            <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
              <h2 className="text-center font-heading text-3xl font-bold">{WHY_CHOOSE_US_HEADER.heading}</h2>
              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {WHY_CHOOSE_US_ITEMS.map((item, i) => (
                  <motion.div key={item.title} className="rounded-2xl border border-white/15 bg-white/5 p-6" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6, delay: i * 0.15 }}>
                    <Check className="h-6 w-6 text-[#2BA5F7]" aria-hidden="true" />
                    <h3 className="mt-4 font-heading text-lg font-bold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-white/75">{item.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Questions */}
          

          <CTABanner />
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </QuoteProvider>
  );
}
