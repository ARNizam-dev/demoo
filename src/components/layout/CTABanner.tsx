"use client";

import { ArrowRight, Phone } from "lucide-react";
import { CTA_BANNER } from "@/data/content";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { useQuoteModal } from "@/components/ui/QuoteModal";
import { SafeImage } from "@/components/ui/SafeImage";

export function CTABanner() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section
      id="contact"
      aria-label="Call to Action"
      className="relative overflow-hidden rounded-t-3xl bg-navy text-white"
    >
      <div className="pointer-events-none absolute inset-0 opacity-10">
        <SafeImage
          src={CTA_BANNER.backgroundImage}
          alt={CTA_BANNER.backgroundAlt}
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <Reveal className="relative z-10 mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-6 px-6 py-10 sm:py-12 lg:flex-row lg:items-center lg:px-10">
        <div>
          <h3 className="font-heading text-2xl font-bold leading-snug text-white sm:text-[28px]">
            {CTA_BANNER.heading}
          </h3>
          <p className="mt-1.5 text-sm text-white/80">
            {CTA_BANNER.subheading}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3.5">
          <Button href={CTA_BANNER.phoneHref} variant="outline-white">
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>{CTA_BANNER.phoneLabel}</span>
          </Button>
          <Button onClick={() => openQuoteModal()} variant="white">
            <span>{CTA_BANNER.ctaLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
