"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { MessageCircle, Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { FOOTER_LINKS, SITE_INFO } from "@/data/content";
import { Reveal } from "@/components/ui/MotionPrimitives";

// Replace these with the company page links
const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/mostech/", Icon: Linkedin },
  { label: "Facebook", href: "https://www.facebook.com/mostech.ae", Icon: Facebook },
  { label: "Instagram", href: "https://www.instagram.com/mostech.ae", Icon: Instagram },
  { label: "WhatsApp", href: "https://wa.me/971502998347", Icon: MessageCircle },
];

export function Footer() {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="bg-navy-dark text-white/80">
      <div className="mx-auto max-w-[1240px] px-6 py-10 lg:px-10">
        <Reveal className="grid items-start gap-10 border-b border-white/10 pb-8 md:grid-cols-[1.6fr_1fr_1fr]">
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
            <div className="mt-5 flex gap-3">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white hover:text-navy">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer Quick Links">
            <h3 className="text-base font-bold leading-6 text-white">Quick Links</h3>
            <ul className="mt-5 flex flex-col gap-3 text-sm font-medium">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-base font-bold leading-6 text-white">Get in Touch</h3>
            <div className="mt-5 flex flex-col gap-3 text-sm">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>{SITE_INFO.location}</span>
              </span>
              <Link href={SITE_INFO.phoneHref} className="inline-flex items-center gap-2 hover:text-white">
                <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>{SITE_INFO.phone}</span>
              </Link>
              <Link href={SITE_INFO.emailHref} className="inline-flex items-center gap-2 hover:text-white">
                <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>{SITE_INFO.email}</span>
              </Link>
            </div>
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