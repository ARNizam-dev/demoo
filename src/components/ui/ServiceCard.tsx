"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ServiceItem } from "@/data/content";
import { useQuoteModal } from "@/components/ui/QuoteModal";
import { SafeImage } from "@/components/ui/SafeImage";

interface ServiceCardProps {
  service: ServiceItem;
  divisionName?: string;
}

export function ServiceCard({ service, divisionName }: ServiceCardProps) {
  const { openQuoteModal } = useQuoteModal();

  return (
    <article className="group flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-navy/10 bg-surface transition-colors duration-300 hover:border-navy/25">
      {/* Top Content Area (New Genre Process Card style: clean text first, no drop shadows) */}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        {divisionName && (
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#0284C7]">
            {divisionName}
          </p>
        )}

        <Link href={service.href} className="mt-2 block">
          <h3 className="font-heading text-2xl font-medium leading-[1.15] tracking-[-0.015em] text-navy transition-colors group-hover:text-[#0284C7]">
            {service.title}
          </h3>
        </Link>

        <p className="mt-3 line-clamp-3 flex-1 text-sm leading-[1.45] tracking-[-0.01em] text-muted">
          {service.description}
        </p>

        {/* Pill Controls (50px radius) */}
        <div className="mt-6 flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => openQuoteModal(divisionName)}
            className="inline-flex items-center gap-1.5 rounded-full bg-navy px-4 py-2 text-xs font-medium tracking-[-0.01em] text-white transition-colors hover:bg-navy-dark"
          >
            <span>Request Quote</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <Link
            href={service.href}
            className="inline-flex items-center rounded-full border border-navy/15 bg-white px-4 py-2 text-xs font-medium tracking-[-0.01em] text-navy transition-colors hover:border-navy"
          >
            Details
          </Link>
        </div>
      </div>

      {/* Lower Full-Bleed Edge-to-Edge Photograph Cap */}
      <Link
        href={service.href}
        className="relative block h-48 w-full overflow-hidden bg-navy-dark"
      >
        <SafeImage
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </Link>
    </article>
  );
}
