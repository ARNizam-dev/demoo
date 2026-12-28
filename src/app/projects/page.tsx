"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Clock, MapPin, Users } from "lucide-react";
import { FEATURED_PROJECTS, PROJECTS_HEADER } from "@/data/content";
import { CTABanner } from "@/components/layout/CTABanner";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { QuoteProvider } from "@/components/ui/QuoteModal";
import { SafeImage } from "@/components/ui/SafeImage";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";

const STATS = [
  { value: "100+", label: "Completed Projects" },
  { value: "20+", label: "Ongoing Projects" },
  { value: "500+", label: "Skilled Professionals" },
  { value: "5+", label: "Years of Experience" },
];
const STEPS = [
  { title: "Requirement", text: "Share your scope, trades and timeline." },
  { title: "Planning", text: "We match the right people and services." },
  { title: "Mobilisation", text: "Teams are inducted and deployed to site." },
  { title: "Support", text: "We stay involved until handover." },
];

const SECTORS = [
  { title: "Infrastructure & Transport", text: "Manpower for airport, rail and metro works.", image: "/images/sector-transport.jpg" },
  { title: "Civil & Construction", text: "Engineers, supervisors and skilled site crews.", image: "/images/sector-civil.jpg" },
  { title: "Mechanical & MEP", text: "HVAC, electrical, welding and pipe fitting trades.", image: "/images/sector-mep.jpg" },
  { title: "Onshore & Offshore Facilities", text: "Camp, catering, cleaning and maintenance teams.", image: "/images/sector-offshore.jpg" },
];
const TRADES = [
  "Civil Engineers", "Safety Officers", "Welders & Fabricators", "Pipe Fitters", "Electricians", "HVAC Specialists",
  "MEP Technicians", "Camp Bosses & Coordinators", "Facility Maintenance Technicians", "Industrial Cleaners",
];
const SAFETY = [
  "Site induction before deployment",
  "PPE checks for every team",
  "Regular toolbox talks",
  "HSE supervision on site",
];

export default function ProjectsPage() {
  const [filter, setFilter] = useState("All");
  const locations = ["All", ...Array.from(new Set(FEATURED_PROJECTS.map((p) => p.location)))];
  const projects = FEATURED_PROJECTS.filter((p) => filter === "All" || p.location === filter);

  return (
    <QuoteProvider>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1 bg-surface">
          {/* Banner: change the image path below */}
          <section className="relative bg-navy-dark pb-32 pt-56 text-white">
            <SafeImage src="/images/banner-projects.jpg" alt="" fill priority sizes="100vw" className="object-cover opacity-40" fallbackClassName="!bg-navy-dark" />
            <div className="relative mx-auto max-w-[1240px] px-6 lg:px-10">
              <p className="text-sm font-bold uppercase tracking-wider text-[#2BA5F7]">{PROJECTS_HEADER.label}</p>
              <h1 className="mt-3 max-w-3xl font-heading text-3xl font-bold leading-snug sm:text-5xl">{PROJECTS_HEADER.heading}</h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-white/80">{PROJECTS_HEADER.description}</p>
            </div>
          </section>

          {/* Stats */}
          <div className="relative mx-auto -mt-16 grid max-w-[1100px] grid-cols-2 gap-px overflow-hidden rounded-2xl bg-navy/10 shadow-card md:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="bg-white px-4 py-8 text-center">
                <p className="font-heading text-3xl font-bold text-navy">{stat.value}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-muted">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Filter and cards */}
          <section className="mx-auto max-w-[1240px] px-6 py-16 lg:px-10">
            <div className="flex flex-wrap justify-center gap-2">
              {locations.map((location) => (
                <button key={location} type="button" onClick={() => setFilter(location)} aria-pressed={filter === location}
                  className={`rounded-full border px-4 py-2 text-xs font-bold transition-colors ${filter === location ? "border-navy bg-navy text-white" : "border-navy/15 bg-white text-navy hover:border-navy"}`}>
                  {location}
                </button>
              ))}
            </div>

            {/* One project per row: text and photo swap sides */}
            <div className="mt-12 space-y-12">
              {projects.map((project, i) => {
                const photoLeft = i % 2 === 1;
                return (
                  <Reveal key={project.id}>
                    <article className="grid overflow-hidden rounded-3xl bg-white shadow-card lg:grid-cols-2">
                      <div className="p-8 lg:p-12">
                        <p className="flex items-center gap-1 text-sm font-semibold text-[#2BA5F7]">
                          <MapPin className="h-4 w-4" aria-hidden="true" /> {project.location}
                        </p>
                        <h2 className="mt-3 font-heading text-2xl font-bold text-navy lg:text-3xl">{project.title}</h2>
                        <p className="mt-1 text-sm font-semibold text-muted">{project.client}</p>
                        <p className="mt-4 text-[15px] leading-8 text-muted">{project.scopeOfWork}</p>
                        <div className="mt-5 flex flex-wrap gap-2">
                          {project.servicesProvided.map((service) => (
                            <span key={service} className="rounded-full bg-surface px-3 py-1 text-xs font-medium text-navy">{service}</span>
                          ))}
                        </div>
                        <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 border-t border-navy/10 pt-5 text-sm font-semibold text-navy">
                          <span className="flex items-center gap-2"><Users className="h-4 w-4" aria-hidden="true" /> {project.personnelDeployed}</span>
                          <span className="flex items-center gap-2"><Clock className="h-4 w-4" aria-hidden="true" /> {project.duration}</span>
                        </div>
                      </div>
                      <div className={`relative min-h-[300px] bg-navy-dark lg:min-h-[420px] ${photoLeft ? "lg:order-first" : ""}`}>
                        <SafeImage src={project.image} alt={project.alt} fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </section>

          {/* Sectors */}
          <section className="mx-auto max-w-[1240px] px-6 py-20 lg:px-10">
            <div className="text-center">
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#2BA5F7]">Where We Work</p>
              <h2 className="mt-3 font-heading text-3xl font-bold text-navy lg:text-[42px]">Sectors We Support</h2>
              <span className="mx-auto mt-5 block h-1 w-24 rounded-full bg-[#D4A12A]" aria-hidden="true" />
            </div>
            <div className="mt-12 grid gap-7 md:grid-cols-2">
              {SECTORS.map((sector, i) => (
                <motion.div
                  key={sector.title}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.7, delay: (i % 2) * 0.15, ease: "easeOut" }}
                >
                  <div className="group relative h-[340px] overflow-hidden rounded-3xl bg-navy-dark shadow-card">
                    <SafeImage src={sector.image} alt={sector.title} fill sizes="(min-width: 768px) 600px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#061440] via-[#061440]/40 to-transparent" aria-hidden="true" />
                    <span className="absolute right-6 top-5 font-heading text-5xl font-bold text-white/80 drop-shadow-lg">0{i + 1}</span>
                    <div className="absolute inset-x-0 bottom-0 p-8 text-white">
                      <span className="block h-1 w-12 rounded-full bg-[#D4A12A] transition-all duration-500 group-hover:w-28" aria-hidden="true" />
                      <h3 className="mt-4 font-heading text-2xl font-bold">{sector.title}</h3>
                      <p className="mt-2 max-w-md text-[15px] leading-7 text-white/90">{sector.text}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Trades and safety */}
          <section className="bg-navy-dark py-16 text-white">
            <div className="mx-auto grid max-w-[1240px] gap-12 px-6 lg:grid-cols-2 lg:px-10">
              <div>
                <h2 className="font-heading text-3xl font-bold">Trades We Deploy</h2>
                <div className="mt-8 flex flex-wrap gap-3">
                  {TRADES.map((trade) => (
                    <span key={trade} className="rounded-full border border-white/20 px-4 py-2 text-sm">{trade}</span>
                  ))}
                </div>
              </div>
              <div>
                <h2 className="font-heading text-3xl font-bold">Safety On Every Site</h2>
                <ul className="mt-8 space-y-4">
                  {SAFETY.map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2BA5F7]" aria-hidden="true" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Process: small animated steps */}
          <section className="bg-white py-12">
            <div className="mx-auto max-w-[900px] px-6">
              <h2 className="text-center font-heading text-2xl font-bold text-navy">How We Deliver</h2>
              <div className="relative mt-8 grid grid-cols-2 gap-y-8 md:grid-cols-4">
                {/* line that draws itself */}
                <motion.div
                  className="absolute left-[12.5%] right-[12.5%] top-6 hidden h-0.5 origin-left bg-[#2BA5F7] md:block"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 1 }}
                  transition={{ duration: 1.6, ease: "easeInOut" }}
                  aria-hidden="true"
                />
                {STEPS.map((step, i) => (
                  <motion.div
                    key={step.title}
                    className="relative px-2 text-center"
                    initial={{ opacity: 0, scale: 0.4 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ type: "spring", stiffness: 220, damping: 16, delay: i * 0.4 }}
                  >
                    <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border-4 border-white bg-navy text-sm font-bold text-white shadow-card">
                      0{i + 1}
                    </span>
                    <h3 className="mt-3 font-heading text-base font-bold text-navy">{step.title}</h3>
                    <p className="mt-1 text-xs leading-5 text-muted">{step.text}</p>
                  </motion.div>
                ))}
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