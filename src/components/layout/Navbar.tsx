"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { NAV_CTA, NAV_ITEMS, SITE_INFO } from "@/data/content";
import { useQuoteModal } from "@/components/ui/QuoteModal";

export function Navbar() {
  const { openQuoteModal } = useQuoteModal();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileSubOpen, setMobileSubOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setServicesOpen(false);
      }
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-[#030D1C]/90 shadow-lg backdrop-blur-md"
          : "bg-gradient-to-b from-[#030D1C]/80 to-transparent"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-20 max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-6 lg:px-10"
      >
        <Link
          href="#home"
          onClick={() => setMobileOpen(false)}
          className="flex min-w-0 shrink items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          aria-label={SITE_INFO.brandName}
        >
          {!logoError ? (
            <Image
              src={SITE_INFO.logoPath}
              alt={`${SITE_INFO.brandName} logo`}
              width={150}
              height={40}
              className="h-8 w-auto object-contain brightness-0 invert sm:h-9"
              onError={() => setLogoError(true)}
            />
          ) : (
            <div className="flex items-center gap-2.5">
              <svg
                width="32"
                height="32"
                viewBox="0 0 36 36"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M27 8.5C23.5 5.5 18 4.8 13 6.8C6.8 9.3 3.5 16.2 5.8 22.5C8 28.5 14.5 31.8 21 30C24 29.1 26.4 27.3 28 25C24.5 27.2 19.8 27.6 15.8 25.4C10.8 22.7 8.8 16.5 11.4 11.4C13.8 6.8 19.6 5.2 27 8.5Z"
                  fill="#FFFFFF"
                />
              </svg>
              <div className="flex flex-col leading-none">
                <span className="font-heading text-lg font-bold tracking-wider text-white uppercase">
                  {SITE_INFO.brandName}
                </span>
                <span className="text-[8px] font-semibold tracking-[0.22em] text-white/60 uppercase">
                  {SITE_INFO.brandTagline}
                </span>
              </div>
            </div>
          )}
        </Link>

        <ul className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => {
            if (item.children) {
              return (
                <li
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setServicesOpen((prev) => !prev)}
                    aria-expanded={servicesOpen}
                    className="inline-flex items-center gap-1 py-1 text-xs font-medium uppercase tracking-[0.12em] text-white/85 transition-colors hover:text-white"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        servicesOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {servicesOpen && (
                    <div className="absolute left-0 top-full w-56 rounded-xl border border-white/10 bg-[#06152B]/95 py-2 shadow-2xl backdrop-blur-md">
                      {item.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          onClick={() => setServicesOpen(false)}
                          className="block px-4 py-2.5 text-xs font-medium tracking-wide text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </li>
              );
            }

            return (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className={`py-1 text-xs font-medium uppercase tracking-[0.12em] transition-colors ${
                    item.active
                      ? "text-white"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden lg:block">
          <button
            type="button"
            onClick={() => openQuoteModal()}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FFD21E] backdrop-blur-md transition-all hover:border-[#FFD21E]/50 hover:bg-white/15"
          >
            <span>{NAV_CTA.label}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="absolute inset-x-0 top-full z-50 max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-white/10 bg-[#040F22]/95 px-5 pb-6 pt-3 shadow-2xl backdrop-blur-xl lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              if (item.children) {
                return (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => setMobileSubOpen((prev) => !prev)}
                      aria-expanded={mobileSubOpen}
                      className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-xs font-medium uppercase tracking-[0.12em] text-white/85 transition-colors hover:bg-white/10 hover:text-white"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-white/60 transition-transform duration-200 ${
                          mobileSubOpen ? "rotate-180 text-white" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {mobileSubOpen && (
                      <ul className="ml-3 mt-1 flex flex-col gap-1 border-l border-white/15 pl-3">
                        {item.children.map((child) => (
                          <li key={child.label}>
                            <Link
                              href={child.href}
                              onClick={() => {
                                setMobileOpen(false);
                                setMobileSubOpen(false);
                              }}
                              className="block rounded-md px-2 py-2 text-xs font-medium text-white/70 transition-colors hover:bg-white/10 hover:text-white"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              }

              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-lg px-3 py-2.5 text-xs font-medium uppercase tracking-[0.12em] transition-colors ${
                      item.active
                        ? "bg-white/10 font-semibold text-white"
                        : "text-white/80 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openQuoteModal();
              }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FFD21E] px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#051024] transition-colors hover:bg-[#ffe055]"
            >
              <span>{NAV_CTA.label}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
