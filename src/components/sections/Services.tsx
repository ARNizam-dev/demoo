import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import {
  BUSINESS_DIVISIONS,
  FACILITIES_SECTION,
  FACILITIES_SERVICES,
  MANPOWER_SECTION,
  MANPOWER_SERVICES,
  SERVICES_HEADER,
} from "@/data/content";
import { SafeImage } from "@/components/ui/SafeImage";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ServiceCard } from "@/components/ui/ServiceCard";

export function Services() {
  return (
    <section id="services" className="bg-surface py-16 lg:py-20">
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        {/* Main Business Divisions */}
        <div className="mx-auto max-w-2xl text-center">
          <SectionLabel text={SERVICES_HEADER.label} centered />
          <h2 className="mt-3 font-heading text-2xl font-bold leading-snug text-navy sm:text-3xl lg:text-[34px]">
            {SERVICES_HEADER.heading}
          </h2>
          <p className="mt-3 text-sm text-muted sm:text-[15px]">
            {SERVICES_HEADER.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-2">
          {BUSINESS_DIVISIONS.map((division) => (
            <Link
              key={division.number}
              href={division.href}
              className="group flex flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-navy/30 hover:shadow-[0_18px_42px_rgba(10,31,92,0.16)]"
            >
              <div className="relative flex h-40 flex-col justify-between overflow-hidden bg-navy p-6 sm:p-7">
                <SafeImage
                  src={division.image}
                  alt={division.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-r from-[#0A1F5C]/95 via-[#0A1F5C]/85 to-[#061440]/70"
                />

                <div className="relative z-10 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    Business Division {division.number}
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-heading text-4xl font-bold leading-none text-white/20"
                  >
                    {division.number}
                  </span>
                </div>

                <h3 className="relative z-10 font-heading text-2xl font-bold text-white sm:text-[26px]">
                  {division.title}
                </h3>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <p className="text-sm leading-relaxed text-muted">
                    {division.description}
                  </p>

                  <div className="mt-5 grid grid-cols-1 gap-2.5 border-t border-gray-100 pt-5 sm:grid-cols-2">
                    {division.serviceAreas.map((area) => (
                      <div
                        key={area}
                        className="flex items-start gap-2 text-xs font-medium text-navy"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-navy"
                          aria-hidden="true"
                        />
                        <span>{area}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-4 text-xs font-semibold uppercase tracking-wider text-navy">
                  <span>Explore {division.title}</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-surface text-navy transition-colors duration-200 group-hover:bg-navy group-hover:text-white">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Division 01: Manpower Solutions */}
        <div id="manpower-solutions" className="mt-16 scroll-mt-24 pt-2">
          <div className="max-w-3xl">
            <SectionLabel text={MANPOWER_SECTION.label} />
            <h3 className="mt-3 font-heading text-2xl font-bold leading-snug text-navy sm:text-[30px]">
              {MANPOWER_SECTION.heading}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
              {MANPOWER_SECTION.description}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {MANPOWER_SERVICES.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>

        {/* Division 02: Facilities Management */}
        <div id="facilities-management" className="mt-16 scroll-mt-24 pt-2">
          <div className="max-w-3xl">
            <SectionLabel text={FACILITIES_SECTION.label} />
            <h3 className="mt-3 font-heading text-2xl font-bold leading-snug text-navy sm:text-[30px]">
              {FACILITIES_SECTION.heading}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
              {FACILITIES_SECTION.description}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FACILITIES_SERVICES.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
