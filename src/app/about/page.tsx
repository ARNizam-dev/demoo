"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";
import { ABOUT_CONTENT } from "@/data/content";
import { CTABanner } from "@/components/layout/CTABanner";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ClientsAndCertifications } from "@/components/sections/ClientsAndCertifications";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { QuoteProvider } from "@/components/ui/QuoteModal";
import { SafeImage } from "@/components/ui/SafeImage";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";

const LEADERS = [
  {
    name: "Mr. Marjan Marzook",
    role: "Co-Founder & Director",
    photo: "/images/team/marjan-marzook.jpg",
    message:
      "From the start, our strength has been a team that treats every client challenge as its own. We listen carefully, respond quickly and stand behind the people we deploy.",
  },
  {
    name: "Mr. Shammas Haris",
    role: "Co-Founder & Director",
    photo: "/images/team/shammas-haris.jpg",
    message:
      "Our reputation is built on every site we serve. We want every partnership to rest on clear communication, fair dealing and work we can be proud of.",
  },
  {
    name: "Ms. Fathima Marjan",
    role: "Managing Director",
    photo: "/images/team/fathima-gafoor.jpg",
    message:
      "Good service begins with listening. We study what each project needs, plan the right workforce and stay accountable from mobilisation to handover.",
  },
  {
    name: "Ms. Munazza Shammas",
    role: "Managing Director",
    photo: "/images/team/munazza-shammas.jpg",
    message:
      "Behind every project are people who deserve respect and support. We plan carefully and deliver what we promise, with safety and integrity.",
  },
];

const WRAP = "mx-auto max-w-[1240px] px-6 lg:px-10";
const EYEBROW = "text-xs font-semibold uppercase tracking-wide text-navy sm:text-sm";
const HEADING = "mt-3 text-3xl font-bold leading-tight tracking-tight text-navy-dark sm:text-4xl";
const BODY = "text-sm leading-relaxed text-slate-500 sm:text-[15px]";

const ease = [0.22, 1, 0.36, 1] as const;

function Slide({ children, from = 0, className = "" }: { children: React.ReactNode; from?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, x: from, y: from ? 0 : 50 }} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.9, ease }}>
      {children}
    </motion.div>
  );
}

function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  const target = parseInt(value, 10);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, target, { duration: 1.8, onUpdate: (v) => setN(Math.round(v)) });
    return () => controls.stop();
  }, [inView, target]);
  return <span ref={ref}>{n}{value.replace(/^\d+/, "")}</span>;
}

export default function AboutPage() {
  const [open, setOpen] = useState("");

  return (
    <QuoteProvider>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1 bg-white">
          <section className="relative bg-navy-dark pb-32 pt-56 text-white">
            <SafeImage src="/images/banner-about.jpg" alt="" fill priority sizes="100vw" className="object-cover opacity-40" fallbackClassName="!bg-navy-dark" />
            <div className="relative mx-auto max-w-[1240px] px-6 lg:px-10">
              <p className="text-sm font-bold uppercase tracking-wider text-white">About GTCGlobal</p>
              <h1 className="mt-3 max-w-3xl font-heading text-3xl font-bold leading-snug sm:text-5xl">The People Behind the UAE&apos;s Working Sites</h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-white/80">We supply skilled manpower and manage facilities for energy, construction, hospitality and commercial clients.</p>
            </div>
          </section>

          {/* Image and content rows */}
          {[
            { tag: "Who we are", title: "Manpower and facilities, handled by one team.", text: `${ABOUT_CONTENT.description} ${ABOUT_CONTENT.history}`, image: ABOUT_CONTENT.image, bg: "bg-white" },
          ].map((row, i) => (
            <section key={row.tag} className={`overflow-hidden py-24 ${row.bg}`}>
              <div className={`${WRAP} grid items-center gap-14 lg:grid-cols-2`}>
                <Slide from={i % 2 ? 80 : -80} className={`relative ${i % 2 ? "lg:order-2" : ""}`}>
                  <motion.span aria-hidden="true" className={`absolute -left-5 -top-5 h-32 w-32 rounded-3xl bg-navy`} animate={{ y: [0, -14, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} />
                  <div className="group relative h-[320px] overflow-hidden rounded-3xl shadow-card sm:h-[440px]">
                    <SafeImage src={row.image} alt={row.tag} fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  </div>
                </Slide>
                <Slide>
                  <p className={`text-sm font-bold uppercase tracking-widest text-navy`}>{row.tag}</p>
                  <h2 className={`mt-3 text-3xl font-bold leading-tight sm:text-4xl text-navy-dark`}>{row.title}</h2>
                  <motion.span className={`mt-5 block h-1.5 rounded-full bg-navy`} initial={{ width: 0 }} whileInView={{ width: 96 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.4 }} />
                  <p className={`mt-6 text-base leading-8 text-slate-600`}>{row.text}</p>
                </Slide>
              </div>
            </section>
          ))}

          {/* Vision and Mission together */}
          <section className="overflow-hidden bg-surface py-24">
            <div className={`${WRAP} grid items-center gap-14 lg:grid-cols-2`}>
              <Slide from={80} className="group relative lg:order-2 h-[340px] overflow-hidden rounded-3xl shadow-card sm:h-[440px]">
                <SafeImage src="/images/vision-mission.jpg" alt="GTCGlobal team at work" fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
              </Slide>
              <Slide>
                <p className="text-sm font-bold uppercase tracking-widest text-navy">Vision &amp; Mission</p>
                <h2 className={HEADING}>Where we are going, and how.</h2>
                {[
                  { name: "Our Vision", text: ABOUT_CONTENT.pillars[1].description },
                  { name: "Our Mission", text: ABOUT_CONTENT.pillars[0].description },
                ].map((item) => (
                  <div key={item.name} className="mt-6 rounded-2xl border-l-4 border-navy bg-white p-7 shadow-card transition-transform duration-300 hover:-translate-y-1">
                    <h3 className="text-xl font-bold text-navy">{item.name}</h3>
                    <p className="mt-3 text-[15px] leading-7 text-slate-600">{item.text}</p>
                  </div>
                ))}
              </Slide>
            </div>
          </section>

          {/* Numbers */}
          <section className="bg-navy-dark py-16 text-white">
            <div className={`${WRAP} grid grid-cols-2 gap-8 text-center md:grid-cols-4`}>
              {[["5+", "Years of Experience"], ["100+", "Completed Projects"], ["20+", "Ongoing Projects"], ["500+", "Skilled Professionals"]].map(([value, label]) => (
                <Slide key={label}>
                  <p className="text-5xl font-bold"><CountUp value={value} /></p>
                  <p className="mt-2 text-sm font-semibold text-white/85">{label}</p>
                </Slide>
              ))}
            </div>
          </section>

          {/* Leadership */}
          <section className="bg-navy py-20">
            <div className={WRAP}>
              <div className="text-center">
                <p className="text-xs font-semibold uppercase tracking-wide text-white/70 sm:text-sm">Leadership</p>
                <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">The People Who Lead GTCGlobal</h2>
              </div>
              <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {LEADERS.map((leader) => {
                  const isOpen = open === leader.name;
                  return (
                    <Reveal key={leader.name} className="group relative flex h-full flex-col items-center overflow-hidden bg-white px-6 pb-14 pt-12 text-center transition-shadow hover:shadow-card">
                      <div className="relative aspect-square w-full max-w-[220px] bg-gradient-to-br from-[#8E9095] to-[#ECEDEF]">
                        <SafeImage src={leader.photo} alt={`${leader.name}, ${leader.role}`} fill sizes="220px" className="object-cover object-top mix-blend-multiply" />
                      </div>
                      <h3 className="mt-7 text-xl font-bold text-navy">{leader.name}</h3>
                      <p className="mt-1 text-sm text-navy">{leader.role}</p>
                      <span className="my-6 h-px w-full bg-navy/10" />
                      {isOpen && <p className="mb-5 text-sm leading-6 text-navy">{leader.message}</p>}
                      <button type="button" onClick={() => setOpen(isOpen ? "" : leader.name)} aria-expanded={isOpen} className="mt-auto text-sm font-semibold text-navy underline underline-offset-4">
                        {isOpen ? "Read Less" : "Read More"}
                      </button>
                      {/* Corner accent */}
                      <span className="pointer-events-none absolute bottom-0 right-0 h-24 w-24 bg-navy opacity-0 transition-opacity [clip-path:polygon(100%_0,100%_100%,0_100%)] group-hover:opacity-100" aria-hidden="true">
                        <span className="absolute bottom-4 right-4 flex h-8 w-8 items-center justify-center rounded-full border border-white text-white">
                          <ChevronRight className="h-4 w-4" />
                        </span>
                      </span>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>

          <ClientsAndCertifications />

          <div className={`${WRAP} flex flex-wrap justify-center gap-4 py-14`}>
            <Link href="/projects" className="inline-flex items-center gap-2 rounded-full bg-navy px-7 py-4 text-sm font-bold text-white">
              See our projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/careers" className="inline-flex items-center gap-2 rounded-full border border-navy px-7 py-4 text-sm font-bold text-navy">
              Careers at GTCGlobal <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <CTABanner />
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </QuoteProvider>
  );
}