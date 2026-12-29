"use client";

import { CareerIntro } from "@/components/sections/CareerIntro";
import { CareerBenefits } from "@/components/sections/CareerBenefits";
import { useState, type FormEvent } from "react";
import { CheckCircle2, FileUp, Send } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { QuoteProvider } from "@/components/ui/QuoteModal";
import { SafeImage } from "@/components/ui/SafeImage";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";

export default function CareersPage() {
  const [submitted, setSubmitted] = useState<{
    email: string;
    refId: string;
  } | null>(null);
  const [fileName, setFileName] = useState<string>("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = String(formData.get("email") || "");
    const refId = `GTC-CAREER-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmitted({ email, refId });
  };

  return (
    <QuoteProvider>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          {/* Banner: change the image path below */}
          <section className="relative bg-navy-dark pb-32 pt-56 text-white">
            <SafeImage
              src="/images/banner-careers.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-40"
              fallbackClassName="!bg-navy-dark"
            />
            <div className="relative mx-auto max-w-[1240px] px-6 lg:px-10">
              <p className="text-sm font-bold uppercase tracking-wider text-[#2BA5F7]">
                Careers at GTCGlobal
              </p>
              <h1 className="mt-3 max-w-3xl font-heading text-3xl font-bold leading-snug sm:text-5xl">
                Build Your Career Across UAE&apos;s Leading Projects
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-white/80">
                Join our growing network of engineers, certified technicians,
                HSE officers, and hospitality professionals working on landmark
                industrial and commercial operations.
              </p>
            </div>
          </section>

          <CareerIntro />

          {/* Careers Application Form */}
          <section className="bg-surface py-14 lg:py-20">
            <div className="mx-auto max-w-3xl px-6 lg:px-10">
              <div className="rounded-3xl border border-navy/10 bg-white p-6 shadow-card sm:p-10">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0284C7]">
                  JOB APPLICATION
                </p>
                <h2 className="mt-2 font-heading text-2xl font-bold text-navy sm:text-3xl">
                  Submit Your Application
                </h2>
                <p className="mt-2 text-sm text-muted">
                  Fill in your details and upload your updated CV. Our
                  recruitment team will get in touch with suitable opportunities
                  across the UAE.
                </p>

                {submitted ? (
                  <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
                    <CheckCircle2
                      className="mx-auto h-12 w-12 text-emerald-600"
                      aria-hidden="true"
                    />
                    <h3 className="mt-4 font-heading text-xl font-bold text-navy">
                      Application Submitted Successfully
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
                      Thank you for applying to GTCGlobal. A confirmation email
                      will be sent to{" "}
                      <strong className="text-navy">{submitted.email}</strong>{" "}
                      with reference ID{" "}
                      <strong className="text-navy">{submitted.refId}</strong>.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(null);
                        setFileName("");
                      }}
                      className="mt-6 rounded-xl bg-navy px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-navy-dark"
                    >
                      Submit Another Application
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="career-name"
                          className="block text-xs font-semibold text-navy"
                        >
                          Full Name *
                        </label>
                        <input
                          id="career-name"
                          required
                          name="name"
                          type="text"
                          placeholder="Your full name"
                          className="mt-1.5 w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-navy"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="career-email"
                          className="block text-xs font-semibold text-navy"
                        >
                          Email Address *
                        </label>
                        <input
                          id="career-email"
                          required
                          name="email"
                          type="email"
                          placeholder="you@example.com"
                          className="mt-1.5 w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-navy"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="career-phone"
                          className="block text-xs font-semibold text-navy"
                        >
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="career-phone"
                          required
                          name="phone"
                          type="tel"
                          placeholder="+971 50 123 4567"
                          className="mt-1.5 w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-navy"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="career-role"
                          className="block text-xs font-semibold text-navy"
                        >
                          Position / Trade Applying For *
                        </label>
                        <input
                          id="career-role"
                          required
                          name="role"
                          type="text"
                          placeholder="e.g. Mechanical Engineer, Welder"
                          className="mt-1.5 w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-navy"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="career-experience"
                          className="block text-xs font-semibold text-navy"
                        >
                          Years of Experience *
                        </label>
                        <input
                          id="career-experience"
                          required
                          name="experience"
                          type="text"
                          placeholder="e.g. 3+ Years"
                          className="mt-1.5 w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-navy"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="career-location"
                          className="block text-xs font-semibold text-navy"
                        >
                          Current Location
                        </label>
                        <input
                          id="career-location"
                          name="location"
                          type="text"
                          placeholder="e.g. Dubai, UAE"
                          className="mt-1.5 w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-navy"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="career-message"
                        className="block text-xs font-semibold text-navy"
                      >
                        Brief Summary / Qualifications
                      </label>
                      <textarea
                        id="career-message"
                        name="message"
                        rows={3}
                        placeholder="Key skills, certifications (e.g. NEBOSH, 6G), and availability..."
                        className="mt-1.5 w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-navy"
                      />
                    </div>

                    <div>
                      <span className="block text-xs font-semibold text-navy">
                        Upload CV (PDF / DOC / DOCX) *
                      </span>
                      <label className="mt-1.5 flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-navy/25 bg-surface/50 px-4 py-6 text-xs font-medium text-navy transition-colors hover:border-navy">
                        <FileUp
                          className="h-5 w-5 text-[#0284C7]"
                          aria-hidden="true"
                        />
                        <span>
                          {fileName || "Click to upload your CV / Resume"}
                        </span>
                        <input
                          required
                          type="file"
                          accept=".pdf,.doc,.docx"
                          onChange={(e) =>
                            setFileName(e.target.files?.[0]?.name || "")
                          }
                          className="sr-only"
                        />
                      </label>
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-navy px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-navy-dark"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Submit Application</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </section>
        <CareerBenefits />
          </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </QuoteProvider>
  );
}
