"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowRight, Star } from "lucide-react";
import { BRAND, STUDIO_SPECIALTIES } from "@/lib/marlowe-data";
import { useSafeReducedMotion } from "./premium-shell";

const MANIFESTO_TEXT =
  "Fades and finger waves, beards and balayage. One studio, one standard, and every head of hair treated with the same care.";

const MANIFESTO_WORDS = MANIFESTO_TEXT.split(" ");

function ScrollRevealWord({
  word,
  index,
  total,
  progress,
  reduced,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reduced: boolean;
}) {
  const start = (index / total) * 0.72;
  const end = Math.min(1, start + 0.28);
  const opacity = useTransform(progress, [start, end], [0.22, 1]);

  if (reduced) {
    return <span className="text-espresso">{word} </span>;
  }

  return (
    <motion.span style={{ opacity }} className="inline-block text-espresso">
      {word}&nbsp;
    </motion.span>
  );
}

export function StudioManifesto() {
  const prefersReduced = useSafeReducedMotion();
  const manifestoRef = useRef<HTMLDivElement | null>(null);
  const [activeId, setActiveId] = useState<string>("spec-balayage");

  const { scrollYProgress } = useScroll({
    target: manifestoRef,
    offset: ["start 82%", "center 42%"],
  });

  return (
    <section
      id="studio"
      className="relative bg-parchment py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Top Manifesto Split */}
        <div
          ref={manifestoRef}
          className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12"
        >
          <div className="lg:col-span-8">
            {/* Scissor 02 Badge */}
            <div className="inline-flex items-center overflow-hidden rounded-[2px] text-[11px] font-medium tracking-[0.04em]">
              <span className="bg-espresso px-2 py-1 font-mono text-[10px] text-parchment">
                02
              </span>
              <span className="bg-stone px-2.5 py-1 text-espresso">
                The studio
              </span>
            </div>

            <h2 className="mt-6 text-balance font-sans text-[clamp(1.85rem,3.6vw,3.15rem)] font-medium leading-[1.14] tracking-[-0.03em] text-espresso">
              {MANIFESTO_WORDS.map((word, index) => (
                <ScrollRevealWord
                  key={`${word}-${index}`}
                  word={word}
                  index={index}
                  total={MANIFESTO_WORDS.length}
                  progress={scrollYProgress}
                  reduced={prefersReduced}
                />
              ))}
            </h2>
          </div>

          <div className="lg:col-span-4 lg:pt-8">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-0.5" aria-hidden="true">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star
                    key={n}
                    className="h-3.5 w-3.5 fill-bronze text-bronze"
                  />
                ))}
              </div>
              <span className="font-mono text-[11px] text-muted-ink tabular-nums">
                {BRAND.rating} from {BRAND.reviewCount}+ demo reviews
              </span>
            </div>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-ink sm:text-[15px]">
              Twelve stylists, one open floor. Every visit starts with a real
              consultation at the mirror, so you know the plan and the price
              before we begin.
            </p>

            <Link
              href="/funnel"
              className="mt-6 inline-flex items-center gap-2 rounded-[3px] border border-espresso/25 bg-transparent px-4 py-2.5 text-[13px] font-medium text-espresso transition-colors hover:border-espresso hover:bg-espresso hover:text-parchment focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
            >
              Book a consultation
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* 5-Column Vertical Expanding Editorial Specialty Strip */}
        <div
          aria-label="Studio specialties"
          className="mt-14 flex flex-col gap-3 sm:h-[440px] sm:flex-row lg:h-[490px]"
        >
          {STUDIO_SPECIALTIES.map((spec) => {
            const isExpanded = activeId === spec.id;
            return (
              <button
                key={spec.id}
                type="button"
                onMouseEnter={() => setActiveId(spec.id)}
                onFocus={() => setActiveId(spec.id)}
                onClick={() => setActiveId(spec.id)}
                aria-expanded={isExpanded}
                className={`group relative overflow-hidden rounded-[2px] bg-espresso text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze ${
                  prefersReduced
                    ? ""
                    : "transition-[flex-grow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                } ${
                  isExpanded
                    ? "h-[280px] sm:h-full sm:flex-[2.8]"
                    : "h-[92px] sm:h-full sm:flex-1"
                }`}
              >
                <img
                  src={spec.image}
                  alt={spec.imageAlt}
                  className={`h-full w-full object-cover ${
                    spec.objectPosition ?? "object-center"
                  } transition-transform duration-700 ${
                    isExpanded ? "scale-[1.02]" : "scale-105 opacity-85"
                  }`}
                />

                {/* Bottom contrast scrim */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-t transition-opacity duration-300 ${
                    isExpanded
                      ? "from-espresso/85 via-espresso/15 to-transparent"
                      : "from-espresso/80 via-espresso/28 to-espresso/10"
                  }`}
                />

                {/* Active Expanded Caption */}
                {isExpanded ? (
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <span className="font-mono text-[10px] tracking-[0.14em] text-bronze-light">
                      • {spec.number}
                    </span>
                    <p className="mt-1 font-sans text-xl font-semibold tracking-[-0.02em] text-parchment sm:text-2xl">
                      {spec.label}
                    </p>
                    <p className="mt-1 max-w-xs text-xs leading-relaxed text-parchment/82 sm:text-[13px]">
                      {spec.caption}
                    </p>
                  </div>
                ) : (
                  /* Collapsed Label — horizontal on mobile, vertical bottom-to-top on desktop */
                  <div className="absolute inset-0 flex items-end p-4 sm:justify-center sm:pb-6">
                    <span className="flex items-center gap-2 text-base font-medium tracking-[-0.01em] text-parchment sm:[writing-mode:vertical-rl] sm:rotate-180 sm:text-[22px]">
                      <span>{spec.label}</span>
                      <span className="font-mono text-[10px] tracking-[0.12em] text-parchment/70">
                        {spec.number}
                      </span>
                    </span>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
