"use client";

import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowRight, ChevronLeft } from "lucide-react";
import { FEATURED_PROJECTS, PROJECTS_HEADER } from "@/data/content";
import { Button } from "@/components/ui/Button";
import { SafeImage } from "@/components/ui/SafeImage";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function FeaturedProjects() {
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
      className="border-b border-gray-100 bg-white py-16 lg:py-20"
    >
      <div className="mx-auto flex max-w-[1240px] flex-col gap-8 px-6 lg:flex-row lg:items-center lg:gap-10 lg:px-10">
        <div className="shrink-0 lg:w-[270px]">
          <SectionLabel text={PROJECTS_HEADER.label} />
          <h2 className="mt-3 font-heading text-2xl font-bold leading-snug text-navy sm:text-3xl">
            {PROJECTS_HEADER.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {PROJECTS_HEADER.description}
          </p>
          <div className="mt-6">
            <Button href={PROJECTS_HEADER.ctaHref} variant="primary">
              <span>{PROJECTS_HEADER.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>

        <div className="flex min-w-0 flex-1 items-center gap-4">
          <div ref={emblaRef} className="min-w-0 flex-1 overflow-hidden">
            <div className="-ml-4 flex">
              {FEATURED_PROJECTS.map((project) => (
                <div
                  key={project.id}
                  className="min-w-0 flex-[0_0_100%] pl-4 sm:flex-[0_0_50%] lg:flex-[0_0_33.3333%]"
                >
                  <div className="group relative h-[200px] overflow-hidden rounded-xl bg-gray-200 shadow-sm">
                    <SafeImage
                      src={project.image}
                      alt={project.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#061440]/90 via-[#061440]/35 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 transition-all duration-300 translate-y-1 group-hover:translate-y-0 group-hover:opacity-100">
                      <p className="font-heading text-sm font-semibold leading-snug text-white">
                        {project.title}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex shrink-0 flex-col gap-2.5">
            <button
              type="button"
              onClick={scrollPrev}
              aria-label="Previous project"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-muted transition-colors hover:border-navy hover:text-navy"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={scrollNext}
              aria-label="Next project"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-navy bg-white text-navy transition-colors hover:bg-navy hover:text-white"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
