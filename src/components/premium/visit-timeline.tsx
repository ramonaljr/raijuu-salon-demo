"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Clock } from "lucide-react";
import { VISIT_STEPS } from "@/lib/marlowe-data";
import { useSafeReducedMotion } from "./premium-shell";

export function VisitTimeline() {
  const prefersReduced = useSafeReducedMotion();
  const timelineRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 60%"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0.05, 1]);

  return (
    <section
      id="visit"
      className="relative bg-espresso py-20 text-parchment sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Sticky Top Header (Single H2 only!) */}
        <div className="grid gap-8 border-b border-parchment/14 pb-10 lg:sticky lg:top-[74px] lg:z-20 lg:grid-cols-12 lg:items-end lg:bg-espresso lg:py-6">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center overflow-hidden rounded-[2px] text-[12px] font-medium tracking-[0.04em]">
              <span className="bg-parchment px-2 py-1 font-mono text-[12px] text-espresso">
                07
              </span>
              <span className="bg-parchment/16 px-2.5 py-1 text-parchment">
                Your visit
              </span>
            </div>
            <h2 className="mt-4 text-balance text-[clamp(2rem,4.4vw,3.45rem)] font-medium leading-[1.05] tracking-[-0.03em] text-parchment">
              From first hello to the{" "}
              <span className="font-serif text-[1.08em] font-normal italic text-bronze-light">
                final mirror.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:justify-self-end">
            <p className="max-w-sm text-sm leading-relaxed text-muted-inverse">
              Four simple steps, no rush and no surprises. Here is how every
              visit to Marlowe Studio works.
            </p>
            <Link
              href="/funnel"
              className="mt-4 inline-flex items-center gap-2 rounded-[3px] bg-pure px-4 py-2.5 text-[13px] font-semibold text-espresso transition-colors hover:bg-bronze-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze-light"
            >
              Book a chair
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* 4-Step Editorial Timeline */}
        <div ref={timelineRef} className="relative mt-14 lg:pl-12">
          {/* Vertical Scroll Progress Track (Desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-2 top-4 hidden w-[1px] bg-parchment/15 lg:block"
          >
            <motion.div
              style={
                prefersReduced
                  ? { scaleY: 1, transformOrigin: "50% 0%" }
                  : { scaleY: lineScaleY, transformOrigin: "50% 0%" }
              }
              className="h-full w-full bg-bronze-light"
            />
          </div>

          <ol className="space-y-12 sm:space-y-16">
            {VISIT_STEPS.map((step) => (
              <li
                key={step.id}
                className="relative grid gap-6 border-b border-parchment/12 pb-12 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:items-center lg:gap-10"
              >
                {/* Timeline Dot (Desktop) */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[44px] top-6 hidden h-3 w-3 rounded-full border border-bronze-light bg-espresso lg:block"
                />

                {/* Copy Column */}
                <div className="lg:col-span-6">
                  <div className="flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.16em]">
                    <span className="text-bronze-light">{step.number}</span>
                    <span className="text-parchment/30">·</span>
                    <span className="inline-flex items-center gap-1.5 text-muted-inverse">
                      <Clock className="h-3.5 w-3.5 text-bronze-light" aria-hidden="true" />
                      {step.duration}
                    </span>
                  </div>

                  <h3 className="mt-3 text-2xl font-medium tracking-[-0.025em] text-parchment sm:text-[2rem]">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-inverse sm:text-[15px]">
                    {step.description}
                  </p>
                  <p className="mt-5 font-mono text-[12px] uppercase tracking-[0.14em] text-bronze-light">
                    {step.comfortNote}
                  </p>
                </div>

                {/* Editorial Frame */}
                <div className="lg:col-span-6">
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-[2px] bg-espresso-elevated">
                    <img
                      src={step.image}
                      alt={step.imageAlt}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
