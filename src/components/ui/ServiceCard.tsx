import Link from "next/link";
import {
  Anchor,
  ArrowRight,
  Building2,
  Cog,
  Fuel,
  Shield,
  Sparkles,
  Utensils,
  Zap,
} from "lucide-react";
import type { ServiceItem } from "@/data/content";
import { SafeImage } from "@/components/ui/SafeImage";

interface ServiceCardProps {
  service: ServiceItem;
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

export function ServiceCard({ service }: ServiceCardProps) {
  const Icon = iconMap[service.icon];

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_38px_rgba(10,31,92,0.14)]">
      <div className="relative h-44 w-full overflow-hidden bg-gray-200">
        <SafeImage
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute right-3 top-3 rounded-md bg-navy/85 px-2 py-0.5 font-heading text-[11px] font-semibold tracking-wider text-white backdrop-blur-sm">
          {service.number}
        </span>
      </div>

      <div className="relative flex flex-1 flex-col px-5 pb-5 pt-4">
        <div className="-mt-10 mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-navy shadow-md ring-1 ring-gray-100">
          <Icon className="h-6 w-6 stroke-[1.75]" aria-hidden="true" />
        </div>

        <h3 className="font-heading text-lg font-semibold leading-snug text-navy">
          {service.title}
        </h3>

        <p className="mt-2 flex-1 text-xs leading-relaxed text-muted">
          {service.description}
        </p>

        <div className="mt-4 flex justify-end">
          <Link
            href={service.href}
            aria-label={`Learn more about ${service.title}`}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-surface text-navy transition-colors duration-200 group-hover:bg-navy group-hover:text-white"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
