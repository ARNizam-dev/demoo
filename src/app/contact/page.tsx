"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { ALL_SERVICES, MANPOWER_ROLES, SITE_INFO } from "@/data/content";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { QuoteProvider } from "@/components/ui/QuoteModal";
import { SafeImage } from "@/components/ui/SafeImage";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";

type FormMode = "quotation" | "enquiry";

export default function ContactPage() {
  const [formMode, setFormMode] = useState<FormMode>("quotation");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <QuoteProvider>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          {/* Banner: change the image path below */}
          <section className="relative bg-navy-dark pb-32 pt-56 text-white">
            <SafeImage src="/images/banner-contact.jpg" alt="" fill priority sizes="100vw" className="object-cover object-[center_75%] opacity-50" fallbackClassName="!bg-navy-dark" />
            <div className="relative mx-auto max-w-[1240px] px-6 lg:px-10">
              <p className="text-sm font-bold uppercase tracking-wider text-[#2BA5F7]">Contact GTCGlobal</p>
              <h1 className="mt-3 max-w-3xl font-heading text-3xl font-bold leading-snug sm:text-5xl">Let&apos;s Discuss Your Workforce &amp; Facility Requirements</h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-white/80">Reach our Dubai operations team directly by phone, WhatsApp, or email, or submit a detailed quotation request below.</p>
            </div>
          </section>

          {/* Main Contact Grid */}
          <section className="bg-surface py-14 lg:py-20">
            <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-10 px-6 lg:grid-cols-12 lg:px-10">
              {/* Left Column: Direct Contact Cards */}
              <div className="space-y-6 lg:col-span-5">
                <div className="rounded-2xl border border-navy/10 bg-white p-6 shadow-card">
                  <h2 className="font-heading text-xl font-bold text-navy">
                    Head Office &amp; Direct Channels
                  </h2>

                  <div className="mt-5 space-y-4">
                    <div className="flex items-start gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface text-navy">
                        <Phone className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-muted">
                          Verified Telephone
                        </p>
                        <Link
                          href={SITE_INFO.phoneHref}
                          className="mt-0.5 block text-sm font-semibold text-navy hover:text-[#2BA5F7]"
                        >
                          {SITE_INFO.phone}
                        </Link>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface text-navy">
                        <Mail className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-muted">
                          Official Email
                        </p>
                        <Link
                          href={SITE_INFO.emailHref}
                          className="mt-0.5 block text-sm font-semibold text-navy hover:text-[#2BA5F7]"
                        >
                          {SITE_INFO.email}
                        </Link>
                      </div>
                    </div>
                  </div>

                  <Link
                    href={`${SITE_INFO.whatsappHref}?text=${encodeURIComponent(
                      "Hello GTCGlobal, I would like to discuss a project requirement."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-emerald-700"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Chat Directly on WhatsApp</span>
                  </Link>
                </div>

                {/* Sales Enquiry */}
                <div className="rounded-2xl border border-navy/10 bg-white p-6 shadow-card">
                  <h2 className="font-heading text-lg font-bold text-navy">
                    Sales Enquiry
                  </h2>

                  <div className="mt-5 space-y-4">
                    <div className="flex items-start gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface text-navy">
                        <Mail className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-muted">
                          For Sales Enquiry
                        </p>
                        <a href="mailto:sales@gtcglobal.ae" className="mt-0.5 block text-sm font-semibold text-navy hover:text-[#2BA5F7]">
                          sales@gtcglobal.ae
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface text-navy">
                        <Phone className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-muted">
                          Sales Telephone
                        </p>
                        <a href="tel:+971502998347" className="mt-0.5 block text-sm font-semibold text-navy hover:text-[#2BA5F7]">
                          +971 50 299 8347
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Google Maps Location */}
                <div className="overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-card">
                  <div className="border-b border-gray-100 px-5 py-3.5">
                    <h3 className="font-heading text-sm font-bold text-navy">
                      Google Maps Location — Dubai, UAE
                    </h3>
                  </div>
                  <div className="h-64 w-full bg-gray-100">
                    <iframe
                      title="GTCGlobal Dubai Office Location"
                      src="https://www.google.com/maps?q=Business+Bay,Dubai,UAE&output=embed"
                      className="h-full w-full border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                </div>
              </div>

              {/* Right Column: Quotation & Business Enquiry Forms */}
              <div className="lg:col-span-7">
                <div className="rounded-2xl border border-navy/10 bg-white p-6 shadow-card sm:p-8">
                  <div className="flex flex-wrap gap-2 border-b border-gray-100 pb-5">
                    <button
                      type="button"
                      onClick={() => {
                        setFormMode("quotation");
                        setSubmitted(false);
                      }}
                      className={`rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-all ${
                        formMode === "quotation"
                          ? "bg-navy text-white shadow-sm"
                          : "bg-surface text-navy hover:bg-navy/10"
                      }`}
                    >
                      Request a Quotation
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setFormMode("enquiry");
                        setSubmitted(false);
                      }}
                      className={`rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-all ${
                        formMode === "enquiry"
                          ? "bg-navy text-white shadow-sm"
                          : "bg-surface text-navy hover:bg-navy/10"
                      }`}
                    >
                      Business Enquiry
                    </button>
                  </div>

                  {submitted ? (
                    <div className="py-12 text-center">
                      <CheckCircle2
                        className="mx-auto h-12 w-12 text-emerald-600"
                        aria-hidden="true"
                      />
                      <h3 className="mt-4 font-heading text-2xl font-bold text-navy">
                        {formMode === "quotation"
                          ? "Quotation Request Received"
                          : "Business Enquiry Received"}
                      </h3>
                      <p className="mx-auto mt-2 max-w-md text-sm text-muted">
                        Thank you for contacting GTCGlobal. Our commercial team
                        will review your requirements and respond within 1
                        business day.
                      </p>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="mt-6 rounded-xl bg-navy px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
                      >
                        Send Another Request
                      </button>
                    </div>
                  ) : formMode === "quotation" ? (
                    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                      <div>
                        <h3 className="font-heading text-lg font-bold text-navy">
                          Project Quotation Request
                        </h3>
                        <p className="text-xs text-muted">
                          Provide your workforce and site details for an
                          accurate mobilization quote.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label className="block text-xs font-semibold text-navy">
                            Type of Service *
                          </label>
                          <select
                            required
                            name="serviceType"
                            className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-navy"
                          >
                            <option value="">Select service category</option>
                            {ALL_SERVICES.map((s) => (
                              <option key={s.id} value={s.title}>
                                {s.division} — {s.title}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-navy">
                            Required Manpower / Role *
                          </label>
                          <select
                            required
                            name="requiredManpower"
                            className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-navy"
                          >
                            <option value="">Select role / trade</option>
                            {MANPOWER_ROLES.map((r) => (
                              <option key={r.title} value={r.title}>
                                {r.title}
                              </option>
                            ))}
                            <option value="Facility Management Team">
                              Facility Management / Hospitality Team
                            </option>
                            <option value="Multiple Categories">
                              Multiple Workforce Categories
                            </option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label className="block text-xs font-semibold text-navy">
                            Number of Workers *
                          </label>
                          <input
                            required
                            name="workerCount"
                            type="number"
                            min={1}
                            placeholder="e.g. 25"
                            className="mt-1 w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-navy"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-navy">
                            Project Location *
                          </label>
                          <input
                            required
                            name="projectLocation"
                            type="text"
                            placeholder="e.g. Ruwais, Abu Dhabi / Jebel Ali, Dubai"
                            className="mt-1 w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-navy"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label className="block text-xs font-semibold text-navy">
                            Your Name *
                          </label>
                          <input
                            required
                            name="name"
                            type="text"
                            placeholder="Full name"
                            className="mt-1 w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-navy"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-navy">
                            Company Name *
                          </label>
                          <input
                            required
                            name="company"
                            type="text"
                            placeholder="Company LLC"
                            className="mt-1 w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-navy"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label className="block text-xs font-semibold text-navy">
                            Email Address *
                          </label>
                          <input
                            required
                            name="email"
                            type="email"
                            placeholder="name@company.ae"
                            className="mt-1 w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-navy"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-navy">
                            Phone Number *
                          </label>
                          <input
                            required
                            name="phone"
                            type="tel"
                            placeholder="+971 50 123 4567"
                            className="mt-1 w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-navy"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-navy">
                          Additional Project Notes
                        </label>
                        <textarea
                          name="notes"
                          rows={3}
                          placeholder="Contract duration, mobilization date, certifications required..."
                          className="mt-1 w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-navy"
                        />
                      </div>

                      <button
                        type="submit"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-navy px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-navy-dark"
                      >
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>Submit Quotation Request</span>
                      </button>
                    </form>
                  ) : (
                    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                      <div>
                        <h3 className="font-heading text-lg font-bold text-navy">
                          General Business Enquiry
                        </h3>
                        <p className="text-xs text-muted">
                          For partnerships, vendor registration, or general
                          corporate enquiries.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label className="block text-xs font-semibold text-navy">
                            Your Name *
                          </label>
                          <input
                            required
                            name="name"
                            type="text"
                            placeholder="Full name"
                            className="mt-1 w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-navy"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-navy">
                            Company Name
                          </label>
                          <input
                            name="company"
                            type="text"
                            placeholder="Company LLC"
                            className="mt-1 w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-navy"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label className="block text-xs font-semibold text-navy">
                            Email Address *
                          </label>
                          <input
                            required
                            name="email"
                            type="email"
                            placeholder="name@company.ae"
                            className="mt-1 w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-navy"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-navy">
                            Phone Number *
                          </label>
                          <input
                            required
                            name="phone"
                            type="tel"
                            placeholder="+971 50 123 4567"
                            className="mt-1 w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-navy"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-navy">
                          Message *
                        </label>
                        <textarea
                          required
                          name="message"
                          rows={4}
                          placeholder="How can GTCGlobal assist your organization?"
                          className="mt-1 w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-navy"
                        />
                      </div>

                      <button
                        type="submit"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-navy px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-navy-dark"
                      >
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>Send Business Enquiry</span>
                      </button>
                    </form>
                  )}
                </div>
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