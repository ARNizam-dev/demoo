"use client";

import { useCallback, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Eye, X } from "lucide-react";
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
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: true,
    slidesToScroll: 1,
  });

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
        className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-[#C6D92B]/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto flex max-w-[1240px] flex-col gap-8 px-6 lg:flex-row lg:items-center lg:gap-10 lg:px-10">
        <Reveal direction="left" className="shrink-0 lg:w-[270px]">
          <SectionLabel text={PROJECTS_HEADER.label} light />
          <h2 className="mt-3 font-heading text-2xl font-bold leading-snug text-white sm:text-3xl">
            {PROJECTS_HEADER.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/75">
            {PROJECTS_HEADER.description}
          </p>
          <div className="mt-6">
            <Button onClick={() => openQuoteModal()} variant="white">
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
                  className="min-w-0 flex-[0_0_100%] pl-4 sm:flex-[0_0_50%] lg:flex-[0_0_33.3333%]"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Preview ${project.title}`}
                    className="group relative h-[215px] w-full overflow-hidden rounded-2xl border border-white/15 bg-navy-dark text-left shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <SafeImage
                      src={project.image}
                      alt={project.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#061440]/90 via-[#061440]/30 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100"
                    />
                    <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-md transition-all duration-200 group-hover:opacity-100">
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <p className="font-heading text-sm font-semibold leading-snug text-white transition-colors group-hover:text-accent">
                        {project.title}
                      </p>
                    </div>
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex shrink-0 flex-col gap-2.5">
            <button
              type="button"
              onClick={scrollPrev}
              aria-label="Previous project"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-sm transition-colors hover:border-accent hover:bg-accent hover:text-navy-dark"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={scrollNext}
              aria-label="Next project"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-sm transition-colors hover:border-accent hover:bg-accent hover:text-navy-dark"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </Reveal>
      </div>

      {/* Interactive Project Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-dark/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selectedProject.title}
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-white text-text shadow-2xl"
            >
              <div className="relative h-64 w-full bg-gray-200 sm:h-80">
                <SafeImage
                  src={selectedProject.image}
                  alt={selectedProject.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 672px"
                  className="object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project preview"
                  className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-navy-dark/75 text-white backdrop-blur-sm transition-colors hover:bg-navy"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-navy/60">
                    GTCGlobal Featured Project
                  </p>
                  <h3 className="mt-1 font-heading text-xl font-bold text-navy">
                    {selectedProject.title}
                  </h3>
                </div>
                <Button
                  onClick={() => {
                    setSelectedProject(null);
                    openQuoteModal();
                  }}
                  variant="primary"
                >
                  <span>Inquire Similar Project</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
