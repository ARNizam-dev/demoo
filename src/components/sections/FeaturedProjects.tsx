"use client";

import { useCallback, useState } from "react";
import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Clock,
  Eye,
  MapPin,
  Users,
  X,
} from "lucide-react";
import {
  FEATURED_PROJECTS,
  PROJECTS_HEADER,
  type ProjectItem,
} from "@/data/content";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { useQuoteModal } from "@/components/ui/QuoteModal";
import { SafeImage } from "@/components/ui/SafeImage";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function FeaturedProjects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const { openQuoteModal } = useQuoteModal();
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      align: "start",
      loop: true,
      slidesToScroll: 1,
    },
    [Autoplay({ delay: 4200, stopOnInteraction: true })]
  );

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-gradient-to-br from-[#061440] via-[#0A1F5C] to-[#0D2B7A] py-16 text-white lg:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-[#FFD21E]/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto flex max-w-[1240px] flex-col gap-8 px-6 lg:flex-row lg:items-center lg:gap-10 lg:px-10">
        <Reveal direction="left" className="shrink-0 lg:w-[290px]">
          <SectionLabel text={PROJECTS_HEADER.label} light />
          <h2 className="mt-3 font-heading text-2xl font-bold leading-snug text-white sm:text-3xl">
            {PROJECTS_HEADER.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/75">
            {PROJECTS_HEADER.description}
          </p>
          <div className="mt-6">
            <Button href={PROJECTS_HEADER.ctaHref} variant="white">
              <span>{PROJECTS_HEADER.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </Reveal>

        <Reveal
          direction="right"
          delay={0.1}
          className="flex min-w-0 flex-1 items-center gap-4"
        >
          <div ref={emblaRef} className="min-w-0 flex-1 overflow-hidden">
            <div className="-ml-4 flex">
              {FEATURED_PROJECTS.map((project) => (
                <div
                  key={project.id}
                  className="min-w-0 flex-[0_0_100%] pl-4 sm:flex-[0_0_50%] lg:flex-[0_0_50%]"
                >
                  <motion.button
                    type="button"
                    whileHover={{ y: -6, scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                    onClick={() => setSelectedProject(project)}
                    aria-label={`View details for ${project.title}`}
                    className="group relative flex h-[280px] w-full flex-col justify-end overflow-hidden rounded-2xl border border-white/15 bg-navy-dark text-left shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD21E]"
                  >
                    <SafeImage
                      src={project.image}
                      alt={project.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#030D1C] via-[#061440]/60 to-transparent"
                    />

                    {/* Top badges */}
                    <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#030D1C]/75 px-2.5 py-1 text-[10px] font-semibold text-[#FFD21E] backdrop-blur-md">
                        <Users className="h-3 w-3" aria-hidden="true" />
                        <span>{project.personnelDeployed}</span>
                      </span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-all duration-200 group-hover:bg-[#FFD21E] group-hover:text-[#051024]">
                        <Eye className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>

                    <div className="relative z-10 p-5">
                      <p className="inline-flex items-center gap-1 text-[11px] font-medium text-[#2BA5F7]">
                        <MapPin className="h-3 w-3" aria-hidden="true" />
                        <span>{project.location}</span>
                      </p>
                      <h3 className="mt-1 font-heading text-base font-bold leading-snug text-white transition-colors group-hover:text-[#FFD21E]">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-white/75">
                        {project.scopeOfWork}
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-1.5">
                        {project.servicesProvided.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-medium text-white/85"
                          >
                            {tag}
                          </span>
                        ))}
                        <span className="text-[10px] font-semibold text-[#FFD21E]">
                          · {project.duration}
                        </span>
                      </div>
                    </div>
                  </motion.button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex shrink-0 flex-col gap-2.5">
            <button
              type="button"
              onClick={scrollPrev}
              aria-label="Previous project"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-sm transition-colors hover:border-[#FFD21E] hover:bg-[#FFD21E] hover:text-navy-dark"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={scrollNext}
              aria-label="Next project"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-sm transition-colors hover:border-[#FFD21E] hover:bg-[#FFD21E] hover:text-navy-dark"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </Reveal>
      </div>

      {/* Detailed Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-dark/80 p-4 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selectedProject.title}
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-white text-text shadow-2xl"
            >
              <div className="relative h-56 w-full bg-gray-900 sm:h-64">
                <SafeImage
                  src={selectedProject.image}
                  alt={selectedProject.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 680px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030D1C]/85 via-transparent to-transparent" />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project preview"
                  className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-navy-dark/80 text-white transition-colors hover:bg-navy"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
                <div className="absolute bottom-4 left-5 right-5 text-white">
                  <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2BA5F7]">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{selectedProject.location}</span>
                  </p>
                  <h3 className="mt-1 font-heading text-xl font-bold">
                    {selectedProject.title}
                  </h3>
                </div>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-1 gap-3 rounded-xl bg-surface p-4 sm:grid-cols-3">
                  <div>
                    <p className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-muted">
                      <Building2 className="h-3 w-3" aria-hidden="true" />
                      <span>Client</span>
                    </p>
                    <p className="mt-1 text-xs font-semibold text-navy">
                      {selectedProject.client}
                    </p>
                  </div>
                  <div>
                    <p className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-muted">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      <span>Duration</span>
                    </p>
                    <p className="mt-1 text-xs font-semibold text-navy">
                      {selectedProject.duration}
                    </p>
                  </div>
                  <div>
                    <p className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-muted">
                      <Users className="h-3 w-3" aria-hidden="true" />
                      <span>Deployed</span>
                    </p>
                    <p className="mt-1 text-xs font-semibold text-navy">
                      {selectedProject.personnelDeployed}
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-navy">
                    Scope of Work
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {selectedProject.scopeOfWork}
                  </p>
                </div>

                <div className="mt-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-navy">
                    Services Provided
                  </h4>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {selectedProject.servicesProvided.map((service) => (
                      <span
                        key={service}
                        className="rounded-full border border-navy/15 bg-surface px-3 py-1 text-xs font-medium text-navy"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex justify-end gap-3 border-t border-gray-100 pt-4">
                  <Button
                    onClick={() => {
                      setSelectedProject(null);
                      openQuoteModal();
                    }}
                    variant="primary"
                  >
                    <span>Request Similar Deployment</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
