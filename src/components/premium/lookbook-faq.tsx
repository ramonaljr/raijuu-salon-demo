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
  AtSign,
  ChevronDown,
  MapPin,
  Star,
} from "lucide-react";
import {
  BRAND,
  CLIENT_REVIEWS,
  FAQS,
  LOOKBOOK_PORTRAITS,
  STYLISTS,
} from "@/lib/marlowe-data";
import {
  ScrollcraftMagnet,
  ScrollcraftSpotlightCard,
} from "./scrollcraft-primitives";
import { useSafeReducedMotion } from "./premium-shell";

function LookbookBand() {
  const prefersReduced = useSafeReducedMotion();
  const bandRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: bandRef,
    offset: ["start end", "end start"],
  });

  const oddY = useTransform(scrollYProgress, [0, 1], [24, -18]);
  const evenY = useTransform(scrollYProgress, [0, 1], [-12, 22]);

  return (
    <section
      id="lookbook"
      ref={bandRef}
      className="marlowe-dots-light relative overflow-hidden border-y border-travertine-deep bg-travertine py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-espresso/12 pb-10 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-bronze-hover">
              <span className="h-[1px] w-7 bg-bronze-hover" aria-hidden="true" />
              06 · Studio Lookbook
            </p>
            <h2 className="mt-4 text-balance text-[clamp(2rem,4.4vw,3.5rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-espresso">
              Fresh from the{" "}
              <span className="font-serif text-[1.08em] font-normal italic text-bronze-hover">
                chair.
              </span>
            </h2>
          </div>

          <p className="max-w-xs text-sm leading-relaxed text-espresso/75">
            Five recent finishes from Williamsburg &amp; Austin — dry-sculpted
            bobs, lived-in copper, coiled volume, and razor fades.
          </p>
        </div>

        {/* 5 Fanned / Angled Portraits */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:items-center lg:gap-4">
          {LOOKBOOK_PORTRAITS.map((portrait, idx) => {
            const parallaxY = idx % 2 === 0 ? oddY : evenY;
            return (
              <motion.figure
                key={portrait.id}
                style={
                  prefersReduced
                    ? undefined
                    : {
                        y: parallaxY,
                        rotate: portrait.tiltDeg,
                      }
                }
                whileHover={
                  prefersReduced
                    ? undefined
                    : {
                        rotate: 0,
                        y: -12,
                        scale: 1.03,
                        zIndex: 30,
                      }
                }
                transition={{ type: "spring", stiffness: 280, damping: 24 }}
                className="group relative z-10 overflow-hidden rounded-[4px] border border-espresso/12 bg-parchment p-2.5 shadow-[0_18px_36px_rgba(30,26,22,0.12)] lg:origin-bottom"
              >
                <div className="aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-stone">
                  <img
                    src={portrait.image}
                    alt={`${portrait.cutLabel} by ${portrait.stylist}`}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <figcaption className="mt-3 flex flex-col gap-0.5 px-1 pb-1">
                  <span className="truncate text-sm font-semibold text-espresso">
                    {portrait.cutLabel}
                  </span>
                  <span className="truncate text-xs text-muted-ink">
                    {portrait.stylist}
                  </span>
                  <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-bronze-hover">
                    {portrait.textureNote}
                  </span>
                </figcaption>
              </motion.figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function LookbookFaq() {
  const prefersReduced = useSafeReducedMotion();
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);

  return (
    <>
      {/* Act 5: Travertine Sand Fanned Portrait Lookbook */}
      <LookbookBand />

      {/* Act 5B: Stylists Spotlight Bento + Verified Client Reviews */}
      <section
        id="stylists"
        className="bg-parchment py-20 sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-6 border-b border-line pb-10 lg:flex-row lg:items-end">
            <div>
              <p className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-bronze">
                <span className="h-[1px] w-7 bg-bronze" aria-hidden="true" />
                07 · Meet The Team
              </p>
              <h2 className="mt-4 text-balance text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-espresso">
                The hands behind{" "}
                <span className="font-serif text-[1.08em] font-normal italic text-bronze">
                  every chair.
                </span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-muted-ink sm:text-[15px]">
              Independent educators in precision cutting, lived-in colour, 2C–4C
              texture sculpting, and contemporary grooming.
            </p>
          </div>

          {/* 4 Stylist Spotlight Cards with subtle 3D tilt */}
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STYLISTS.map((stylist) => (
              <ScrollcraftSpotlightCard
                key={stylist.id}
                tilt
                maxTilt={3}
                className="flex h-full flex-col rounded-[4px] border border-line bg-pure transition-shadow hover:shadow-[0_20px_48px_rgba(30,26,22,0.1)]"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-stone">
                  <img
                    src={stylist.portrait}
                    alt={`${stylist.name}, ${stylist.role}`}
                    className="h-full w-full object-cover object-top"
                  />
                  <span className="absolute bottom-3 left-3 rounded-[3px] bg-espresso/88 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-bronze-light backdrop-blur-sm">
                    {stylist.tierLabel}
                  </span>
                </div>

                <div className="relative z-10 flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="text-lg font-semibold tracking-[-0.015em] text-espresso">
                      {stylist.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-bronze">
                      {stylist.role}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-muted-ink">
                      {stylist.bio}
                    </p>
                  </div>

                  <div className="mt-5 space-y-3 border-t border-line pt-4">
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-muted-ink">
                      <span className="inline-flex items-center gap-1 truncate">
                        <MapPin className="h-3 w-3 shrink-0 text-bronze" aria-hidden="true" />
                        {stylist.availability}
                      </span>
                      <span className="inline-flex items-center gap-1 shrink-0">
                        <AtSign className="h-3 w-3" aria-hidden="true" />
                        {stylist.instagram.replace("@", "")}
                      </span>
                    </div>

                    <Link
                      href={`/funnel?stylist=${encodeURIComponent(stylist.id)}`}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-[4px] border border-espresso/20 bg-parchment px-4 py-2.5 text-xs font-semibold text-espresso transition-colors hover:border-espresso hover:bg-espresso hover:text-parchment"
                    >
                      Book with {stylist.shortName}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </ScrollcraftSpotlightCard>
            ))}
          </div>

          {/* Verified 5-Star Client Reviews */}
          <div className="mt-16 border-t border-line pt-14">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <div className="inline-flex items-center gap-2.5">
                <div className="flex items-center gap-0.5" aria-hidden="true">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      className="h-4 w-4 fill-bronze text-bronze"
                    />
                  ))}
                </div>
                <span className="font-mono text-xs font-medium text-espresso tabular-nums">
                  {BRAND.rating} avg · {BRAND.reviewCount} illustrative client reviews
                </span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-ink">
                Williamsburg &amp; Austin
              </span>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {CLIENT_REVIEWS.map((review) => (
                <article
                  key={review.id}
                  className="flex flex-col justify-between rounded-[4px] border border-line bg-stone/65 p-5"
                >
                  <div>
                    <div
                      className="flex items-center gap-0.5"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-3.5 w-3.5 fill-bronze text-bronze"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <p className="mt-3.5 text-sm leading-relaxed text-espresso/88">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-espresso font-mono text-[11px] font-medium text-bronze-light">
                      {review.initials}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-espresso">
                        {review.name}
                      </p>
                      <p className="truncate text-[11px] text-muted-ink">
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

      {/* Act 6: 12-Col Sticky FAQ + Closing Espresso Banner */}
      <section
        id="faq"
        className="border-t border-line bg-stone/60 py-20 sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left Sticky Heading */}
            <div className="lg:sticky lg:top-28 lg:col-span-5">
              <p className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-bronze">
                <span className="h-[1px] w-7 bg-bronze" aria-hidden="true" />
                08 · Before You Arrive
              </p>
              <h2 className="mt-4 text-balance text-[clamp(2rem,4.2vw,3.3rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-espresso">
                Questions,{" "}
                <span className="font-serif text-[1.08em] font-normal italic text-bronze">
                  answered.
                </span>
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-ink">
                Everything to know about booking deposits, colour prep, curl
                sculpting, quiet-chair visits, and this concept showcase.
              </p>
              <div className="mt-6 flex flex-wrap gap-3 text-xs">
                <a
                  href={BRAND.phoneHref}
                  className="font-mono text-espresso underline underline-offset-4 hover:text-bronze"
                >
                  {BRAND.phone}
                </a>
                <span className="text-line-strong">·</span>
                <span className="text-muted-ink">{BRAND.hours}</span>
              </div>
            </div>

            {/* Right Accordion */}
            <div className="divide-y divide-line overflow-hidden rounded-[4px] border border-line bg-pure lg:col-span-7">
              {FAQS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`panel-${item.id}`}
                      onClick={() =>
                        setOpenFaqId((prev) => (prev === item.id ? "" : item.id))
                      }
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-stone/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-bronze"
                    >
                      <span className="text-[15px] font-semibold text-espresso">
                        {item.question}
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-4.5 w-4.5 shrink-0 text-bronze transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`panel-${item.id}`}
                          role="region"
                          initial={
                            prefersReduced
                              ? false
                              : { height: 0, opacity: 0 }
                          }
                          animate={{ height: "auto", opacity: 1 }}
                          exit={
                            prefersReduced
                              ? undefined
                              : { height: 0, opacity: 0 }
                          }
                          transition={{
                            duration: prefersReduced ? 0 : 0.24,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <p className="px-6 pb-6 text-sm leading-relaxed text-muted-ink">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Closing Espresso Banner */}
          <div className="mt-20">
            <ScrollcraftSpotlightCard
              tilt={false}
              spotlightColor="rgba(184, 157, 132, 0.2)"
              className="marlowe-grid-dark rounded-[4px] border border-espresso bg-espresso px-6 py-14 text-parchment shadow-[0_28px_70px_rgba(30,26,22,0.22)] sm:px-12 sm:py-20"
            >
              <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
                <div className="max-w-xl">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-bronze-light">
                    Williamsburg &amp; Austin · {BRAND.availability}
                  </p>
                  <h3 className="mt-4 text-balance text-[clamp(2.1rem,4.6vw,3.6rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-parchment">
                    Ready for your{" "}
                    <span className="font-serif text-[1.08em] font-normal italic text-bronze-light">
                      next cut?
                    </span>
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-inverse sm:text-base">
                    Step through our interactive 4-step consultation matcher to
                    preview chair timing, stylist fit, and an automated GHL
                    salon CRM handoff.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3.5">
                  <ScrollcraftMagnet>
                    <Link
                      href="/funnel"
                      className="inline-flex items-center justify-center gap-2 rounded-[4px] bg-pure px-7 py-4 text-sm font-semibold text-espresso transition-colors hover:bg-bronze-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze-light"
                    >
                      Book a chair
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </ScrollcraftMagnet>

                  <Link
                    href="/funnel?view=crm"
                    className="inline-flex items-center justify-center rounded-[4px] border border-parchment/25 px-5 py-4 text-sm font-medium text-parchment transition-colors hover:border-bronze-light hover:text-bronze-light"
                  >
                    Preview Salon CRM
                  </Link>
                </div>
              </div>
            </ScrollcraftSpotlightCard>
          </div>
        </div>
      </section>
    </>
  );
}
