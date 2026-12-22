"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ChevronDown,
  Lightbulb,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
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
      setScrolled(window.scrollY > 36);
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
        mobileOpen
          ? "bg-[#030D1C] text-white shadow-lg"
          : scrolled
            ? "border-b border-white/10 bg-[#030D1C]/95 text-white shadow-lg backdrop-blur-md"
            : "bg-transparent text-white"
      }`}
    >
      {/* Top Tier: Brand Logo + 3 Contact Info Blocks (collapses smoothly on scroll) */}
      <div
        className={`mx-auto max-w-[1280px] px-5 transition-all duration-300 sm:px-8 lg:px-12 ${
          scrolled ? "hidden" : "block"
        }`}
      >
        <div className="flex h-24 items-center justify-between gap-6 border-b border-white/15">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="flex min-w-0 shrink items-center gap-2.5 focus-visible:outline-none"
            aria-label={SITE_INFO.brandName}
          >
            {!logoError ? (
              <Image
                src={SITE_INFO.logoPath}
                alt={`${SITE_INFO.brandName} logo`}
                width={260}
                height={180}
                priority
                className="h-16 w-auto object-contain sm:h-20"
                onError={() => setLogoError(true)}
              />
            ) : (
              <div className="flex items-center gap-2">
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 36 36"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M27 8.5C23.5 5.5 18 4.8 13 6.8C6.8 9.3 3.5 16.2 5.8 22.5C8 28.5 14.5 31.8 21 30C24 29.1 26.4 27.3 28 25C24.5 27.2 19.8 27.6 15.8 25.4C10.8 22.7 8.8 16.5 11.4 11.4C13.8 6.8 19.6 5.2 27 8.5Z"
                    fill="#FFFFFF"
                  />
                </svg>
                <span className="font-sans text-xl font-bold tracking-wider text-white uppercase">
                  {SITE_INFO.brandName}
                </span>
              </div>
            )}
          </Link>

          {/* Right Contact Info Blocks (Desktop) */}
          <div className="hidden items-center gap-8 lg:flex">
            <div className="flex items-center gap-3">
              <MapPin
                className="h-6 w-6 shrink-0 text-white/80 stroke-[1.5]"
                aria-hidden="true"
              />
              <div className="leading-tight">
                <p className="text-[11px] font-semibold text-white/90">
                  Come &amp; visit us
                </p>
                <p className="text-xs text-white/75">Business Bay, Dubai, UAE</p>
              </div>
            </div>

            <Link
              href={SITE_INFO.phoneHref}
              className="flex items-center gap-3 transition-opacity hover:opacity-85"
            >
              <Phone
                className="h-6 w-6 shrink-0 text-white/80 stroke-[1.5]"
                aria-hidden="true"
              />
              <div className="leading-tight">
                <p className="text-[11px] font-semibold text-white/90">
                  Give us a call
                </p>
                <p className="text-xs text-white/75">{SITE_INFO.phone}</p>
              </div>
            </Link>

            <Link
              href={SITE_INFO.emailHref}
              className="flex items-center gap-3 transition-opacity hover:opacity-85"
            >
              <Mail
                className="h-6 w-6 shrink-0 text-white/80 stroke-[1.5]"
                aria-hidden="true"
              />
              <div className="leading-tight">
                <p className="text-[11px] font-semibold text-white/90">
                  Email us
                </p>
                <p className="text-xs text-white/75">{SITE_INFO.email}</p>
              </div>
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-white/25 bg-white/10 text-white lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Bottom Tier: Main Navigation Links + Sharp Navy/Blue Quote Button */}
      <nav
        aria-label="Primary Navigation"
        className={`mx-auto h-16 max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12 ${
          scrolled ? "flex" : "hidden lg:flex"
        }`}
      >
        {/* Compact logo when scrolled */}
        <div className="flex items-center gap-4">
          {scrolled && (
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="mr-4 flex items-center gap-2"
              aria-label={SITE_INFO.brandName}
            >
              {!logoError ? (
                <Image
                  src={SITE_INFO.logoPath}
                  alt={`${SITE_INFO.brandName} logo`}
                  width={180}
                  height={120}
                  className="h-12 w-auto object-contain sm:h-14"
                  onError={() => setLogoError(true)}
                />
              ) : (
                <span className="font-sans text-lg font-bold tracking-wider text-white uppercase">
                  {SITE_INFO.brandName}
                </span>
              )}
            </Link>
          )}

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
                      className="inline-flex items-center gap-1 py-1 text-[13px] font-medium text-white/90 transition-colors hover:text-accent"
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
                      <div className="absolute left-0 top-full w-60 pt-2">
                        <div className="rounded-md border border-white/15 bg-[#061440] py-2 shadow-2xl">
                          {item.children.map((child) => (
                            <Link
                              key={child.label}
                              href={child.href}
                              onClick={(e) => {
                                setServicesOpen(false);
                                const division = child.href.includes(
                                  "facilities"
                                )
                                  ? "facilities"
                                  : "manpower";
                                if (window.location.pathname === "/") {
                                  e.preventDefault();
                                  window.history.replaceState(
                                    null,
                                    "",
                                    child.href
                                  );
                                  window.dispatchEvent(
                                    new CustomEvent("gtc-select-division", {
                                      detail: { division },
                                    })
                                  );
                                }
                              }}
                              className="block px-4 py-2.5 text-[13px] font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-accent"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </li>
                );
              }

              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className={`py-1 text-[13px] font-medium transition-colors ${
                      item.active
                        ? "text-white"
                        : "text-white/85 hover:text-accent"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Right Rectangular Quote Button (Amwerk style in GTCGlobal Navy) */}
        <div className="hidden lg:block">
          <button
            type="button"
            onClick={() => openQuoteModal()}
            className="inline-flex items-center gap-2 rounded-sm bg-[#0A1F5C] px-5 py-2.5 text-xs font-semibold text-white ring-1 ring-white/15 transition-colors hover:bg-[#0284C7]"
          >
            <Lightbulb className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>{NAV_CTA.label}</span>
          </button>
        </div>

        {/* Mobile Hamburger when scrolled */}
        {scrolled && (
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-white/25 bg-white/10 text-white lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        )}
      </nav>

      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="absolute inset-x-0 top-full z-50 max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-white/10 bg-[#030D1C] px-5 pb-6 pt-3 shadow-2xl lg:hidden"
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
                      className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-left text-sm font-medium text-white/90 hover:bg-white/10"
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
                              onClick={(e) => {
                                setMobileOpen(false);
                                setMobileSubOpen(false);
                                const division = child.href.includes(
                                  "facilities"
                                )
                                  ? "facilities"
                                  : "manpower";
                                if (window.location.pathname === "/") {
                                  e.preventDefault();
                                  window.history.replaceState(
                                    null,
                                    "",
                                    child.href
                                  );
                                  window.dispatchEvent(
                                    new CustomEvent("gtc-select-division", {
                                      detail: { division },
                                    })
                                  );
                                }
                              }}
                              className="block rounded-md px-2 py-2 text-xs font-medium text-white/75 hover:text-white"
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
                    className="block rounded-md px-3 py-2.5 text-sm font-medium text-white/85 hover:bg-white/10"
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
              className="flex w-full items-center justify-center gap-2 rounded-sm bg-[#0284C7] px-5 py-3 text-sm font-semibold text-white"
            >
              <Lightbulb className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>{NAV_CTA.label}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
