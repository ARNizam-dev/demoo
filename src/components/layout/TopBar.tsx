import Link from "next/link";
import {
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from "lucide-react";
import { SITE_INFO, SOCIAL_LINKS } from "@/data/content";

const socialIconMap = {
  linkedin: Linkedin,
  instagram: Instagram,
  youtube: Youtube,
};

export function TopBar() {
  return (
    <div className="bg-navy text-white text-xs">
      <div className="mx-auto flex min-h-8 max-w-[1240px] flex-wrap items-center justify-between gap-2 px-6 py-1.5 lg:px-10">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-white/80" aria-hidden="true" />
            <span>{SITE_INFO.location}</span>
          </span>
          <span className="hidden text-white/30 sm:inline" aria-hidden="true">
            |
          </span>
          <Link
            href={SITE_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
          >
            <Phone className="h-3.5 w-3.5 text-white/80" aria-hidden="true" />
            <span>{SITE_INFO.phone}</span>
          </Link>
          <span className="hidden text-white/30 sm:inline" aria-hidden="true">
            |
          </span>
          <Link
            href={SITE_INFO.emailHref}
            className="hidden items-center gap-1.5 transition-colors hover:text-accent sm:inline-flex"
          >
            <Mail className="h-3.5 w-3.5 text-white/80" aria-hidden="true" />
            <span>{SITE_INFO.email}</span>
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden text-white/80 sm:inline">
            {SITE_INFO.followUsLabel}
          </span>
          <div className="flex items-center gap-2.5">
            {SOCIAL_LINKS.map((social) => {
              const Icon = socialIconMap[social.name];
              return (
                <Link
                  key={social.name}
                  href={social.href}
                  aria-label={social.ariaLabel}
                  className="text-white/90 transition-colors hover:text-accent"
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
