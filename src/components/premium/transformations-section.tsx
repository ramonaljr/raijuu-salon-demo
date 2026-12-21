"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, MoveHorizontal } from "lucide-react";
import { TRANSFORMATIONS } from "@/lib/marlowe-data";
import { useSafeReducedMotion } from "./premium-shell";

export function TransformationsSection() {
  const prefersReduced = useSafeReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [splitPercent, setSplitPercent] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const activeCase = TRANSFORMATIONS[activeIndex] ?? TRANSFORMATIONS[0];
  const hasGenuinePair = Boolean(activeCase.beforeImage);

  function updateFromClientX(clientX: number) {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setSplitPercent(Math.max(4, Math.min(96, raw)));
  }

  return (
    <section
      id="results"
      className="border-t border-line bg-parchment py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center overflow-hidden rounded-[2px] text-[11px] font-medium tracking-[0.04em]">
              <span className="bg-espresso px-2 py-1 font-mono text-[10px] text-parchment">
                05
              </span>
              <span className="bg-stone px-2.5 py-1 text-espresso">
                Transformations
              </span>
            </div>
            <h2 className="mt-5 text-balance text-[clamp(2rem,4.4vw,3.4rem)] font-medium leading-[1.06] tracking-[-0.03em] text-espresso">
              Real results,{" "}
              <span className="font-serif text-[1.08em] font-normal italic text-bronze">
                side by side.
              </span>
            </h2>
          </div>

          <p className="max-w-xs text-sm leading-relaxed text-muted-ink lg:col-span-4 lg:justify-self-end">
            {hasGenuinePair
              ? "Drag the handle to compare. Every result comes from our own chairs, photographed in the studio on the day."
              : "Finished studio portrait photographed directly after service in natural studio light."}
          </p>
        </div>

        {/* Scissor Numbered Underline Tab Strip */}
        <div
          role="tablist"
          aria-label="Studio transformations"
          className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-b border-line"
        >
          {TRANSFORMATIONS.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveIndex(idx);
                  setSplitPercent(50);
                }}
                className={`relative pb-3.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze sm:text-[15px] ${
                  active
                    ? "text-espresso"
                    : "text-muted-ink hover:text-espresso"
                }`}
              >
                <span>{item.tabLabel}</span>
                <sup className="ml-1 font-mono text-[10px] text-muted-ink tabular-nums">
                  {item.number}
                </sup>
                {active && (
                  <motion.span
                    layoutId="transformation-tab-underline"
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 380, damping: 32 }
                    }
                    className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-espresso"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Transformation Stage + Spec Details */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left 7 Cols: Genuine 2-Image Slider (01 & 02) OR Clean Studio Finish Card (03) */}
          <div className="lg:col-span-7">
            {hasGenuinePair && activeCase.beforeImage ? (
              <div>
                <div
                  ref={stageRef}
                  data-testid="transformation-slider-stage"
                  onPointerDown={(e) => {
                    setIsDragging(true);
                    e.currentTarget.setPointerCapture(e.pointerId);
                    updateFromClientX(e.clientX);
                  }}
                  onPointerMove={(e) => {
                    if (!isDragging) return;
                    updateFromClientX(e.clientX);
                  }}
                  onPointerUp={() => setIsDragging(false)}
                  onPointerCancel={() => setIsDragging(false)}
                  className="relative aspect-[4/3] w-full cursor-ew-resize select-none overflow-hidden rounded-[2px] border border-line bg-espresso touch-none"
                >
                  {/* AFTER Photo (full base, ZERO CSS filter) */}
                  <img
                    data-testid="ba-after-img"
                    src={activeCase.afterImage}
                    alt={activeCase.afterAlt}
                    draggable={false}
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
                  />

                  {/* BEFORE Photo (clipped directly over AFTER, ZERO CSS filter) */}
                  <div
                    style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
                    className="pointer-events-none absolute inset-0"
                  >
                    <img
                      data-testid="ba-before-img"
                      src={activeCase.beforeImage}
                      alt={activeCase.beforeAlt ?? ""}
                      draggable={false}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>

                  {/* Crisp White Vertical Divider & Handle */}
                  <div
                    aria-hidden="true"
                    style={{ left: `${splitPercent}%` }}
                    className="pointer-events-none absolute inset-y-0 z-10 w-[2px] -translate-x-1/2 bg-pure shadow-[0_0_14px_rgba(31,28,25,0.45)]"
                  >
                    <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-espresso/15 bg-pure text-espresso shadow-lg">
                      <MoveHorizontal className="h-4 w-4" />
                    </div>
                  </div>

                  {/* Minimal Corner Labels */}
                  <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-[2px] bg-espresso/85 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-parchment backdrop-blur-sm">
                    {activeCase.beforeLabel ?? "Before"}
                  </span>
                  <span className="pointer-events-none absolute right-3 top-3 z-10 rounded-[2px] bg-espresso/85 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-parchment backdrop-blur-sm">
                    {activeCase.afterLabel}
                  </span>
                </div>

                {/* Accessible Keyboard Range Slider */}
                <div className="mt-4 flex items-center gap-4">
                  <label
                    htmlFor="marlowe-transformation-range"
                    className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-ink"
                  >
                    Compare
                  </label>
                  <input
                    id="marlowe-transformation-range"
                    type="range"
                    min={4}
                    max={96}
                    value={Math.round(splitPercent)}
                    onChange={(e) => setSplitPercent(Number(e.target.value))}
                    aria-label={`Before and after comparison for ${activeCase.title}`}
                    className="marlowe-slider w-full"
                  />
                  <span className="w-10 shrink-0 text-right font-mono text-[11px] text-espresso tabular-nums">
                    {Math.round(splitPercent)}%
                  </span>
                </div>
              </div>
            ) : (
              /* Finished Editorial Showcase Card for Skin Fade & Beard (no fake before filter) */
              <figure
                data-testid="transformation-showcase-card"
                className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] border border-line bg-stone"
              >
                <img
                  src={activeCase.afterImage}
                  alt={activeCase.afterAlt}
                  className="h-full w-full object-cover object-top"
                />
                <span className="pointer-events-none absolute right-3 top-3 rounded-[2px] bg-espresso/85 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-parchment backdrop-blur-sm">
                  {activeCase.afterLabel}
                </span>
              </figure>
            )}
          </div>

          {/* Right 5 Cols: Active Transformation Specs */}
          <div className="lg:col-span-5 lg:pt-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCase.id}
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: prefersReduced ? 0 : 0.22 }}
              >
                <h3 className="text-balance text-[clamp(1.75rem,2.8vw,2.45rem)] font-medium leading-[1.08] tracking-[-0.03em] text-espresso">
                  {activeCase.title}
                </h3>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-ink sm:text-[15px]">
                  {activeCase.summary}
                </p>

                <dl className="mt-8 divide-y divide-line border-y border-line text-sm">
                  <div className="py-4">
                    <dt className="text-[11px] text-muted-ink">Service</dt>
                    <dd className="mt-1 font-medium text-espresso">
                      {activeCase.service}
                    </dd>
                  </div>
                  <div className="grid grid-cols-2 gap-4 py-4">
                    <div>
                      <dt className="text-[11px] text-muted-ink">
                        Time in chair
                      </dt>
                      <dd className="mt-1 font-medium text-espresso tabular-nums">
                        {activeCase.duration}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] text-muted-ink">
                        Starting rate
                      </dt>
                      <dd className="mt-1 font-mono font-medium text-espresso tabular-nums">
                        ${activeCase.priceUsd}
                      </dd>
                    </div>
                  </div>
                  <div className="py-4">
                    <dt className="text-[11px] text-muted-ink">Stylist</dt>
                    <dd className="mt-1 font-medium text-espresso">
                      {activeCase.stylist}
                    </dd>
                  </div>
                  <div className="py-4">
                    <dt className="text-[11px] text-muted-ink">Formula note</dt>
                    <dd className="mt-1 text-xs leading-relaxed text-muted-ink">
                      {activeCase.formulaNote}
                    </dd>
                  </div>
                </dl>

                <Link
                  href={`/funnel?service=${encodeURIComponent(activeCase.funnelService)}`}
                  className="mt-7 inline-flex items-center gap-2 rounded-[3px] border border-espresso/28 bg-transparent px-5 py-3 text-[13px] font-medium text-espresso transition-colors hover:border-espresso hover:bg-espresso hover:text-parchment focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
                >
                  Book this look
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
