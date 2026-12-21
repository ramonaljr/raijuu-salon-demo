"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LOOKBOOK_PORTRAITS } from "@/lib/marlowe-data";
import { LookbookRing } from "./lookbook-ring";
import { useSafeReducedMotion } from "./premium-shell";

export function LookbookSection() {
  const prefersReduced = useSafeReducedMotion();

  return (
    <section
      id="lookbook"
      className="relative overflow-hidden border-y border-travertine-deep bg-travertine py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header Split */}
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center overflow-hidden rounded-[2px] text-[12px] font-medium tracking-[0.04em]">
              <span className="bg-espresso px-2 py-1 font-mono text-[12px] text-parchment">
                08
              </span>
              <span className="bg-parchment/85 px-2.5 py-1 text-espresso">
                Lookbook
              </span>
            </div>
            <h2 className="mt-5 text-balance text-[clamp(2rem,4.4vw,3.5rem)] font-medium leading-[1.04] tracking-[-0.03em] text-espresso">
              Fresh from{" "}
              <span className="font-serif text-[1.08em] font-normal italic text-bronze-hover">
                the chair.
              </span>
            </h2>
          </div>

          <div className="max-w-xs">
            <p className="text-sm leading-relaxed text-espresso/75">
              Recent cuts, colour and grooming from our floor. Drag to look
              around the room.
            </p>
            <Link
              href="/funnel"
              className="mt-4 inline-flex items-center gap-2 rounded-[3px] border border-espresso/28 px-4 py-2 text-[13px] font-medium text-espresso transition-colors hover:border-espresso hover:bg-espresso hover:text-parchment focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
            >
              Book your look
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {prefersReduced ? (
        <ul className="mx-auto mt-14 grid max-w-7xl grid-cols-2 gap-5 px-5 sm:px-8 lg:grid-cols-5 lg:px-10">
          {LOOKBOOK_PORTRAITS.map((portrait) => (
            <li key={portrait.id} className="bg-parchment p-1.5">
              <img
                src={portrait.image}
                alt={`${portrait.cutLabel} by ${portrait.stylist}`}
                className={`aspect-[4/5] w-full object-cover ${portrait.objectPosition ?? "object-top"}`}
              />
              <p className="px-2 pb-1.5 pt-3 text-[13px] font-medium text-espresso">
                {portrait.cutLabel}
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <LookbookRing portraits={LOOKBOOK_PORTRAITS} />
      )}
    </section>
  );
}
