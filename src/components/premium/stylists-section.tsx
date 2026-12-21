"use client";

import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { BRAND, CLIENT_REVIEWS, STYLISTS } from "@/lib/marlowe-data";

export function StylistsSection() {
  return (
    <section
      id="stylists"
      className="border-t border-travertine-deep bg-travertine py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Scissor Split: Sticky Left Heading + Staggered 2x2 Tall Stylist Cards */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Sticky Left Editorial Heading */}
          <div className="lg:sticky lg:top-28 lg:col-span-4">
            <div className="inline-flex items-center overflow-hidden rounded-[2px] text-[12px] font-medium tracking-[0.04em]">
              <span className="bg-espresso px-2 py-1 font-mono text-[12px] text-parchment">
                06
              </span>
              <span className="bg-parchment/85 px-2.5 py-1 text-espresso">
                Meet the stylists
              </span>
            </div>

            <h2 className="mt-5 text-balance text-[clamp(2rem,3.8vw,3.15rem)] font-medium leading-[1.06] tracking-[-0.03em] text-espresso">
              The hands behind{" "}
              <span className="font-serif text-[1.08em] font-normal italic text-bronze-hover">
                every chair.
              </span>
            </h2>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-espresso/75 sm:text-[15px]">
              Barbers and colourists who train together and share one floor.
              Book the person, not just the service.
            </p>

            <Link
              href="/funnel"
              className="mt-7 inline-flex items-center gap-2 rounded-[3px] bg-espresso px-5 py-3 text-[13px] font-semibold text-parchment transition-colors hover:bg-espresso-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
            >
              Book with a stylist
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Right Staggered 2x2 Tall Stylist Cards */}
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:col-span-8">
            {STYLISTS.map((stylist, index) => {
              const offsetClass = index % 2 === 1 ? "sm:mt-16" : "";
              return (
                <article key={stylist.id} className={`group ${offsetClass}`}>
                  <Link
                    href={`/funnel?stylist=${encodeURIComponent(stylist.id)}`}
                    className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
                  >
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-stone">
                      <img
                        src={stylist.portrait}
                        alt={`${stylist.name}, ${stylist.role}`}
                        className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                      <span className="absolute left-3 top-3 rounded-[2px] bg-pure/95 px-2.5 py-1 text-[12px] font-medium text-espresso shadow-xs backdrop-blur-sm">
                        {stylist.role}
                      </span>
                    </div>

                    <div className="mt-4 flex items-baseline justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-medium tracking-[-0.02em] text-espresso transition-colors group-hover:text-bronze-hover">
                          {stylist.name}
                        </h3>
                        <p className="mt-0.5 text-xs text-espresso/70">
                          {stylist.specialty}
                        </p>
                      </div>
                      <span className="shrink-0 font-mono text-[12px] uppercase tracking-[0.12em] text-espresso/60">
                        {stylist.availability.split(" · ")[0]}
                      </span>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        </div>

        {/* Subtle Client Quotes Strip */}
        <div className="mt-20 border-t border-espresso/14 pt-12">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2">
              <div className="flex items-center gap-0.5" aria-hidden="true">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star
                    key={n}
                    className="h-3.5 w-3.5 fill-bronze-hover text-bronze-hover"
                  />
                ))}
              </div>
              <span className="font-mono text-[12px] text-espresso/80 tabular-nums">
                {BRAND.rating} average · {BRAND.reviewCount} illustrative client
                reviews
              </span>
            </div>
            <span className="font-mono text-[12px] uppercase tracking-[0.16em] text-espresso/60">
              Williamsburg &amp; Austin
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {CLIENT_REVIEWS.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between rounded-[2px] border border-espresso/10 bg-parchment/85 p-5"
              >
                <p className="text-[13px] leading-relaxed text-espresso/88">
                  &ldquo;{review.quote}&rdquo;
                </p>
                <div className="mt-5 flex items-center gap-2.5 border-t border-espresso/10 pt-3.5">
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-espresso font-mono text-[12px] font-medium text-parchment">
                    {review.initials}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-espresso">
                      {review.name}
                    </p>
                    <p className="truncate text-[12px] text-muted-ink">
                      {review.service} · {review.location}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
