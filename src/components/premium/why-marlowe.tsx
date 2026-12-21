"use client";

import { STUDIO_PILLARS } from "@/lib/marlowe-data";
import { useSafeReducedMotion } from "./premium-shell";

const STICKY_TOPS = [
  "lg:top-24",
  "lg:top-28",
  "lg:top-32",
  "lg:top-36",
] as const;

export function WhyMarlowe() {
  const prefersReduced = useSafeReducedMotion();

  return (
    <section
      id="about"
      className="relative bg-espresso py-20 text-parchment sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="mb-12 flex flex-col items-start justify-between gap-6 border-b border-parchment/14 pb-10 lg:mb-16 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center overflow-hidden rounded-[2px] text-[11px] font-medium tracking-[0.04em]">
              <span className="bg-parchment px-2 py-1 font-mono text-[10px] text-espresso">
                04
              </span>
              <span className="bg-parchment/16 px-2.5 py-1 text-parchment">
                Why Marlowe
              </span>
            </div>
            <h2 className="mt-5 text-balance text-[clamp(2rem,4.4vw,3.5rem)] font-medium leading-[1.04] tracking-[-0.03em] text-parchment">
              Four reasons{" "}
              <span className="font-serif text-[1.08em] font-normal italic text-bronze-light">
                people stay.
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-muted-inverse sm:text-[15px]">
            Built around unhurried mirror consultations, every hair texture, and
            low-tox salon formulas explained plainly.
          </p>
        </div>

        {/* Tall Sticky-Stacking Full-Width Parchment Editorial Cards */}
        <div className="relative space-y-6 lg:space-y-8">
          {STUDIO_PILLARS.map((pillar, index) => (
            <article
              key={pillar.id}
              className={`grid overflow-hidden rounded-[2px] border border-espresso/12 bg-parchment text-espresso shadow-[0_-10px_40px_rgba(0,0,0,0.34)] lg:h-[500px] lg:grid-cols-12 ${
                prefersReduced
                  ? ""
                  : `lg:sticky ${STICKY_TOPS[index] ?? "lg:top-24"}`
              }`}
              style={prefersReduced ? undefined : { zIndex: index + 10 }}
            >
              {/* Left Editorial Content Column */}
              <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-6 lg:p-12">
                <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-muted-ink tabular-nums">
                  {pillar.countLabel}
                </p>

                <div className="mt-10 lg:mt-auto">
                  <h3 className="text-balance text-[clamp(1.75rem,3vw,2.65rem)] font-medium leading-[1.08] tracking-[-0.03em] text-espresso">
                    {pillar.title}
                  </h3>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-ink sm:text-[15px]">
                    {pillar.description}
                  </p>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {pillar.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-[2px] bg-stone px-2.5 py-1.5 text-[11px] font-medium text-espresso/85"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Tall Studio Photograph */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone p-3 sm:p-4 lg:col-span-6 lg:h-full lg:aspect-auto lg:p-5">
                <div className="h-full w-full overflow-hidden rounded-[2px]">
                  <img
                    src={pillar.image}
                    alt={pillar.imageAlt}
                    className={`h-full w-full object-cover ${
                      pillar.id === "products-we-trust"
                        ? "object-center"
                        : "object-top"
                    }`}
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
