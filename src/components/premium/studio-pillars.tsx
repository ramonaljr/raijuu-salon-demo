"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "motion/react";
import {
  ArrowRight,
  Clock,
  MoveHorizontal,
  Sparkles,
} from "lucide-react";
import {
  STUDIO_PILLARS,
  TRANSFORMATIONS,
  type StudioPillar,
} from "@/lib/marlowe-data";
import { useSafeReducedMotion } from "./premium-shell";

function PillarCard({
  pillar,
  prefersReduced,
}: {
  pillar: StudioPillar;
  prefersReduced: boolean;
}) {
  const cardRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start 92%", "center 52%"],
  });

  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    ["inset(14% 0% 0% 0% round 4px)", "inset(0% 0% 0% 0% round 4px)"]
  );
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1]);
  const copyY = useTransform(scrollYProgress, [0, 1], [24, 0]);

  return (
    <article
      ref={cardRef}
      className="grid gap-6 border-t border-line py-10 sm:grid-cols-12 sm:items-center sm:gap-8 sm:py-12"
    >
      {/* Scroll-linked clipPath photograph */}
      <motion.div
        style={prefersReduced ? undefined : { clipPath }}
        className="relative aspect-[4/5] w-full overflow-hidden rounded-[4px] bg-stone sm:col-span-5"
      >
        <motion.img
          src={pillar.image}
          alt={pillar.imageAlt}
          style={prefersReduced ? undefined : { scale: imgScale }}
          className="h-full w-full object-cover object-top will-change-transform"
        />
        <span className="absolute left-3 top-3 rounded-[3px] bg-espresso/85 px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.16em] text-bronze-light backdrop-blur-sm">
          {pillar.number}
        </span>
      </motion.div>

      {/* Editorial Copy */}
      <motion.div
        style={prefersReduced ? undefined : { y: copyY }}
        className="sm:col-span-7"
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-bronze">
          {pillar.kicker}
        </p>
        <h3 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-espresso sm:text-[1.85rem]">
          {pillar.title}
        </h3>
        <p className="mt-4 text-sm leading-relaxed text-muted-ink sm:text-[15px]">
          {pillar.description}
        </p>
        <p className="mt-5 inline-flex items-center gap-2 border-t border-line pt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-espresso/80">
          <span className="h-1.5 w-1.5 rounded-full bg-bronze" aria-hidden="true" />
          {pillar.detail}
        </p>
      </motion.div>
    </article>
  );
}

export function StudioPillars() {
  const prefersReduced = useSafeReducedMotion();
  const [activeCaseIndex, setActiveCaseIndex] = useState(0);
  const [splitPercent, setSplitPercent] = useState(52);
  const [isDragging, setIsDragging] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const activeCase = TRANSFORMATIONS[activeCaseIndex] ?? TRANSFORMATIONS[0];

  function updateFromClientX(clientX: number) {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setSplitPercent(Math.max(4, Math.min(96, raw)));
  }

  return (
    <div className="bg-parchment">
      {/* Act 3A: Sticky-Left / Scrolling-Right Editorial Pillars */}
      <section
        id="about"
        className="border-t border-line bg-stone/65 py-20 sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
            {/* Sticky Editorial Heading */}
            <div className="lg:sticky lg:top-28 lg:col-span-5">
              <p className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-bronze">
                <span className="h-[1px] w-7 bg-bronze" aria-hidden="true" />
                03 · Our Craft &amp; Standards
              </p>
              <h2 className="mt-4 text-balance text-[clamp(2rem,4.2vw,3.3rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-espresso">
                Every hair type,{" "}
                <span className="font-serif text-[1.08em] font-normal italic text-bronze">
                  every person.
                </span>
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-ink sm:text-[15px]">
                Thoughtful geometry, calm botanical washing, and zero-ammonia
                Italian colour formulas — structured so your cut grows out
                cleanly weeks after you leave the chair.
              </p>

              <div className="mt-8 grid max-w-sm grid-cols-2 gap-4 border-t border-line pt-6">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-ink">
                    Products we trust
                  </p>
                  <p className="mt-1 text-sm font-semibold text-espresso">
                    Zero ammonia · Plant bonds
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-ink">
                    Pricing model
                  </p>
                  <p className="mt-1 text-sm font-semibold text-espresso">
                    Gender-neutral &amp; upfront
                  </p>
                </div>
              </div>
            </div>

            {/* Scrolling Pillars with Continuous clipPath Reveals */}
            <div className="lg:col-span-7">
              {STUDIO_PILLARS.map((pillar) => (
                <PillarCard
                  key={pillar.id}
                  pillar={pillar}
                  prefersReduced={prefersReduced}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Act 3B: Interactive Before / After Transformation Slider */}
      <section
        id="results"
        className="border-t border-line bg-parchment py-20 sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-6 border-b border-line pb-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-bronze">
                <span className="h-[1px] w-7 bg-bronze" aria-hidden="true" />
                04 · Client Results
              </p>
              <h2 className="mt-4 text-balance text-[clamp(2rem,4.2vw,3.3rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-espresso">
                Real results,{" "}
                <span className="font-serif text-[1.08em] font-normal italic text-bronze">
                  side by side.
                </span>
              </h2>
            </div>

            {/* Case Selector Tabs */}
            <div
              role="tablist"
              aria-label="Transformation cases"
              className="flex flex-wrap gap-2 lg:col-span-5 lg:justify-end"
            >
              {TRANSFORMATIONS.map((item, idx) => {
                const active = idx === activeCaseIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setActiveCaseIndex(idx);
                      setSplitPercent(52);
                    }}
                    className={`rounded-[4px] px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze ${
                      active
                        ? "bg-espresso text-parchment"
                        : "border border-line bg-pure text-muted-ink hover:border-espresso/40 hover:text-espresso"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-center">
            {/* Draggable Before/After Frame */}
            <div className="lg:col-span-7">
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
                className="relative aspect-[4/3] w-full cursor-ew-resize select-none overflow-hidden rounded-[4px] border border-line bg-espresso touch-none sm:aspect-[16/11]"
              >
                {/* AFTER Layer (full base) */}
                <img
                  src={activeCase.image}
                  alt={activeCase.imageAlt}
                  draggable={false}
                  style={{ filter: activeCase.afterFilter }}
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
                />

                {/* BEFORE Layer (clipped from right) */}
                <div
                  aria-hidden="true"
                  style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
                  className="pointer-events-none absolute inset-0"
                >
                  <img
                    src={activeCase.image}
                    alt=""
                    draggable={false}
                    style={{ filter: activeCase.beforeFilter }}
                    className="h-full w-full object-cover object-center"
                  />
                </div>

                {/* Divider Hairline + Handle */}
                <div
                  aria-hidden="true"
                  style={{ left: `${splitPercent}%` }}
                  className="pointer-events-none absolute inset-y-0 z-10 w-[2px] -translate-x-1/2 bg-pure shadow-[0_0_12px_rgba(30,26,22,0.5)]"
                >
                  <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-bronze-light bg-espresso text-parchment shadow-xl">
                    <MoveHorizontal className="h-4.5 w-4.5" />
                  </div>
                </div>

                {/* Corner Labels */}
                <span className="pointer-events-none absolute left-3.5 top-3.5 z-10 rounded-[3px] bg-espresso/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-parchment backdrop-blur-sm">
                  {activeCase.beforeLabel}
                </span>
                <span className="pointer-events-none absolute right-3.5 top-3.5 z-10 rounded-[3px] bg-pure/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-espresso backdrop-blur-sm">
                  {activeCase.afterLabel}
                </span>
              </div>

              {/* Accessible Range Control */}
              <div className="mt-4 flex items-center gap-4">
                <label
                  htmlFor="marlowe-transformation-range"
                  className="shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-ink"
                >
                  Drag to compare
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

            {/* Active Case Details */}
            <div className="lg:col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCase.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: prefersReduced ? 0 : 0.24 }}
                  className="rounded-[4px] border border-line bg-pure p-6 sm:p-8"
                >
                  <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-bronze">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    Illustrative Result Preview
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-espresso sm:text-[1.8rem]">
                    {activeCase.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-ink">
                    {activeCase.formulaNote}
                  </p>

                  <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-line py-5 text-sm">
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-ink">
                        Lead Stylist
                      </dt>
                      <dd className="mt-1 font-semibold text-espresso">
                        {activeCase.stylist}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-ink">
                        Chair Time
                      </dt>
                      <dd className="mt-1 inline-flex items-center gap-1.5 font-medium text-espresso tabular-nums">
                        <Clock className="h-3.5 w-3.5 text-bronze" aria-hidden="true" />
                        {activeCase.duration}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-ink">
                        Starting Rate
                      </dt>
                      <dd className="mt-1 font-mono font-semibold text-espresso tabular-nums">
                        ${activeCase.priceUsd}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-ink">
                        Finish
                      </dt>
                      <dd className="mt-1 font-medium text-espresso">
                        Blowout + Formula Log
                      </dd>
                    </div>
                  </dl>

                  <Link
                    href={`/funnel?service=${encodeURIComponent(
                      activeCase.id === "crop-skin-fade"
                        ? "grooming"
                        : activeCase.id === "curly-shag-gloss"
                          ? "cuts"
                          : "colour"
                    )}`}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-[4px] bg-espresso px-5 py-3.5 text-sm font-semibold text-parchment transition-colors hover:bg-espresso-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
                  >
                    Book this look
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
