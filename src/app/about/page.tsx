"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Eye, Facebook, Globe, Instagram, Linkedin, Target, X } from "lucide-react";
import { ABOUT_CONTENT } from "@/data/content";
import { CTABanner } from "@/components/layout/CTABanner";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { QuoteProvider } from "@/components/ui/QuoteModal";
import { SafeImage } from "@/components/ui/SafeImage";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";

const EXPLORE = [
  { title: "Our Business Solutions", text: "Manpower and facilities management under one partner.", href: "/#services", cta: "Explore Services", image: "/images/metro.jpg" },
  { title: "Careers at GTCGlobal", text: "Join our teams on leading UAE projects.", href: "/careers", cta: "View Openings", image: "/images/banner-careers.jpg" },
];
// Years are SAMPLES: replace with the company's real years
const JOURNEY = [
  { step: "2021", title: "The Beginning", text: "GTCGlobal was founded in the UAE to connect demanding industrial projects with reliable technical talent." },
  { step: "2022", title: "Two Core Divisions", text: "Our work grew into Manpower Solutions and Facilities Management." },
  { step: "2024", title: "Proven Delivery", text: "Over 5+ years we have supported 100+ completed projects." },
  { step: "2026", title: "Today", text: "500+ skilled professionals and 20+ ongoing projects across the Emirates." },
];
const STATS = [
  { value: "5+", label: "Years of Experience" },
  { value: "100+", label: "Completed Projects" },
  { value: "20+", label: "Ongoing Projects" },
  { value: "500+", label: "Skilled Professionals" },
];
const SOCIALS = [
  { label: "Website", Icon: Globe },
  { label: "Facebook", Icon: Facebook },
  { label: "Instagram", Icon: Instagram },
  { label: "LinkedIn", Icon: Linkedin },
];

/* ---------- EDIT HERE: leaders ----------
   Photos: public/images/team/, then set photo: "/images/team/name-v2.png" */
const LEADERS = [
  {
    name: "Mr. Marjan Marzook",
    quote: "At GTCGlobal, our focus is to build long-term value through trust, innovation, and strong partnerships. We are committed to delivering quality solutions that help our clients grow and succeed.",
    role: "Co-Founder & Director",
    label: "Co-Founder & Director's Message",
    title: "Honest Service, Lasting Results",
    photo: "/images/team/marjan-marzook-v2.png",
    message:
      "From the start, our strength has been a team that treats every client challenge as its own. We supply skilled people and dependable facility support so that your projects stay safe, compliant and on schedule. Our aim is simple: to be a partner you can rely on through every stage of a project. We listen carefully, respond quickly and stand behind the people we deploy, from manpower supply to facilities management.",
  },
  {
    name: "Mr. Shammas Haris",
    quote: "We believe in creating practical, reliable, and future-ready solutions. Our goal is to continuously innovate and provide meaningful impact to our customers, partners, and communities.",
    role: "Co-Founder & Director",
    label: "Co-Founder & Director's Message",
    title: "Building Trust Through Work",
    photo: "/images/team/shammas-haris-v2.png",
    message:
      "Our reputation is built on every site we serve. We focus on understanding what each client needs, sending people who are ready for the job and staying involved after they arrive. As we grow across the UAE, we want every partnership to rest on clear communication, fair dealing and work that we can be proud of.",
  },
  {
    name: "Ms. Fathima Marjan",
    quote: "People, technology, and a shared purpose drive our growth. We work closely with our teams and clients to create solutions that are efficient, user-focused, and sustainable for the future.",
    role: "Managing Director",
    label: "Managing Director's Message",
    title: "Committed to Excellence",
    photo: "/images/team/fathima-gafoor-v2.png",
    message:
      "We believe good service begins with listening. We study what each project needs, plan the right workforce and stay accountable from mobilisation to handover. We would be proud to be your partner. Our objective is to bring together careful planning and a client-first approach so that every business we serve can reach its goals. We look for practical solutions, review them closely and keep improving the way we work.",
  },
  {
    name: "Ms. Munazza Shammas",
    quote: "Our commitment is to deliver excellence in everything we do — from customer service to project execution. We aim to build lasting relationships based on transparency, quality, and mutual success.",
    role: "Managing Director",
    label: "Managing Director's Message",
    title: "People at the Centre",
    photo: "/images/team/munazza-shammas-v2.png",
    message:
      "Behind every project are people who deserve respect and support. We work to build teams that feel looked after, because that shows in the quality of their work. Our commitment to clients is just as clear: to listen, to plan carefully and to deliver what we promise, with safety and integrity at every step.",
  },
];

const WRAP = "mx-auto max-w-[1470px] px-6";
const EYEBROW = "text-sm font-bold uppercase tracking-wider text-[#2BA5F7]";
const HEADING = "mt-3 font-heading text-3xl font-bold leading-tight text-navy lg:text-[44px]";
const BODY = "text-[15px] leading-8 text-muted lg:text-[17px] lg:leading-[36px]";

export default function AboutPage() {
  const [mission, vision] = ABOUT_CONTENT.pillars;
  const [selected, setSelected] = useState<(typeof LEADERS)[number] | null>(null);

  return (
    <QuoteProvider>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className={`flex-1 bg-white`}>
          {/* Banner: change the image path below */}
          <section className="relative bg-navy-dark pb-32 pt-56 text-white">
            <SafeImage src="/images/banner-about.jpg" alt="" fill priority sizes="100vw" className="object-cover opacity-40" fallbackClassName="!bg-navy-dark" />
            <div className="relative mx-auto max-w-[1240px] px-6 lg:px-10">
              <p className="text-sm font-bold uppercase tracking-wider text-[#2BA5F7]">About GTCGlobal</p>
              <h1 className="mt-3 max-w-3xl font-heading text-3xl font-bold leading-snug sm:text-5xl">The People Behind the UAE&apos;s Working Sites</h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-white/80">We supply skilled manpower and manage facilities for energy, construction, hospitality and commercial clients.</p>
            </div>
          </section>

          {/* Who we are */}
          <section className="bg-white py-24">
            <Reveal className="mx-auto grid max-w-[1360px] items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16 lg:px-10">
              <div className="relative pl-6 pt-6">
                <div className="absolute left-0 top-0 h-36 w-36 rounded-3xl bg-navy" aria-hidden="true" />
                <div className="relative aspect-[5/4] overflow-hidden rounded-3xl bg-surface shadow-card">
                  <SafeImage src={ABOUT_CONTENT.image} alt={ABOUT_CONTENT.imageAlt} fill sizes="(min-width: 1024px) 640px, 100vw" className="object-cover" />
                </div>
              </div>
              <div>
                <p className="text-base font-bold uppercase tracking-wider text-navy">Who We Are</p>
                <h2 className={HEADING}>Manpower and facilities, handled by one team.</h2>
                <span className="mt-6 block h-1.5 w-28 rounded-full bg-navy" aria-hidden="true" />
                <p className={`mt-8 ${BODY}`}>{ABOUT_CONTENT.description} {ABOUT_CONTENT.history}</p>
              </div>
            </Reveal>
          </section>

          {/* Leadership messages */}
          <section className="overflow-hidden bg-white py-20">
            <div className="mx-auto max-w-[1100px] px-6">
              <div className="text-center">
                <div className="flex items-center justify-center gap-4">
                  <span className="h-0.5 w-20 bg-[#0B1F5C]/30" aria-hidden="true" />
                  <p className="text-lg font-semibold uppercase tracking-[0.35em] text-[#0B1F5C]">Leadership</p>
                  <span className="h-0.5 w-20 bg-[#0B1F5C]/30" aria-hidden="true" />
                </div>
                <h2 className="mt-3 font-heading text-3xl font-bold text-[#0B1550] lg:text-[42px]">Messages from Our Leadership</h2>
                <p className="mt-4 text-base text-muted lg:text-lg">Hear from the leaders who drive the vision, values, and growth of GTCGlobal.</p>
                <span className="mx-auto mt-6 block h-1 w-24 rounded-full bg-[#D4A12A]" aria-hidden="true" />
              </div>

              <div className="mt-14 space-y-10">
                {LEADERS.map((leader, i) => {
                  const right = i % 2 === 1; // photo on the right for every second leader
                  return (
                    <motion.div
                      key={leader.name}
                      initial={{ opacity: 0, y: 70 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.7, ease: "easeOut" }}
                    >
                      <div className={`flex flex-col md:items-stretch ${right ? "md:flex-row-reverse" : "md:flex-row"}`}>
                        {/* Photo with slanted blue shape and gold edge */}
                        <div className="relative z-10 mx-auto h-[265px] w-full max-w-[380px] shrink-0 md:w-[380px]">
                          <div className={`absolute inset-y-0 left-9 right-9 -skew-x-[14deg] rounded-3xl bg-[#D4A12A] ${right ? "-translate-x-1.5" : "translate-x-1.5"}`} aria-hidden="true" />
                          <div className="absolute inset-y-0 left-9 right-9 -skew-x-[14deg] rounded-3xl bg-gradient-to-br from-[#0B2557] to-[#14427F]" aria-hidden="true" />
                          {/* Photo is not skewed, so it stays sharp */}
                          <div className="absolute inset-0 overflow-hidden [clip-path:polygon(18%_0,99%_0,82%_100%,1%_100%)]">
                            <div className="absolute -bottom-20 left-0 right-0 top-4">
                              <SafeImage src={leader.photo} alt={`${leader.name}, ${leader.role}`} fill sizes="700px" className="object-contain object-bottom" fallbackClassName="!bg-transparent" />
                            </div>
                          </div>
                        </div>
                        {/* Message */}
                        <div className={`relative flex-1 md:mt-2 ${right ? "md:-mr-16" : "md:-ml-16"}`}>
                          <div className="absolute inset-y-0 left-6 right-6 -skew-x-[14deg] rounded-3xl bg-[#F1F4FA]" aria-hidden="true" />
                          <div className={`relative px-10 py-6 ${right ? "md:pl-20 md:pr-24" : "md:pl-28 md:pr-14"}`}>
                            <h3 className="font-heading text-2xl font-bold text-[#0B1550]">{leader.name}</h3>
                            <p className="mt-1 text-base text-muted">{leader.role}</p>
                            <span className="mt-3 block h-1 w-14 bg-[#D4A12A]" aria-hidden="true" />
                            <div className="mt-4 flex gap-4">
                              <span className="font-serif text-6xl leading-[0.8] text-navy/40" aria-hidden="true">&ldquo;</span>
                              <p className="text-[15px] leading-7 text-[#1f2937]">{leader.quote}</p>
                            </div>
                            <button type="button" onClick={() => setSelected(leader)} className="group ml-10 mt-3 flex items-center gap-2 text-sm font-bold text-[#0B1550]">
                              Read More <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Vision & Mission: slim banner */}
          <section className="bg-white py-24">
            <Reveal className="mx-auto max-w-[1240px] px-6 lg:px-10">
              <div className="relative overflow-hidden rounded-3xl border border-navy/10 bg-gradient-to-r from-[#EEF5FF] to-white p-8 shadow-card lg:p-12">
                <svg viewBox="0 0 240 160" className="pointer-events-none absolute bottom-0 right-0 hidden h-40 w-60 text-[#2BA5F7]/15 lg:block" fill="currentColor" aria-hidden="true">
                  <path d="M0 160V120h22v40zm28 0V95h18v65zm24 0V70h16v90zm22 0v-55h24v55zm30 0V55l8-12 8 12v105zm22 0V40l6-40 6 40v120zm18 0V80h22v80zm28 0V60h18v100zm24 0v-70h22v70z" />
                </svg>
                <div className="relative grid gap-10 lg:grid-cols-[320px_1fr] lg:items-center">
                  <div className="lg:border-r lg:border-navy/10 lg:pr-10">
                    <p className={EYEBROW}>Our Vision &amp; Mission</p>
                    <h2 className="mt-3 font-heading text-3xl font-bold leading-snug text-navy">Where we are going, and how.</h2>
                    <span className="mt-5 block h-1 w-16 rounded-full bg-[#1565D8]" aria-hidden="true" />
                  </div>
                  <div className="space-y-8 lg:pr-44">
                    {[
                      { name: "Our Vision", Icon: Eye, text: vision.description },
                      { name: "Our Mission", Icon: Target, text: mission.description },
                    ].map(({ name, Icon, text }) => (
                      <div key={name} className="flex gap-5">
                        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#0B1F5C] text-white">
                          <Icon className="h-6 w-6" aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="font-heading text-lg font-bold text-navy">{name}</h3>
                          <p className="mt-1 text-[15px] leading-7 text-muted">{text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </section>

          {/* Journey */}
          <section className="bg-surface py-24">
            <div className={WRAP}>
              <div className="text-center">
                <p className={EYEBROW}>Our Journey</p>
                <h2 className={HEADING}>The GTCGlobal Success Story</h2>
              </div>
              <div className="mt-12">
                {JOURNEY.map((item) => (
                  <Reveal key={item.step} className="grid gap-4 border-b border-navy/10 py-14 md:grid-cols-2">
                    <p className="text-7xl font-bold text-navy/40 md:text-center lg:text-[96px]">{item.step}</p>
                    <div>
                      <h3 className="text-lg font-bold text-navy">{item.title}</h3>
                      <p className={`mt-2 ${BODY}`}>{item.text}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* Two large cards */}
          <section className={`${WRAP} grid gap-6 py-20 md:grid-cols-2`}>
            {EXPLORE.map((card) => (
              <Link key={card.href} href={card.href} className="group relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-3xl bg-navy-dark p-8 text-white shadow-card lg:p-12">
                <SafeImage src={card.image} alt="" fill sizes="(min-width: 768px) 700px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030D1C] via-[#030D1C]/35 to-transparent" aria-hidden="true" />
                <div className="relative">
                  <span className="block h-1 w-12 rounded-full bg-[#2BA5F7] transition-all duration-300 group-hover:w-24" aria-hidden="true" />
                  <h3 className="mt-5 text-2xl font-bold lg:text-3xl">{card.title}</h3>
                  <p className="mt-3 max-w-md text-base leading-7 text-white/85">{card.text}</p>
                  <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-navy">
                    {card.cta} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </section>

          {/* Stats */}
          <section className="border-t border-navy/10 bg-white py-14">
            <div className="mx-auto grid max-w-[1100px] grid-cols-2 gap-8 px-6 text-center md:grid-cols-4">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="font-heading text-4xl font-bold text-navy lg:text-5xl">{stat.value}</p>
                  <p className="mt-2 text-sm font-semibold text-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Leader message popup */}
          {selected && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4" onClick={() => setSelected(null)}>
              <div role="dialog" aria-modal="true" aria-label={selected.name} onClick={(e) => e.stopPropagation()} className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-8">
                <button type="button" onClick={() => setSelected(null)} aria-label="Close" className="absolute right-4 top-4 rounded-full bg-navy p-2 text-white">
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
                <p className={EYEBROW}>{selected.role}</p>
                <h3 className="mt-2 pr-10 font-heading text-2xl font-bold text-navy">{selected.name}</h3>
                <p className="mt-5 text-[15px] leading-8 text-muted">{selected.message}</p>
                <div className="mt-6 flex gap-2 border-t border-navy/10 pt-5">
                  {SOCIALS.map(({ label, Icon }) => (
                    <a key={label} href="#" aria-label={`${selected.name} on ${label}`} className="flex h-9 w-9 items-center justify-center rounded-full bg-surface text-navy hover:bg-navy hover:text-white">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          )}

          <CTABanner />
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </QuoteProvider>
  );
}