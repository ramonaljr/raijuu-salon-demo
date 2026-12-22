"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollcraftMagnet } from "./scrollcraft-primitives";

export function ClosingCta() {
  return (
    <section
      id="next-cut"
      className="border-t border-parchment/12 bg-espresso py-20 text-parchment sm:py-24 lg:py-28"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 sm:px-8 lg:flex-row lg:items-end lg:px-10">
        <div className="max-w-2xl">
          <p className="font-mono text-[12px] uppercase tracking-[0.2em] text-bronze-light">
            Marlowe Studio · Williamsburg &amp; Austin
          </p>
          <h2 className="mt-4 text-balance text-[clamp(2.4rem,5.4vw,4.6rem)] font-medium leading-[1.02] tracking-[-0.035em] text-parchment">
            Ready for your{" "}
            <span className="font-serif text-[1.06em] font-normal italic text-bronze-light">
              next cut?
            </span>
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3.5">
          <ScrollcraftMagnet>
            <Link
              href="/funnel"
              className="inline-flex items-center justify-center gap-2 rounded-[3px] bg-pure px-6 py-3.5 text-sm font-semibold text-espresso transition-colors hover:bg-bronze-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze-light"
            >
              Book a chair
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </ScrollcraftMagnet>

          <a
            href="#services"
            className="inline-flex items-center justify-center gap-2 rounded-[3px] border border-parchment/28 px-5 py-3.5 text-sm font-medium text-parchment transition-colors hover:border-bronze-light hover:text-bronze-light"
          >
            Explore services
          </a>
        </div>
      </div>
    </section>
  );
}
