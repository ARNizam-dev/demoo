"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Facebook, Globe, Instagram, Linkedin, Target, TrendingUp, X } from "lucide-react";
import { ABOUT_CONTENT } from "@/data/content";
import { CTABanner } from "@/components/layout/CTABanner";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { QuoteProvider } from "@/components/ui/QuoteModal";
import { SafeImage } from "@/components/ui/SafeImage";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";

// Leave a path empty ("") to show a blank box
const ABOUT_IMAGE = "/images/about-tower.jpg";
const EXPLORE = [
  { title: "Our Business Solutions", text: "Manpower and facilities management under one partner.", href: "/#services", cta: "Explore Services", image: "/images/manpower.jpg" },
  { title: "Careers at GTCGlobal", text: "Join our teams on leading UAE projects.", href: "/careers", cta: "View Openings", image: "/images/engineering_tech.jpg" },
];
// Years are SAMPLES: replace with the company's real years
const JOURNEY = [
  { step: "2021", title: "The Beginning", text: "GTCGlobal was founded in the UAE to connect demanding industrial projects with reliable technical talent." },
  { step: "2022", title: "Two Core Divisions", text: "Our work grew into Manpower Solutions and Facilities Management." },
  { step: "2024", title: "Proven Delivery", text: "Over 5+ years we have supported 100+ completed projects." },
  { step: "2026", title: "Today", text: "500+ skilled professionals and 20+ ongoing projects across the Emirates." },
];
// Change this path to use another Vision & Mission photo
const VISION_IMAGE = "/images/engineering_tech.jpg";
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
   Photos: public/images/team/, then set photo: "/images/team/name.jpg" */
const LEADERS = [
  {
    name: "Mr. Marjan Marzook",
    role: "Co-Founder & Director",
    label: "Co-Founder & Director's Message",
    title: "Honest Service, Lasting Results",
    photo: "/images/team/marjan-marzook.jpg",
    message:
      "From the start, our strength has been a team that treats every client challenge as its own. We supply skilled people and dependable facility support so that your projects stay safe, compliant and on schedule. Our aim is simple: to be a partner you can rely on through every stage of a project. We listen carefully, respond quickly and stand behind the people we deploy, from manpower supply to facilities management.",
  },
  {
    name: "Mr. Shammas Haris",
    role: "Co-Founder & Director",
    label: "Co-Founder & Director's Message",
    title: "Building Trust Through Work",
    photo: "/images/team/shammas-haris.jpg",
    message:
      "Our reputation is built on every site we serve. We focus on understanding what each client needs, sending people who are ready for the job and staying involved after they arrive. As we grow across the UAE, we want every partnership to rest on clear communication, fair dealing and work that we can be proud of.",
  },
  {
    name: "Ms. Fathima Marjan",
    role: "Managing Director",
    label: "Managing Director's Message",
    title: "Committed to Excellence",
    photo: "/images/team/fathima-gafoor.jpg",
    message:
      "We believe good service begins with listening. We study what each project needs, plan the right workforce and stay accountable from mobilisation to handover. We would be proud to be your partner. Our objective is to bring together careful planning and a client-first approach so that every business we serve can reach its goals. We look for practical solutions, review them closely and keep improving the way we work.",
  },
  {
    name: "Ms. Munazza Shammas",
    role: "Managing Director",
    label: "Managing Director's Message",
    title: "People at the Centre",
    photo: "/images/team/munazza-shammas.jpg",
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

          {/* About company */}
          <Reveal className={`${WRAP} grid items-center gap-10 py-24 md:grid-cols-[480px_1fr] max-lg:md:grid-cols-2`}>
            <div className="relative aspect-[5/4] w-full bg-[#E7E8E4]">
              {ABOUT_IMAGE && <SafeImage src={ABOUT_IMAGE} alt="GTCGlobal" fill sizes="(min-width: 768px) 480px, 100vw" className="object-cover" />}
            </div>
            <div>
              <h2 className={HEADING}>About GTCGlobal</h2>
              <p className={`mt-6 ${BODY}`}>
                {ABOUT_CONTENT.history} GTCGlobal is a single point of contact for workforce supply and facility support. We serve energy,
                construction, hospitality and commercial clients with trained people, clear processes and a strong
                safety culture. Our team includes experienced people who understand the difficulties that come up when running a project or a facility. We make it our job to deliver practical answers, so that you can concentrate on growing your business while we take care of the workforce and the site support behind it.
              </p>
            </div>
          </Reveal>

          {/* Vision & Mission: one box, text left, image right */}
          <section className="bg-surface py-24">
            <Reveal className="mx-auto max-w-[1240px] px-6 lg:px-10">
              <div className="grid overflow-hidden rounded-3xl bg-white shadow-card lg:grid-cols-2">
                <div className="p-8 lg:p-14">
                  <p className={EYEBROW}>Vision &amp; Mission</p>
                  <h2 className={HEADING}>Where we are going, and how.</h2>
                  <div className="mt-8 divide-y divide-navy/10">
                    {[
                      { name: "Our Vision", Icon: Target, text: vision.description },
                      { name: "Our Mission", Icon: TrendingUp, text: mission.description },
                    ].map(({ name, Icon, text }) => (
                      <div key={name} className="flex gap-5 py-7">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy text-white">
                          <Icon className="h-6 w-6" aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="font-heading text-xl font-bold text-navy">{name}</h3>
                          <p className="mt-2 text-[15px] leading-8 text-muted">{text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="relative min-h-[320px] bg-navy-dark">
                  <SafeImage src={VISION_IMAGE} alt="GTCGlobal team at work" fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
                </div>
              </div>
            </Reveal>
          </section>

          {/* Leadership */}
          <section className="bg-white py-24">
            <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
              <div className="text-center">
                <p className={EYEBROW}>Leadership</p>
                <h2 className={HEADING}>The People Who Lead GTCGlobal</h2>
              </div>
              <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {LEADERS.map((leader) => (
                  <Reveal key={leader.name}>
                    <button type="button" onClick={() => setSelected(leader)} className="group block w-full overflow-hidden rounded-2xl border border-navy/10 bg-white text-left shadow-card transition-transform duration-300 hover:-translate-y-2">
                      <div className="relative aspect-[4/5] bg-surface">
                        <SafeImage src={leader.photo} alt={`${leader.name}, ${leader.role}`} fill sizes="(min-width: 1024px) 290px, (min-width: 640px) 50vw, 100vw" className="object-cover object-top" />
                      </div>
                      <div className="border-t-4 border-[#2BA5F7] p-5">
                        <h3 className="font-heading text-lg font-bold text-navy">{leader.name}</h3>
                        <p className="mt-1 text-sm text-muted">{leader.role}</p>
                        <span className="mt-4 flex items-center gap-2 text-sm font-bold text-navy">
                          Read More <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                        </span>
                      </div>
                    </button>
                  </Reveal>
                ))}
              </div>
            </div>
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
                <div className="absolute inset-0 bg-gradient-to-t from-[#030D1C] via-[#030D1C]/60 to-transparent" aria-hidden="true" />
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