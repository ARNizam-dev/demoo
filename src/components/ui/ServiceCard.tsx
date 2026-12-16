"use client";

import Link from "next/link";
import {
  Anchor,
  ArrowUpRight,
  Building2,
  Cog,
  Fuel,
  Shield,
  Sparkles,
  Utensils,
  Zap,
} from "lucide-react";
import type { ServiceItem } from "@/data/content";
import { useQuoteModal } from "@/components/ui/QuoteModal";
import { SafeImage } from "@/components/ui/SafeImage";

interface ServiceCardProps {
  service: ServiceItem;
  divisionName?: string;
}

const iconMap = {
  fuel: Fuel,
  building: Building2,
  cog: Cog,
  zap: Zap,
  sparkles: Sparkles,
  utensils: Utensils,
  shield: Shield,
  anchor: Anchor,
};

export function ServiceCard({ service, divisionName }: ServiceCardProps) {
  const Icon = iconMap[service.icon];
  const { openQuoteModal } = useQuoteModal();

  return (
    <article className="group relative flex w-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white p-2.5 shadow-[0_8px_30px_rgba(6,20,64,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#2BA5F7]/40 hover:shadow-[0_20px_48px_rgba(6,20,64,0.14)]">
      {/* Rounded Image Frame with Floating Icon */}
      <Link
        href={service.href}
        className="relative block h-48 w-full overflow-hidden rounded-xl bg-[#030D1C]"
      >
        <SafeImage
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#030D1C]/80 via-[#030D1C]/15 to-transparent"
        />

        <div className="absolute right-3 top-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-white/15 text-white backdrop-blur-md transition-colors duration-300 group-hover:border-[#2BA5F7]/50 group-hover:bg-[#2BA5F7] group-hover:text-[#030D1C]">
            <Icon className="h-4 w-4 stroke-[2]" aria-hidden="true" />
          </span>
        </div>

        {divisionName && (
          <div className="absolute bottom-3 left-3 right-3">
            <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.16em] text-white/80">
              {divisionName}
            </span>
          </div>
        )}
      </Link>

      {/* Card Content */}
      <div className="flex flex-1 flex-col px-2.5 pb-2 pt-4">
        <Link href={service.href} className="group/title">
          <h3 className="font-heading text-[17px] font-bold leading-snug text-[#061440] transition-colors group-hover/title:text-[#2BA5F7]">
            {service.title}
          </h3>
        </Link>

        <p className="mt-2 line-clamp-3 flex-1 text-[13px] leading-relaxed text-slate-600">
          {service.description}
        </p>

        {/* Footer Actions: View Details + Request Quote */}
        <div className="mt-5 flex items-center gap-2">
          <button
            type="button"
            onClick={() => openQuoteModal(divisionName)}
            aria-label={`Request quote for ${service.title}`}
            className="flex flex-1 items-center justify-between rounded-xl bg-surface px-3.5 py-2.5 text-left transition-all duration-300 group-hover:bg-[#061440]"
          >
            <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-navy transition-colors duration-300 group-hover:text-white">
              Request Quote
            </span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-navy shadow-sm transition-all duration-300 group-hover:bg-[#FFD21E] group-hover:text-[#051024]">
              <ArrowUpRight
                className="h-3.5 w-3.5 stroke-[2.25]"
                aria-hidden="true"
              />
            </span>
          </button>

          <Link
            href={service.href}
            aria-label={`Learn more about ${service.title}`}
            className="inline-flex items-center justify-center rounded-xl border border-navy/15 px-3 py-2.5 text-[11px] font-semibold text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white"
          >
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}
