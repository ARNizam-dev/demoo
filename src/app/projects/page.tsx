"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Clock, MapPin, Users, X } from "lucide-react";
import { CLIENTS_PARTNERS_DATA, FEATURED_PROJECTS, PROJECTS_HEADER, type ProjectItem } from "@/data/content";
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
  { title: "Infrastructure & Transport", text: "Manpower for airport, rail and metro works.", image: "/images/rail.jpg" },
  { title: "Civil & Construction", text: "Engineers, supervisors and skilled site crews.", image: "/images/manpower-division.jpg" },
  { title: "Mechanical & MEP", text: "HVAC, electrical, welding and pipe fitting trades.", image: "/images/service-mechanical.jpg" },
  { title: "Onshore & Offshore Facilities", text: "Camp, catering, cleaning and maintenance teams.", image: "/images/service-offshore.jpg" },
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
  const [selected, setSelected] = useState<ProjectItem | null>(null);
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

            <div className="mt-10 grid gap-8 md:grid-cols-2">
              {projects.map((project) => (
                <Reveal key={project.id}>
                  <button type="button" onClick={() => setSelected(project)} className="group relative flex h-[360px] w-full flex-col justify-end overflow-hidden rounded-2xl bg-navy-dark text-left text-white shadow-card">
                    <SafeImage src={project.image} alt={project.alt} fill sizes="(min-width: 768px) 600px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#030D1C] via-[#061440]/50 to-transparent" />
                    <div className="relative p-7">
                      <p className="flex items-center gap-1 text-xs font-semibold text-[#2BA5F7]">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> {project.location}
                      </p>
                      <h2 className="mt-2 font-heading text-xl font-bold">{project.title}</h2>
                      <span className="mt-3 flex items-center gap-2 text-sm font-semibold text-[#FFD21E]">
                        View Details <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </span>
                    </div>
                  </button>
                </Reveal>
              ))}
            </div>
          </section>

          {/* Sectors */}
          <section className="mx-auto max-w-[1240px] px-6 py-16 lg:px-10">
            <h2 className="text-center font-heading text-3xl font-bold text-navy">Sectors We Support</h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {SECTORS.map((sector) => (
                <Reveal key={sector.title}>
                  <div className="h-full overflow-hidden rounded-2xl bg-white shadow-card">
                    <div className="relative h-44">
                      <SafeImage src={sector.image} alt={sector.title} fill sizes="(min-width: 1024px) 300px, 100vw" className="object-cover" />
                    </div>
                    <div className="p-5">
                      <h3 className="font-heading text-lg font-bold text-navy">{sector.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-muted">{sector.text}</p>
                    </div>
                  </div>
                </Reveal>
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

          {/* Process */}
          <section className="bg-white py-16">
            <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
              <h2 className="text-center font-heading text-3xl font-bold text-navy">How We Deliver</h2>
              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {STEPS.map((step, i) => (
                  <div key={step.title} className="rounded-2xl border-t-4 border-[#2BA5F7] bg-surface p-6">
                    <p className="font-heading text-4xl font-bold text-navy/20">0{i + 1}</p>
                    <h3 className="mt-3 font-heading text-lg font-bold text-navy">{step.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-muted">{step.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Clients */}
          <section className="mx-auto max-w-[1240px] px-6 py-16 lg:px-10">
            <h2 className="text-center font-heading text-3xl font-bold text-navy">Our Clients</h2>
            <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
              {CLIENTS_PARTNERS_DATA.clients.map((client) => (
                <div key={client.title} className="flex items-center justify-center rounded-xl border border-navy/10 bg-white px-4 py-6 text-center font-heading text-sm font-bold text-navy">
                  {client.title}
                </div>
              ))}
            </div>
          </section>

          {/* Details popup */}
          {selected && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4" onClick={() => setSelected(null)}>
              <div role="dialog" aria-modal="true" aria-label={selected.title} onClick={(e) => e.stopPropagation()} className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white">
                <div className="relative h-60">
                  <SafeImage src={selected.image} alt={selected.alt} fill sizes="680px" className="object-cover" />
                  <button type="button" onClick={() => setSelected(null)} aria-label="Close" className="absolute right-3 top-3 rounded-full bg-navy p-2 text-white">
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
                <div className="p-7">
                  <h3 className="font-heading text-2xl font-bold text-navy">{selected.title}</h3>
                  <p className="mt-1 text-sm font-semibold text-muted">{selected.client} · {selected.location}</p>
                  <p className="mt-4 text-sm leading-7 text-muted">{selected.scopeOfWork}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {selected.servicesProvided.map((service) => (
                      <span key={service} className="rounded-full bg-surface px-3 py-1 text-xs font-medium text-navy">{service}</span>
                    ))}
                  </div>
                  <div className="mt-5 flex gap-6 border-t border-navy/10 pt-4 text-sm font-semibold text-navy">
                    <span className="flex items-center gap-2"><Users className="h-4 w-4" aria-hidden="true" /> {selected.personnelDeployed}</span>
                    <span className="flex items-center gap-2"><Clock className="h-4 w-4" aria-hidden="true" /> {selected.duration}</span>
                  </div>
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