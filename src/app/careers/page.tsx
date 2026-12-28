"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Briefcase,
  CheckCircle2,
  FileUp,
  GraduationCap,
  Mail,
  MapPin,
  Clock,
  X,
} from "lucide-react";
import { CAREER_VACANCIES, type CareerVacancy } from "@/data/content";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { QuoteProvider } from "@/components/ui/QuoteModal";
import { SafeImage } from "@/components/ui/SafeImage";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";

const CATEGORIES = [
  "All",
  "Engineering",
  "Technical Trade",
  "HSE & Safety",
  "Facilities & Hospitality",
] as const;

export default function CareersPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [applyingJob, setApplyingJob] = useState<CareerVacancy | null>(null);
  const [applySubmitted, setApplySubmitted] = useState<{
    email: string;
    refId: string;
  } | null>(null);
  const [applyFileName, setApplyFileName] = useState<string>("");

  const [cvSubmitted, setCvSubmitted] = useState<{
    email: string;
    refId: string;
  } | null>(null);
  const [generalFileName, setGeneralFileName] = useState<string>("");

  const filteredVacancies =
    selectedCategory === "All"
      ? CAREER_VACANCIES
      : CAREER_VACANCIES.filter((v) => v.category === selectedCategory);

  const handleApplySubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = String(formData.get("email") || "");
    const refId = `GTC-${Math.floor(100000 + Math.random() * 900000)}`;
    setApplySubmitted({ email, refId });
  };

  const handleGeneralCvSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = String(formData.get("email") || "");
    const refId = `GTC-POOL-${Math.floor(1000 + Math.random() * 9000)}`;
    setCvSubmitted({ email, refId });
  };

  return (
    <QuoteProvider>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          {/* Banner: change the image path below */}
          <section className="relative bg-navy-dark pb-32 pt-56 text-white">
            <SafeImage src="/images/banner-careers.jpg" alt="" fill priority sizes="100vw" className="object-cover opacity-40" fallbackClassName="!bg-navy-dark" />
            <div className="relative mx-auto max-w-[1240px] px-6 lg:px-10">
              <p className="text-sm font-bold uppercase tracking-wider text-[#2BA5F7]">Careers at GTCGlobal</p>
              <h1 className="mt-3 max-w-3xl font-heading text-3xl font-bold leading-snug sm:text-5xl">Build Your Career Across UAE&apos;s Leading Projects</h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-white/80">Join our growing network of engineers, certified technicians, HSE officers, and hospitality professionals working on landmark industrial and commercial operations.</p>
            </div>
          </section>

          {/* Current Vacancies */}
          <section className="bg-surface py-14 lg:py-20">
            <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
                    Current Vacancies
                  </h2>
                  <p className="mt-1.5 text-sm text-muted">
                    Select a category and apply directly with your updated CV.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                        selectedCategory === cat
                          ? "bg-navy text-white shadow-sm"
                          : "border border-navy/15 bg-white text-navy hover:border-navy/40"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredVacancies.map((job) => (
                  <article
                    key={job.id}
                    className="flex flex-col justify-between rounded-2xl border border-navy/10 bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-[#2BA5F7]/40"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full bg-surface px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#2BA5F7]">
                          {job.category}
                        </span>
                        <span className="text-[11px] font-semibold text-navy/70">
                          {job.type}
                        </span>
                      </div>

                      <h3 className="mt-4 font-heading text-lg font-bold text-navy">
                        {job.title}
                      </h3>

                      <p className="mt-2 text-xs leading-relaxed text-slate-600">
                        {job.summary}
                      </p>

                      <div className="mt-4 space-y-2 border-t border-gray-100 pt-4 text-xs text-muted">
                        <p className="flex items-center gap-2">
                          <MapPin
                            className="h-3.5 w-3.5 shrink-0 text-navy"
                            aria-hidden="true"
                          />
                          <span>{job.location}</span>
                        </p>
                        <p className="flex items-center gap-2">
                          <Clock
                            className="h-3.5 w-3.5 shrink-0 text-navy"
                            aria-hidden="true"
                          />
                          <span>{job.experience}</span>
                        </p>
                        <p className="flex items-center gap-2">
                          <GraduationCap
                            className="h-3.5 w-3.5 shrink-0 text-navy"
                            aria-hidden="true"
                          />
                          <span>{job.qualifications}</span>
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setApplyingJob(job);
                        setApplySubmitted(null);
                        setApplyFileName("");
                      }}
                      className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-navy px-4 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-navy-dark"
                    >
                      <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Apply Now</span>
                    </button>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* General CV Submission for Future Opportunities */}
          <section className="bg-white py-14 lg:py-20">
            <div className="mx-auto max-w-3xl px-6 lg:px-10">
              <div className="rounded-3xl border border-navy/10 bg-surface p-6 shadow-card sm:p-10">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#2BA5F7]">
                  TALENT POOL
                </p>
                <h2 className="mt-2 font-heading text-2xl font-bold text-navy">
                  Submit Your CV for Future Opportunities
                </h2>
                <p className="mt-2 text-sm text-muted">
                  Didn&apos;t find an exact match above? Upload your CV and our
                  recruitment team will reach out when a suitable UAE project
                  opens.
                </p>

                {cvSubmitted ? (
                  <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center">
                    <CheckCircle2
                      className="mx-auto h-10 w-10 text-emerald-600"
                      aria-hidden="true"
                    />
                    <h3 className="mt-3 font-heading text-lg font-bold text-navy">
                      CV Registered in Our Talent Pool
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-600">
                      A confirmation email has been dispatched to{" "}
                      <strong className="text-navy">{cvSubmitted.email}</strong>{" "}
                      with reference ID{" "}
                      <strong className="text-navy">{cvSubmitted.refId}</strong>.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setCvSubmitted(null);
                        setGeneralFileName("");
                      }}
                      className="mt-4 rounded-lg bg-navy px-5 py-2 text-xs font-semibold text-white"
                    >
                      Submit Another CV
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleGeneralCvSubmit}
                    className="mt-6 space-y-4"
                  >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold text-navy">
                          Full Name *
                        </label>
                        <input
                          required
                          name="name"
                          type="text"
                          placeholder="Your full name"
                          className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-navy"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-navy">
                          Email Address *
                        </label>
                        <input
                          required
                          name="email"
                          type="email"
                          placeholder="you@example.com"
                          className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-navy"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold text-navy">
                          Phone / WhatsApp *
                        </label>
                        <input
                          required
                          name="phone"
                          type="tel"
                          placeholder="+971 50 123 4567"
                          className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-navy"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-navy">
                          Preferred Role / Trade *
                        </label>
                        <input
                          required
                          name="role"
                          type="text"
                          placeholder="e.g. Pipe Fitter, Mechanical Engineer"
                          className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-navy"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-navy">
                        Upload CV (PDF / DOC / DOCX) *
                      </label>
                      <label className="mt-1 flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-navy/25 bg-white px-4 py-5 text-xs font-medium text-navy transition-colors hover:border-navy">
                        <FileUp className="h-4 w-4 text-[#2BA5F7]" aria-hidden="true" />
                        <span>
                          {generalFileName || "Click to choose your CV file"}
                        </span>
                        <input
                          required
                          type="file"
                          accept=".pdf,.doc,.docx"
                          onChange={(e) =>
                            setGeneralFileName(e.target.files?.[0]?.name || "")
                          }
                          className="sr-only"
                        />
                      </label>
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-navy px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-navy-dark"
                    >
                      <span>Submit CV to Talent Pool</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </section>

          {/* Apply Now Modal */}
          <AnimatePresence>
            {applyingJob && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-dark/75 p-4 backdrop-blur-sm"
                onClick={() => setApplyingJob(null)}
              >
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
                >
                  <div className="flex items-center justify-between bg-navy px-6 py-4 text-white">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#FFD21E]">
                        {applyingJob.category}
                      </p>
                      <h3 className="font-heading text-base font-bold">
                        Apply: {applyingJob.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setApplyingJob(null)}
                      aria-label="Close application form"
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  {applySubmitted ? (
                    <div className="p-8 text-center">
                      <CheckCircle2
                        className="mx-auto h-11 w-11 text-emerald-600"
                        aria-hidden="true"
                      />
                      <h4 className="mt-4 font-heading text-xl font-bold text-navy">
                        Application Submitted!
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-muted">
                        A confirmation email has been sent to{" "}
                        <strong className="text-navy">
                          {applySubmitted.email}
                        </strong>{" "}
                        for <strong>{applyingJob.title}</strong>.
                      </p>
                      <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-[11px] font-semibold text-navy">
                        <Mail className="h-3.5 w-3.5 text-[#2BA5F7]" aria-hidden="true" />
                        <span>Reference ID: {applySubmitted.refId}</span>
                      </p>
                      <button
                        type="button"
                        onClick={() => setApplyingJob(null)}
                        className="mt-6 block w-full rounded-xl bg-navy px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
                      >
                        Done
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleApplySubmit} className="space-y-4 p-6">
                      <div>
                        <label className="block text-xs font-semibold text-navy">
                          Full Name *
                        </label>
                        <input
                          required
                          name="name"
                          type="text"
                          placeholder="Your full name"
                          className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-navy"
                        />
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
                            placeholder="you@example.com"
                            className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-navy"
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
                            className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-navy"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-navy">
                          Upload CV (PDF / DOC / DOCX) *
                        </label>
                        <label className="mt-1 flex cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-dashed border-navy/25 bg-surface/50 px-4 py-4 text-xs font-medium text-navy hover:border-navy">
                          <FileUp className="h-4 w-4 text-[#2BA5F7]" aria-hidden="true" />
                          <span>
                            {applyFileName || "Attach your CV / Resume"}
                          </span>
                          <input
                            required
                            type="file"
                            accept=".pdf,.doc,.docx"
                            onChange={(e) =>
                              setApplyFileName(e.target.files?.[0]?.name || "")
                            }
                            className="sr-only"
                          />
                        </label>
                      </div>
                      <button
                        type="submit"
                        className="w-full rounded-xl bg-navy px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-navy-dark"
                      >
                        Submit Application
                      </button>
                    </form>
                  )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </QuoteProvider>
  );
}