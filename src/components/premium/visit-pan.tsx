"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowRight, Clock, Sparkles } from "lucide-react";
import { VISIT_STEPS } from "@/lib/marlowe-data";
import { useSafeReducedMotion } from "./premium-shell";

export function VisitPan() {
  const prefersReduced = useSafeReducedMotion();
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [maxTranslate, setMaxTranslate] = useState(920);

  useEffect(() => {
    const measure = () => {
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!viewport || !track) return;
      const overflow = Math.max(0, track.scrollWidth - viewport.clientWidth);
      setMaxTranslate(overflow);
    };

    measure();
    const observer = new ResizeObserver(measure);
    if (viewportRef.current) observer.observe(viewportRef.current);
    if (trackRef.current) observer.observe(trackRef.current);
    window.addEventListener("resize", measure);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -maxTranslate]);
  const barScale = useTransform(scrollYProgress, [0, 1], [0.12, 1]);

  return (
    <section
      id="visit"
      className="marlowe-grid-dark relative bg-espresso text-parchment"
    >
      {/* Desktop Pinned Horizontal Pan Stage */}
      <div
        ref={wrapperRef}
        className={prefersReduced ? "hidden" : "hidden lg:block lg:h-[230svh]"}
      >
        <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pt-16">
          {/* Header */}
          <div className="mx-auto w-full max-w-7xl px-10">
            <div className="flex items-end justify-between gap-8 pb-10">
              <div className="max-w-2xl">
                <p className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-bronze-light">
                  <span
                    className="h-[1px] w-7 bg-bronze-light/80"
                    aria-hidden="true"
                  />
                  05 · The Marlowe Visit
                </p>
                <h2 className="mt-4 text-balance text-[clamp(2.2rem,4.4vw,3.6rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-parchment">
                  From first hello to the{" "}
                  <span className="font-serif text-[1.08em] font-normal italic text-bronze-light">
                    final mirror.
                  </span>
                </h2>
              </div>

              <div className="flex flex-col items-end gap-3 pb-1">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-inverse">
                  Scroll to glide →
                </span>
                <div className="h-[2px] w-40 overflow-hidden rounded-full bg-parchment/15">
                  <motion.div
                    style={{ scaleX: barScale, transformOrigin: "0% 50%" }}
                    className="h-full w-full bg-bronze-light"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Horizontal Rail Viewport */}
          <div ref={viewportRef} className="w-full overflow-hidden">
            <motion.div
              ref={trackRef}
              data-pan-rail="true"
              style={{ x }}
              className="flex w-max flex-nowrap gap-6 pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))] pr-16 will-change-transform"
            >
              {VISIT_STEPS.map((step) => (
                <article
                  key={step.id}
                  className="group flex h-[430px] w-[390px] shrink-0 flex-col overflow-hidden rounded-[4px] border border-parchment/14 bg-espresso-card"
                >
                  <div className="relative h-56 w-full overflow-hidden bg-espresso-elevated">
                    <img
                      src={step.image}
                      alt={step.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute left-3.5 top-3.5 rounded-[3px] bg-espresso/85 px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-bronze-light backdrop-blur-sm">
                      {step.number}
                    </span>
                    <span className="absolute right-3.5 top-3.5 inline-flex items-center gap-1 rounded-[3px] bg-espresso/75 px-2.5 py-1 font-mono text-[10px] text-parchment backdrop-blur-sm">
                      <Clock className="h-3 w-3 text-bronze-light" aria-hidden="true" />
                      {step.duration}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="text-2xl font-semibold tracking-[-0.02em] text-parchment">
                        {step.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-muted-inverse">
                        {step.description}
                      </p>
                    </div>
                    <p className="inline-flex items-center gap-2 border-t border-parchment/10 pt-3.5 font-mono text-[11px] uppercase tracking-[0.12em] text-bronze-light">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      {step.comfortNote}
                    </p>
                  </div>
                </article>
              ))}

              {/* 5th Closing Parchment Card */}
              <article className="flex h-[430px] w-[390px] shrink-0 flex-col justify-between rounded-[4px] border border-parchment bg-parchment p-8 text-espresso">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-bronze">
                    05 · Next Step
                  </p>
                  <h3 className="mt-4 font-serif text-[2.6rem] font-normal italic leading-[1.04] text-espresso">
                    Book your chair.
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-ink">
                    Answer four quick questions about your hair texture, colour
                    history, and timing. We will match your stylist, lock an
                    exact chair block, and send an instant SMS preview.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="border-t border-line pt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-ink">
                    Williamsburg &amp; Austin · Tue–Sun
                  </div>
                  <Link
                    href="/funnel"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-[4px] bg-espresso px-6 py-4 text-sm font-semibold text-parchment transition-colors hover:bg-espresso-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
                  >
                    Start chair matcher
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Mobile / Reduced-Motion Clean Grid */}
      <div
        className={`mx-auto max-w-7xl px-5 py-20 sm:px-8 ${
          prefersReduced ? "block py-28 lg:px-10" : "lg:hidden"
        }`}
      >
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-bronze-light">
            <span className="h-[1px] w-7 bg-bronze-light/80" aria-hidden="true" />
            05 · The Marlowe Visit
          </p>
          <h2 className="mt-4 text-balance text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-parchment">
            From first hello to the{" "}
            <span className="font-serif text-[1.08em] font-normal italic text-bronze-light">
              final mirror.
            </span>
          </h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {VISIT_STEPS.map((step) => (
            <article
              key={step.id}
              className="flex flex-col overflow-hidden rounded-[4px] border border-parchment/14 bg-espresso-card"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-espresso-elevated">
                <img
                  src={step.image}
                  alt={step.imageAlt}
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-3 top-3 rounded-[3px] bg-espresso/85 px-2 py-0.5 font-mono text-[10px] text-bronze-light">
                  {step.number}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-xl font-semibold text-parchment">
                      {step.title}
                    </h3>
                    <span className="font-mono text-[11px] text-muted-inverse">
                      {step.duration}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-inverse">
                    {step.description}
                  </p>
                </div>
                <p className="mt-4 border-t border-parchment/10 pt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-bronze-light">
                  {step.comfortNote}
                </p>
              </div>
            </article>
          ))}

          <article className="flex flex-col justify-between rounded-[4px] bg-parchment p-6 text-espresso">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-bronze">
                05 · Next Step
              </p>
              <h3 className="mt-3 font-serif text-3xl italic text-espresso">
                Book your chair.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-ink">
                Four quick questions to match your stylist, timing, and formula
                prep in under a minute.
              </p>
            </div>
            <Link
              href="/funnel"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-[4px] bg-espresso px-5 py-3.5 text-sm font-semibold text-parchment transition-colors hover:bg-espresso-elevated"
            >
              Start chair matcher
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}
