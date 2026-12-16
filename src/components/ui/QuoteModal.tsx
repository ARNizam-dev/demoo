"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, X } from "lucide-react";
import { SITE_INFO } from "@/data/content";

interface QuoteContextValue {
  openQuoteModal: (defaultDivision?: string) => void;
}

const QuoteContext = createContext<QuoteContextValue>({
  openQuoteModal: () => {},
});

export function useQuoteModal() {
  return useContext(QuoteContext);
}

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [division, setDivision] = useState("Manpower Solutions");
  const [submitted, setSubmitted] = useState(false);

  const openQuoteModal = useCallback((defaultDivision?: string) => {
    if (defaultDivision) setDivision(defaultDivision);
    setSubmitted(false);
    setOpen(true);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <QuoteContext.Provider value={{ openQuoteModal }}>
      {children}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-dark/70 p-4 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="quote-modal-title"
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between bg-navy px-6 py-4 text-white">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                    {SITE_INFO.brandName}
                  </p>
                  <h2
                    id="quote-modal-title"
                    className="font-heading text-lg font-bold"
                  >
                    Request a Quote
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close quote form"
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white transition-colors hover:bg-white/20"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {submitted ? (
                <div className="p-8 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-surface text-navy">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-heading text-xl font-bold text-navy">
                    Thank You for Your Inquiry
                  </h3>
                  <p className="mt-2 text-sm text-muted">
                    Our team will review your{" "}
                    <span className="font-medium text-navy">{division}</span>{" "}
                    request and get back to you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="mt-6 inline-flex items-center justify-center rounded-md bg-navy px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-navy-dark"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 p-6">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-navy">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Your name"
                        className="w-full rounded-lg border border-gray-200 px-3.5 py-2 text-sm text-text outline-none transition-colors focus:border-navy"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-navy">
                        Company Name
                      </label>
                      <input
                        type="text"
                        placeholder="Company"
                        className="w-full rounded-lg border border-gray-200 px-3.5 py-2 text-sm text-text outline-none transition-colors focus:border-navy"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-navy">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+971 50 000 0000"
                        className="w-full rounded-lg border border-gray-200 px-3.5 py-2 text-sm text-text outline-none transition-colors focus:border-navy"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-navy">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="you@company.ae"
                        className="w-full rounded-lg border border-gray-200 px-3.5 py-2 text-sm text-text outline-none transition-colors focus:border-navy"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-navy">
                        Type of Service *
                      </label>
                      <select
                        value={division}
                        onChange={(e) => setDivision(e.target.value)}
                        className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2 text-sm text-text outline-none transition-colors focus:border-navy"
                      >
                        <option value="Manpower Solutions">
                          Manpower Solutions
                        </option>
                        <option value="Facilities Management">
                          Facilities Management
                        </option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-navy">
                        Required Manpower / Role *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Welders, HVAC Techs"
                        className="w-full rounded-lg border border-gray-200 px-3.5 py-2 text-sm text-text outline-none transition-colors focus:border-navy"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-navy">
                        Number of Workers *
                      </label>
                      <input
                        type="number"
                        min={1}
                        required
                        placeholder="e.g. 20"
                        className="w-full rounded-lg border border-gray-200 px-3.5 py-2 text-sm text-text outline-none transition-colors focus:border-navy"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-navy">
                        Project Location *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Ruwais / Jebel Ali"
                        className="w-full rounded-lg border border-gray-200 px-3.5 py-2 text-sm text-text outline-none transition-colors focus:border-navy"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-navy">
                      Project Requirements *
                    </label>
                    <textarea
                      rows={3}
                      required
                      placeholder="Briefly describe your workforce or facility requirements..."
                      className="w-full rounded-lg border border-gray-200 px-3.5 py-2 text-sm text-text outline-none transition-colors focus:border-navy"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-navy px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-navy-dark"
                  >
                    <span>Submit Request</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </QuoteContext.Provider>
  );
}
