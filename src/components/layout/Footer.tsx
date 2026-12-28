"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { FOOTER_LINKS, SITE_INFO } from "@/data/content";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function Footer() {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="bg-navy-dark text-white/80">
      <div className="mx-auto max-w-[1240px] px-6 py-10 lg:px-10">
        <Reveal className="flex flex-col justify-between gap-8 border-b border-white/10 pb-8 md:flex-row md:items-center">
          <div>
            <Link
              href="#home"
              className="inline-flex items-center gap-2.5"
              aria-label={SITE_INFO.brandName}
            >
              {!logoError ? (
                <Image
                  src={SITE_INFO.logoPath}
                  alt={`${SITE_INFO.brandName} logo`}
                  width={260}
                  height={180}
                  className="h-28 w-auto object-contain sm:h-32"
                  onError={() => setLogoError(true)}
                />
              ) : (
                <div className="flex flex-col leading-none">
                  <span className="font-heading text-xl font-bold tracking-tight text-white">
                    {SITE_INFO.brandName}
                  </span>
                  <span className="text-[9px] font-semibold tracking-[0.2em] text-white/60">
                    {SITE_INFO.brandTagline}
                  </span>
                </div>
              )}
            </Link>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-white/65">
              {SITE_INFO.description}
            </p>
          </div>

          <nav aria-label="Footer Quick Links">
            <ul className="flex flex-col gap-2.5 text-xs font-medium">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-2 text-xs">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>{SITE_INFO.location}</span>
            </span>
            <Link
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>{SITE_INFO.phone}</span>
            </Link>
            <Link
              href={SITE_INFO.emailHref}
              className="inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>{SITE_INFO.email}</span>
            </Link>
          </div>
        </Reveal>

        <div className="pt-6 text-center text-xs text-white/60">
          © All Rights Reserved | Developed by{" "}
          <a
            href="https://www.mostech.ae/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-white underline-offset-4 hover:underline"
          >
            Mostech
          </a>
        </div>
      </div>
    </footer>
  );
}