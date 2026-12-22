"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useInView } from "motion/react";
import { ArrowRight, Pause, Play } from "lucide-react";
import { VISIT_STEPS } from "@/lib/marlowe-data";
import { useSafeReducedMotion } from "./premium-shell";

const STEP_SECONDS = 7;

/**
 * The visit, step by step, with the photo following the step.
 * Structure after "Video Synced Steps" on 21st.dev
 * (https://21st.dev/@goosen-x/components/gooseui-video-synced-steps),
 * written here for photos.
 */
export function VisitTimeline() {
  const reduced = useSafeReducedMotion();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(stageRef, { amount: 0.35 });
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const step = VISIT_STEPS[index];
  const playing = !reduced && !paused && inView;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(
      () => setIndex((i) => (i + 1) % VISIT_STEPS.length),
      STEP_SECONDS * 1000
    );
    return () => window.clearTimeout(timer);
  }, [playing, index]);

  return (
    <section
      id="visit"
      aria-labelledby="visit-heading"
      className="relative bg-espresso py-20 text-parchment sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2
            id="visit-heading"
            className="max-w-2xl text-balance text-[clamp(2rem,4.4vw,3.45rem)] font-medium leading-[1.05] tracking-[-0.03em]"
          >
            From first hello to the final mirror.
          </h2>
          <p className="max-w-sm text-[15px] leading-relaxed text-muted-inverse">
            Four simple steps, no rush and no surprises. Here is how every visit
            to Marlowe Studio works.
          </p>
        </div>

        <div
          ref={stageRef}
          className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-12 lg:items-center lg:gap-14"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2px] bg-espresso-elevated max-lg:aspect-[4/3.6] lg:col-span-6">
            <AnimatePresence initial={false}>
              <motion.div
                key={step.id}
                initial={reduced ? { opacity: 1 } : { clipPath: "inset(100% 0% 0% 0%)" }}
                animate={reduced ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)" }}
                exit={{ opacity: reduced ? 0 : 0.99 }}
                transition={{ duration: reduced ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <motion.img
                  src={step.image}
                  alt={step.imageAlt}
                  initial={reduced ? false : { scale: 1.12 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: reduced ? 0 : STEP_SECONDS, ease: "easeOut" }}
                  className="h-full w-full object-cover object-[50%_25%]"
                />
              </motion.div>
            </AnimatePresence>

            {!reduced && (
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? "Play the steps" : "Pause the steps"}
                className="absolute bottom-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-parchment text-espresso transition-colors hover:bg-pure focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-parchment"
              >
                {paused ? (
                  <Play className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Pause className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            )}
          </div>

          <div className="lg:col-span-6">
            <ol>
              {VISIT_STEPS.map((item, i) => {
                const active = i === index;
                return (
                  <li key={item.id} className="relative border-t border-parchment/20">
                    {active && !reduced && (
                      <motion.span
                        key={`${index}-${playing}`}
                        aria-hidden="true"
                        initial={{ scaleX: playing ? 0 : 1 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: playing ? STEP_SECONDS : 0, ease: "linear" }}
                        className="absolute inset-x-0 -top-px h-0.5 origin-left bg-bronze-light"
                      />
                    )}
                    <button
                      type="button"
                      aria-expanded={active}
                      aria-controls={`visit-${item.id}`}
                      onClick={() => {
                        setIndex(i);
                        setPaused(true);
                      }}
                      className={`flex w-full items-baseline justify-between gap-5 py-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze-light ${
                        active ? "text-parchment" : "text-muted-inverse hover:text-parchment"
                      }`}
                    >
                      <span className="text-[1.35rem] font-medium tracking-[-0.025em] sm:text-[1.7rem]">
                        {item.title}
                      </span>
                      <span className="shrink-0 text-sm tabular-nums">
                        {item.duration}
                      </span>
                    </button>
                    <motion.div
                      id={`visit-${item.id}`}
                      inert={!active}
                      initial={false}
                      animate={{ height: active ? "auto" : 0, opacity: active ? 1 : 0 }}
                      transition={{ duration: reduced ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-lg text-[15px] leading-relaxed text-muted-inverse">
                        {item.description}
                      </p>
                      <p className="mb-7 mt-3 text-sm text-bronze-light">
                        {item.comfortNote}
                      </p>
                    </motion.div>
                  </li>
                );
              })}
            </ol>
            <Link
              href="/funnel"
              className="mt-6 inline-flex items-center gap-2 rounded-[3px] bg-pure px-5 py-3 text-[13px] font-semibold text-espresso transition-colors hover:bg-bronze-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pure"
            >
              Book a chair
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
