"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { NAV_CTA, NAV_ITEMS, SITE_INFO } from "@/data/content";
import { Button } from "@/components/ui/Button";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileSubOpen, setMobileSubOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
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
      className={`sticky top-0 z-50 bg-white transition-shadow duration-200 ${
        scrolled ? "shadow-md" : "border-b border-gray-100"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-20 max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-6 lg:px-10"
      >
        <Link
          href="#home"
          onClick={() => setMobileOpen(false)}
          className="flex min-w-0 shrink items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
          aria-label={SITE_INFO.brandName}
        >
          {!logoError ? (
            <Image
              src={SITE_INFO.logoPath}
              alt={`${SITE_INFO.brandName} logo`}
              width={160}
              height={44}
              className="h-9 w-auto object-contain sm:h-10"
              onError={() => setLogoError(true)}
            />
          ) : (
            <div className="flex items-center gap-2">
              <svg
                width="34"
                height="34"
                viewBox="0 0 36 36"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M27 8.5C23.5 5.5 18 4.8 13 6.8C6.8 9.3 3.5 16.2 5.8 22.5C8 28.5 14.5 31.8 21 30C24 29.1 26.4 27.3 28 25C24.5 27.2 19.8 27.6 15.8 25.4C10.8 22.7 8.8 16.5 11.4 11.4C13.8 6.8 19.6 5.2 27 8.5Z"
                  fill="#0A1F5C"
                />
              </svg>
              <div className="flex flex-col leading-none">
                <span className="font-heading text-xl font-bold tracking-tight text-navy">
                  {SITE_INFO.brandName}
                </span>
                <span className="text-[9px] font-semibold tracking-[0.2em] text-muted">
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
                    className="inline-flex items-center gap-1 py-1 text-sm font-medium text-text transition-colors hover:text-navy"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        servicesOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {servicesOpen && (
                    <div className="absolute left-0 top-full w-56 rounded-xl border border-gray-100 bg-white py-2 shadow-card">
                      {item.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          onClick={() => setServicesOpen(false)}
                          className="block px-4 py-2 text-sm text-text transition-colors hover:bg-surface hover:text-navy"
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
                  className={`py-1 text-sm font-medium transition-colors ${
                    item.active
                      ? "border-b-2 border-navy font-semibold text-navy"
                      : "text-text hover:text-navy"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden lg:block">
          <Button href={NAV_CTA.href} variant="primary">
            <span>{NAV_CTA.label}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-gray-200 bg-white text-navy transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy lg:hidden"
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
          className="absolute inset-x-0 top-full z-50 max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-gray-100 bg-white px-5 pb-6 pt-3 shadow-xl lg:hidden"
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
                      className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium text-text transition-colors hover:bg-surface hover:text-navy"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-muted transition-transform duration-200 ${
                          mobileSubOpen ? "rotate-180 text-navy" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {mobileSubOpen && (
                      <ul className="ml-3 mt-1 flex flex-col gap-1 border-l-2 border-navy/15 pl-3">
                        {item.children.map((child) => (
                          <li key={child.label}>
                            <Link
                              href={child.href}
                              onClick={() => {
                                setMobileOpen(false);
                                setMobileSubOpen(false);
                              }}
                              className="block rounded-md px-2 py-2 text-xs font-medium text-muted transition-colors hover:bg-surface hover:text-navy"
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
                    className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      item.active
                        ? "bg-surface font-semibold text-navy"
                        : "text-text hover:bg-surface hover:text-navy"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 border-t border-gray-100 pt-4">
            <Button
              href={NAV_CTA.href}
              variant="primary"
              className="w-full"
              onClick={() => setMobileOpen(false)}
            >
              <span>{NAV_CTA.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
