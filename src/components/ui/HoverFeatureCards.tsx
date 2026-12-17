"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { SafeImage } from "@/components/ui/SafeImage";

function cn(...classes: (string | undefined | false | null)[]) {
  return classes.filter(Boolean).join(" ");
}

export interface HoverFeatureCardItem {
  name: string;
  description: string;
  href?: string;
  img?: string;
  imgLight?: string;
  imgClassName?: string;
  imgWidth?: number;
  containerClassName?: string;
  fadeBottom?: boolean;
  soon?: boolean;
}

export interface HoverFeatureCardsProps {
  items: HoverFeatureCardItem[];
  className?: string;
  renderLink?: (href: string, children: React.ReactNode) => React.ReactNode;
}

function HoverFeatureCard({
  item,
  index = 0,
  renderLink,
}: {
  item: HoverFeatureCardItem;
  index?: number;
  renderLink?: HoverFeatureCardsProps["renderLink"];
}) {
  const imageSrc = item.imgLight ?? item.img;

  const inner = (
    <motion.div
      initial={{ opacity: 0, y: 32, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      whileHover="hover"
      animate="rest"
      whileTap={{ scale: item.href && !item.soon ? 0.97 : 1 }}
      transition={{
        type: "spring",
        stiffness: 220,
        damping: 18,
        delay: index * 0.08,
      }}
      variants={{ rest: { y: 0 } }}
      className={cn(
        "group relative flex w-full flex-col",
        item.soon
          ? "cursor-not-allowed opacity-80"
          : item.href
            ? "cursor-pointer"
            : ""
      )}
    >
      <div
        className={cn(
          "relative z-10 flex h-64 w-full flex-col overflow-hidden rounded-3xl border bg-surface transition-colors",
          !item.soon && item.href ? "hover:border-navy/35" : "",
          item.soon ? "border-dashed border-navy/15" : "border-navy/15"
        )}
      >
        {item.soon && (
          <span className="absolute right-3 top-3 z-20 rounded-full border border-navy/15 bg-white px-2.5 py-1 text-xs text-muted">
            Coming soon
          </span>
        )}

        <div
          className={cn(
            "relative flex h-full w-full flex-col justify-between overflow-hidden px-5 pb-4 pt-6",
            item.containerClassName
          )}
        >
          <span
            className={cn(
              "relative z-20 font-heading text-xl font-medium tracking-tight",
              item.soon ? "text-muted" : "text-navy"
            )}
          >
            {item.name}
          </span>

          {imageSrc && (
            <div className="relative mt-3 h-40 w-full overflow-hidden rounded-2xl">
              <SafeImage
                src={imageSrc}
                alt={item.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className={cn(
                  "object-cover transition-transform duration-500 group-hover:scale-105",
                  item.imgClassName
                )}
              />
            </div>
          )}

          {item.fadeBottom && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-20 bg-gradient-to-t from-surface via-surface/60 to-transparent" />
          )}
        </div>
      </div>

      <motion.div
        variants={{
          rest: { opacity: 0.25, y: -28 },
          hover: { opacity: 1, y: 0 },
        }}
        transition={{ type: "spring", stiffness: 200, damping: 16 }}
        className="z-0 w-11/12 self-center overflow-hidden"
      >
        <div className="relative rounded-b-3xl border border-t-0 border-navy/15 bg-white px-5 py-3.5">
          <div className="pointer-events-none absolute -left-1 -top-1 h-10 w-[103%] bg-gradient-to-b from-surface/70 to-transparent" />
          <p className="relative z-10 line-clamp-3 text-xs leading-relaxed text-muted sm:text-sm">
            {item.description}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );

  if (item.href && renderLink) {
    return renderLink(item.href, inner);
  }

  return inner;
}

function HoverFeatureCards({
  items,
  className,
  renderLink,
}: HoverFeatureCardsProps) {
  return (
    <div
      className={cn("grid w-full grid-cols-1 gap-4 sm:grid-cols-2", className)}
    >
      {items.map((item, idx) => (
        <HoverFeatureCard
          key={item.name}
          item={item}
          index={idx}
          renderLink={renderLink}
        />
      ))}
    </div>
  );
}

export { HoverFeatureCards, HoverFeatureCard };
