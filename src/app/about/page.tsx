"use client";

import Link from "next/link";
import { Raleway } from "next/font/google";
import { ArrowRight, Facebook, Globe, Instagram, Linkedin, Target, TrendingUp } from "lucide-react";
import { ABOUT_CONTENT, CLIENTS_PARTNERS_DATA } from "@/data/content";
import { CTABanner } from "@/components/layout/CTABanner";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { QuoteProvider } from "@/components/ui/QuoteModal";
import { SafeImage } from "@/components/ui/SafeImage";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";

const raleway = Raleway({ subsets: ["latin"], display: "swap" });

// Leave a path empty ("") to show a blank box
const HERO_IMAGE = "/images/about-hero.jpg";
const ABOUT_IMAGE = "/images/about-tower.jpg";
const VIDEO_ID = ""; // YouTube video ID, e.g. the part after "watch?v="
const GALLERY = ["", "", "", "", "", "", "", ""]; // gallery image paths
const EXPLORE = [
  { title: "Our Business Solutions", text: "Manpower and facilities management under one partner.", href: "/#services", image: "" },
  { title: "Careers at GTCGlobal", text: "Join our teams on leading UAE projects.", href: "/careers", image: "" },
];
// Years are SAMPLES: replace with the company's real years
const JOURNEY = [
  { step: "2021", title: "The Beginning", text: "GTCGlobal was founded in the UAE to connect demanding industrial projects with reliable technical talent." },
  { step: "2022", title: "Two Core Divisions", text: "Our work grew into Manpower Solutions and Facilities Management." },
  { step: "2024", title: "Proven Delivery", text: "Over 5+ years we have supported 100+ completed projects." },
  { step: "2026", title: "Today", text: "500+ skilled professionals and 20+ ongoing projects across the Emirates." },
];
const SOCIALS = [
  { label: "Website", Icon: Globe },
  { label: "Facebook", Icon: Facebook },
  { label: "Instagram", Icon: Instagram },
  { label: "LinkedIn", Icon: Linkedin },
];

/* ---------- EDIT HERE: 4 people ----------
   Photos: public/images/team/, then set photo: "/images/team/name.jpg" */
const LEADERS = [
  {
    name: "Ms. Fathima Gafoor",
    role: "Managing Director",
    label: "Managing Director's Message",
    title: "Committed to Excellence",
    photo: "/images/team/fathima-gafoor.jpg",
    message:
      "We believe good service begins with listening. We study what each project needs, plan the right workforce and stay accountable from mobilisation to handover. We would be proud to be your partner. Our objective is to bring together careful planning and a client-first approach so that every business we serve can reach its goals. We look for practical solutions, review them closely and keep improving the way we work.",
  },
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
    name: "Name Here",
    role: "Operations Director",
    label: "Operations Director's Message",
    title: "Ready When You Are",
    photo: "",
    message:
      "Delivery is where trust is earned. Our operations team focuses on trade testing, quick mobilisation and close site coordination, so the right technician reaches the right site at the right time. We keep communication open with every client and every crew. When plans change on site, we adjust quickly, support our teams on the ground and make sure the work continues without unnecessary delay.",
  },
  {
    name: "Name Here",
    role: "HSE & Quality Manager",
    label: "HSE Manager's Message",
    title: "Safety Comes First",
    photo: "",
    message:
      "Every worker deserves to return home safely. Inductions, toolbox talks, proper PPE and regular audits are part of our daily routine, not an afterthought. We train our people to speak up when something looks unsafe, and our supervisors act on it. Quality and welfare go together with safety, because a supported workforce does better and more careful work.",
  },
];

const WRAP = "mx-auto max-w-[1470px] px-6";
const EYEBROW = "text-base font-semibold text-[#2BA5F7] lg:text-lg";
const HEADING = "mt-3 text-3xl font-bold leading-tight text-[#111] lg:text-[44px]";
const BODY = "text-[15px] leading-8 text-muted lg:text-[17px] lg:leading-[36px]";

export default function AboutPage() {
  const [mission, vision] = ABOUT_CONTENT.pillars;

  const renderLeader = (leader: (typeof LEADERS)[number], index: number) => {
    const photoRight = index % 2 === 1;
    return (
      <Reveal key={leader.role} className={`mx-auto grid max-w-[1140px] items-center gap-10 px-6 py-10 ${photoRight ? "md:grid-cols-[1fr_340px]" : "md:grid-cols-[340px_1fr]"} md:gap-14`}>
        <div className={`relative mx-auto w-full max-w-[340px] ${photoRight ? "md:order-2" : ""}`}>
          <div className={`absolute inset-0 translate-y-4 rounded-2xl bg-navy ${photoRight ? "translate-x-4" : "-translate-x-4"}`} aria-hidden="true" />
          <div className="relative isolate aspect-[4/5] overflow-hidden rounded-2xl bg-[#EEF2F7]">
            {leader.photo && (
              <SafeImage src={leader.photo} alt={`${leader.name}, ${leader.role}`} fill sizes="340px" className="object-cover object-top mix-blend-multiply" />
            )}
          </div>
        </div>
        <div className="rounded-2xl border-t-4 border-[#2BA5F7] bg-white p-8 shadow-card lg:p-10">
          <p className={EYEBROW}>{leader.label}</p>
          <h2 className="mt-2 text-2xl font-bold text-navy lg:text-3xl">{leader.title}</h2>
          <p className="mt-5 text-[15px] leading-8 text-muted">{leader.message}</p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-navy/10 pt-5">
            <div>
              <p className="text-lg font-bold text-navy">{leader.name}</p>
              <p className="text-sm font-semibold text-muted">{leader.role}</p>
            </div>
            <div className="flex gap-2">
              {SOCIALS.map(({ label, Icon }) => (
                <a key={label} href="#" aria-label={`${leader.name} on ${label}`} className="flex h-9 w-9 items-center justify-center rounded-full bg-surface text-navy transition-colors hover:bg-navy hover:text-white">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    );
  };

  return (
    <QuoteProvider>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className={`flex-1 bg-white ${raleway.className}`}>
          {/* Hero with overlapping card */}
          <section className="relative">
            <div className="absolute inset-x-0 top-0 h-[767px] bg-navy-dark">
              {HERO_IMAGE && <SafeImage src={HERO_IMAGE} alt="" fill priority sizes="100vw" className="object-cover" />}
            </div>
            <div className={`relative ${WRAP} pt-72`}>
              <div className="max-w-[930px] bg-white p-8 lg:p-11">
                <p className={EYEBROW}>About Us</p>
                <h1 className={HEADING}>Building Reliable Teams for the UAE, Every Day</h1>
                <p className={`mt-6 ${BODY}`}>{ABOUT_CONTENT.description}</p>
                <p className={BODY}>{ABOUT_CONTENT.history} We supply both blue-collar and white-collar manpower and manage facilities for businesses that want one dependable partner. We are committed to supporting the UAE&apos;s goal of building a sustainable future, and we take pride in contributing to the projects that shape its infrastructure.</p>
              </div>
            </div>
          </section>

          {/* About company */}
          <Reveal className={`${WRAP} grid items-center gap-10 py-24 md:grid-cols-[730px_1fr] max-xl:md:grid-cols-2`}>
            <div className="relative aspect-[730/790] w-full bg-[#E7E8E4]">
              {ABOUT_IMAGE && <SafeImage src={ABOUT_IMAGE} alt="GTCGlobal" fill sizes="730px" className="object-cover" />}
            </div>
            <div>
              <h2 className={HEADING}>About GTCGlobal</h2>
              <p className={`mt-6 ${BODY}`}>
                GTCGlobal is a single point of contact for workforce supply and facility support. We serve energy,
                construction, hospitality and commercial clients with trained people, clear processes and a strong
                safety culture. Our team includes experienced people who understand the difficulties that come up when running a project or a facility. We make it our job to deliver practical answers, so that you can concentrate on growing your business while we take care of the workforce and the site support behind it.
              </p>
            </div>
          </Reveal>

          {LEADERS.map(renderLeader)}

          {/* Vision & Mission */}
          <section className={`${WRAP} py-20`}>
            <div className="text-center">
              <p className={EYEBROW}>Vision &amp; Mission</p>
              <h2 className={HEADING}>Experienced, Skilled &amp; Professional.</h2>
            </div>
            <div className="mt-12 grid gap-7 md:grid-cols-2">
              {[
                { name: "Vision", Icon: Target, text: `${vision.description} We want to reach more regions and more clients, and to be the first name a business thinks of when it needs complete workforce and facility services.` },
                { name: "Mission", Icon: TrendingUp, text: `${mission.description} We want to help build a productive and positive working environment, and to keep serving the UAE with new ideas and steady improvement.` },
              ].map(({ name, Icon, text }) => (
                <Reveal key={name} className="relative min-h-[437px] overflow-hidden bg-[#F7FCFD] p-10">
                  <Globe className="absolute -right-6 top-0 h-[460px] w-[460px] text-[#2BA5F7]/[0.05]" strokeWidth={1.5} aria-hidden="true" />
                  <div className="relative">
                    <h3 className="mt-6 flex items-center gap-3 text-2xl font-bold text-[#111]">
                      <Icon className="h-10 w-10 text-[#1899BD]" aria-hidden="true" /> {name}
                    </h3>
                    <p className={`mt-5 ${BODY}`}>{text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          {/* YouTube video */}
          <Reveal className={`${WRAP} pb-24`}>
            <div className="relative aspect-video w-full bg-navy-dark">
              {VIDEO_ID ? (
                <iframe className="absolute inset-0 h-full w-full" src={`https://www.youtube.com/embed/${VIDEO_ID}`} title="GTCGlobal company video" allowFullScreen />
              ) : (
                <span className="absolute left-1/2 top-1/2 flex h-14 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl bg-red-600 text-2xl text-white">▶</span>
              )}
            </div>
          </Reveal>

          {/* Journey */}
          <section className="py-32">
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

          {/* Gallery */}
          <section className={`${WRAP} py-16`}>
            <div className="grid grid-cols-2 gap-x-20 gap-y-6 md:grid-cols-4">
              {GALLERY.map((src, i) => (
                <div key={i} className={`relative h-[280px] bg-[#E7E8E4] ${i % 2 ? "md:translate-y-10" : ""}`}>
                  {src && <SafeImage src={src} alt="GTCGlobal work" fill sizes="(min-width: 768px) 320px, 50vw" className="object-cover" />}
                </div>
              ))}
            </div>
          </section>
          <div className="py-20 text-center">
            <Link href="/#projects" className="inline-flex items-center gap-4 text-base font-semibold text-[#111]">
              View Gallery
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#111]">
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </span>
            </Link>
          </div>

          {/* Clients */}
          <section className="bg-surface py-24 text-center">
            <h2 className="text-2xl font-bold text-navy">Our Clients</h2>
            <div className={`${WRAP} mt-8 flex flex-wrap justify-center gap-4`}>
              {CLIENTS_PARTNERS_DATA.clients.map((client) => (
                <span key={client.title} className="bg-white px-6 py-4 text-sm font-bold text-navy shadow-card">
                  {client.title}
                </span>
              ))}
            </div>
          </section>

          {/* Two large cards */}
          <section className="grid gap-5 pt-24 md:grid-cols-2">
            {EXPLORE.map((card) => (
              <Link key={card.href} href={card.href} className="group relative flex min-h-[435px] flex-col justify-end overflow-hidden bg-navy-dark p-10 text-white lg:p-28">
                {card.image && <SafeImage src={card.image} alt="" fill sizes="50vw" className="object-cover opacity-40" />}
                <div className="relative">
                  <h3 className="text-2xl font-bold">{card.title}</h3>
                  <p className="mt-2 text-sm text-white/80">{card.text}</p>
                  <span className="mt-4 flex items-center gap-2 text-sm font-semibold">
                    View All <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </section>

          <CTABanner />
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </QuoteProvider>
  );
}