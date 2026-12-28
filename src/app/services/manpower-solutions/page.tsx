"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { BUSINESS_DIVISIONS, MANPOWER_ROLES, MANPOWER_SERVICES, STATS, WHY_CHOOSE_US_HEADER, WHY_CHOOSE_US_ITEMS } from "@/data/content";
import { CTABanner } from "@/components/layout/CTABanner";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { QuoteProvider } from "@/components/ui/QuoteModal";
import { SafeImage } from "@/components/ui/SafeImage";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";

const STEPS = [
  { title: "Share your need", text: "Tell us the roles, numbers, site and timeline." },
  { title: "Shortlisting", text: "We match candidates to your trade requirements." },
  { title: "Documents and checks", text: "Certificates and paperwork are reviewed before mobilisation." },
  { title: "Deployment", text: "Your team is briefed and sent to site." },
];
const FAQS = [
  { q: "Which roles can you supply?", a: "See the roles listed on this page. If you need a different trade, send us the details." },
  { q: "How soon can workers start?", a: "It depends on the role, numbers and site requirements. Share your dates and we will confirm." },
  { q: "How do I request manpower?", a: "Use the Request manpower button and tell us the roles, numbers and location." },
];

export default function ManpowerPage() {
  const division = BUSINESS_DIVISIONS[0];
  const [active, setActive] = useState(MANPOWER_SERVICES[0]);
  return (
    <QuoteProvider>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1 bg-white">
          {/* Banner: change the image path below */}
          <section className="relative overflow-hidden bg-navy-dark px-6 pb-32 pt-56 text-center text-white">
            <SafeImage src="/images/manpower.jpg" alt="GTCGlobal workforce" fill priority sizes="100vw" className="object-cover opacity-40" />
            <div className="relative">
              <p className="text-sm font-semibold text-[#2BA5F7]">{division.title}</p>
              <h1 className="mx-auto mt-4 max-w-4xl font-heading text-4xl font-bold leading-tight sm:text-6xl">Skilled people. Site ready.</h1>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/80">{division.description}</p>
              <Link href="/contact" className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-navy">
                Request manpower <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </section>

          {/* Numbers */}
          <section className="border-b border-navy/10 bg-white py-12">
            <div className="mx-auto grid max-w-[1100px] grid-cols-2 gap-8 px-6 text-center md:grid-cols-4">
              {STATS.slice(0, 4).map((stat) => (
                <motion.div key={stat.label} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6, delay: 0 }}>
                  <p className="font-heading text-4xl font-bold text-navy">{stat.value}</p>
                  <p className="mt-2 text-sm font-semibold text-slate-500">{stat.label}</p>
                </motion.div>
              ))}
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

          {/* How it works */}
          <section data-compact className="mx-auto max-w-[1240px] px-6 py-10 lg:px-10">
            <h2 className="text-center font-heading text-3xl font-bold text-navy">How hiring works</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((step, i) => (
                <motion.div key={step.title} className="rounded-2xl border-t-4 border-[#2BA5F7] bg-surface p-5" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6, delay: i * 0.15 }}>
                  <span className="font-heading text-3xl font-bold text-navy/25">0{i + 1}</span>
                  <h3 className="mt-3 font-heading text-xl font-bold text-navy">{step.title}</h3>
                  <p className="mt-2 text-base leading-7 text-slate-600">{step.text}</p>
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
