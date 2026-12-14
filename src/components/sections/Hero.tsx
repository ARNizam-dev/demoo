"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ArrowRight } from "lucide-react";
import { HERO_ACTIONS, HERO_SLIDES } from "@/data/content";
import { Button } from "@/components/ui/Button";
import { SafeImage } from "@/components/ui/SafeImage";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function Hero() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 6000, stopOnInteraction: true }),
  ]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section
      id="home"
      aria-label="Hero"
      className="relative overflow-hidden bg-navy-dark"
    >
      <div ref={emblaRef} className="overflow-hidden">
        <div className="flex">
          {HERO_SLIDES.map((slide, index) => (
            <div
              key={slide.eyebrow}
              className="relative min-w-0 flex-[0_0_100%] h-[460px] sm:h-[480px]"
            >
              <SafeImage
                src={slide.image}
                alt={slide.imageAlt}
                fill
                priority={index === 0}
                sizes="100vw"
                className={`object-cover transition-transform duration-[6000ms] ease-out motion-reduce:transition-none motion-reduce:scale-100 ${
                  index === 0 ? "object-[75%_15%]" : "object-center"
                } ${index === selectedIndex ? "scale-105" : "scale-100"}`}
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#0A1F5C]/95 via-[#0A1F5C]/75 to-[#0A1F5C]/15"
              />

              <div className="relative z-10 mx-auto flex h-full max-w-[1240px] flex-col justify-center px-6 pb-12 pt-4 lg:px-10">
                <div className="max-w-2xl">
                  <SectionLabel text={slide.eyebrow} light />

                  {index === 0 ? (
                    <h1 className="mt-4 font-heading text-3xl font-bold leading-[1.22] text-white sm:text-4xl lg:text-[50px] lg:leading-[1.18]">
                      {slide.heading}
                    </h1>
                  ) : (
                    <h2 className="mt-4 font-heading text-3xl font-bold leading-[1.22] text-white sm:text-4xl lg:text-[50px] lg:leading-[1.18]">
                      {slide.heading}
                    </h2>
                  )}

                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
                    {slide.description}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3.5">
                    <Button href={HERO_ACTIONS.primaryHref} variant="white">
                      <span>{HERO_ACTIONS.primaryLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                    <Button
                      href={HERO_ACTIONS.secondaryHref}
                      variant="outline-white"
                    >
                      {HERO_ACTIONS.secondaryLabel}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-5 z-20 mx-auto max-w-[1240px] px-6 lg:px-10">
        <div className="pointer-events-auto flex items-center gap-2">
          {HERO_SLIDES.map((slide, index) => {
            const isActive = index === selectedIndex;
            return (
              <button
                key={slide.eyebrow}
                type="button"
                onClick={() => emblaApi?.scrollTo(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={isActive ? "true" : undefined}
                className={`h-2 rounded-full transition-all duration-300 ${
                  isActive
                    ? "w-5 bg-white"
                    : "w-2 bg-white/45 hover:bg-white/75"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
