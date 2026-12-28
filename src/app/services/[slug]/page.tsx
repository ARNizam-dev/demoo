import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  HardHat,
  MessageCircle,
  Phone,
} from "lucide-react";
import { ALL_SERVICES, SITE_INFO } from "@/data/content";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { QuoteProvider } from "@/components/ui/QuoteModal";
import { SafeImage } from "@/components/ui/SafeImage";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";

export function generateStaticParams() {
  return ALL_SERVICES.map((service) => ({
    slug: service.id,
  }));
}

export default function ServiceDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const service = ALL_SERVICES.find((s) => s.id === params.slug);
  if (!service) {
    notFound();
  }

  const relatedServices = ALL_SERVICES.filter(
    (s) => s.division === service.division && s.id !== service.id
  );

  return (
    <QuoteProvider>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          {/* Banner (matches Careers & Contact pages) */}
          <section className="relative bg-navy-dark pb-32 pt-56 text-white">
            <SafeImage
              src={service.image}
              alt={service.imageAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-40"
              fallbackClassName="!bg-navy-dark"
            />
            <div className="relative mx-auto max-w-[1240px] px-6 lg:px-10">
              <p className="text-sm font-bold uppercase tracking-wider text-[#2BA5F7]">
                {service.division}
              </p>
              <h1 className="mt-3 max-w-3xl font-heading text-3xl font-bold leading-snug sm:text-5xl">
                {service.title}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-white/80">
                {service.fullDescription}
              </p>
            </div>
          </section>

          {/* Scope & Workforce Section */}
          <section className="bg-white py-14 lg:py-20">
            <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
              <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 pb-6">
                <Link
                  href="/#services"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-navy transition-colors hover:text-[#0284C7]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Back to Services</span>
                </Link>

                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-xs font-bold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#0284C7]"
                  >
                    <span>Request a Quotation</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`${SITE_INFO.whatsappHref}?text=${encodeURIComponent(
                      `Hello GTCGlobal, I would like a quotation for ${service.title}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-emerald-600/30 bg-emerald-50 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.1em] text-emerald-700 transition-colors hover:bg-emerald-600 hover:text-white"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>WhatsApp Enquiry</span>
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h2 className="font-heading text-2xl font-bold text-navy">
                  Key Capabilities &amp; Service Scope
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>

                <ul className="mt-6 space-y-3.5">
                  {service.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-xl border border-navy/10 bg-surface/60 p-4"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#2BA5F7]"
                        aria-hidden="true"
                      />
                      <span className="text-sm font-medium text-navy">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <h3 className="mt-10 font-heading text-xl font-bold text-navy">
                  Available Roles &amp; Personnel
                </h3>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {service.workforceRoles.map((role) => (
                    <span
                      key={role}
                      className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-surface px-4 py-2 text-xs font-semibold text-navy"
                    >
                      <HardHat
                        className="h-3.5 w-3.5 text-[#2BA5F7]"
                        aria-hidden="true"
                      />
                      <span>{role}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-navy/10 bg-surface p-6 shadow-card">
                  <div className="relative h-56 w-full overflow-hidden rounded-xl">
                    <SafeImage
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-bold text-navy">
                    Need Rapid Mobilization?
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    Share your required headcount, project location, and start
                    date. Our operations team responds with a tailored proposal.
                  </p>
                  <div className="mt-5 space-y-2.5">
                    <Link
                      href="/contact"
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-navy-dark"
                    >
                      <span>Go to Quotation Form</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href={SITE_INFO.phoneHref}
                      className="flex w-full items-center justify-center gap-2 rounded-xl border border-navy/20 bg-white px-5 py-3 text-xs font-bold text-navy transition-colors hover:bg-navy/5"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      <span>Call {SITE_INFO.phone}</span>
                    </Link>
                  </div>
                </div>
              </div>
              </div>
            </div>
          </section>

          {/* Related Services */}
          <section className="border-t border-gray-100 bg-surface py-12 lg:py-16">
            <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
              <h2 className="font-heading text-xl font-bold text-navy">
                More in {service.division}
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
                {relatedServices.map((rel) => (
                  <Link
                    key={rel.id}
                    href={rel.href}
                    className="group rounded-2xl border border-navy/10 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-navy/30"
                  >
                    <h3 className="font-heading text-base font-bold text-navy group-hover:text-[#2BA5F7]">
                      {rel.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs text-muted">
                      {rel.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-navy">
                      <span>View Service</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </QuoteProvider>
  );
}
