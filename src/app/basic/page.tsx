import Link from "next/link";
import { ArrowRight, Clock, MapPin, Phone, Star } from "lucide-react";
import { MarloweLogo } from "@/components/marlowe-logo";
import { SiteFooter } from "@/components/site-footer";
import { BasicContactForm } from "@/components/basic/basic-contact-form";
import {
  BRAND,
  CLIENT_REVIEWS,
  MEDIA,
  SALON_CATEGORIES,
  SALON_SERVICES,
  VISIT_STEPS,
  formatMinutes,
} from "@/lib/marlowe-data";

export default function BasicSalonPage() {
  const topReviews = CLIENT_REVIEWS.slice(0, 3);

  return (
    <div className="min-h-screen bg-parchment text-ink">
      {/* Simple Static Espresso Header */}
      <header className="sticky top-0 z-40 border-b border-parchment/10 bg-espresso text-parchment">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Link href="/basic" className="shrink-0">
            <MarloweLogo tone="light" />
          </Link>

          <nav
            aria-label="Basic navigation"
            className="hidden items-center gap-7 text-xs font-medium uppercase tracking-[0.14em] text-parchment/75 md:flex"
          >
            <a href="#services" className="transition-colors hover:text-parchment">
              Services
            </a>
            <a href="#visit" className="transition-colors hover:text-parchment">
              The Visit
            </a>
            <a href="#reviews" className="transition-colors hover:text-parchment">
              Reviews
            </a>
            <a href="#book" className="transition-colors hover:text-parchment">
              Book
            </a>
          </nav>

          <a
            href="#book"
            className="inline-flex shrink-0 items-center gap-2 rounded-[4px] bg-parchment px-4 py-2 text-xs font-semibold text-espresso transition-colors hover:bg-travertine sm:px-5 sm:py-2.5"
          >
            Book a chair
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </header>

      <main>
        {/* Restrained Static Hero */}
        <section className="mx-auto max-w-7xl px-5 pb-16 pt-10 sm:px-8 sm:pt-14">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-[4px] border border-line bg-stone px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-espresso">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-bronze"
                  aria-hidden="true"
                />
                {BRAND.availability} · Basic Brochure Tier
              </span>

              <h1 className="mt-6 text-4xl font-semibold leading-[1.04] tracking-[-0.03em] text-espresso sm:text-5xl lg:text-[3.75rem]">
                The art of{" "}
                <span className="font-serif text-[1.1em] font-normal italic text-bronze">
                  great hair.
                </span>
              </h1>

              <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-ink sm:text-lg">
                {BRAND.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#book"
                  className="inline-flex items-center gap-2 rounded-[4px] bg-espresso px-6 py-3.5 text-sm font-semibold text-parchment transition-colors hover:bg-espresso-elevated"
                >
                  Request a chair
                  <ArrowRight
                    className="h-4 w-4 text-bronze-light"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-center gap-2 rounded-[4px] border border-line-strong bg-pure px-5 py-3.5 text-sm font-medium text-espresso transition-colors hover:bg-stone"
                >
                  <Phone className="h-4 w-4 text-bronze" aria-hidden="true" />
                  {BRAND.phone}
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-6 text-xs text-muted-ink">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-bronze" aria-hidden="true" />
                  {BRAND.city}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-bronze" aria-hidden="true" />
                  {BRAND.hours}
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[6px] border border-line bg-travertine">
                <img
                  src={MEDIA.heroStudio}
                  alt="Stylist working with client inside Marlowe Studio"
                  className="aspect-[3/2] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Core Service Price List */}
        <section
          id="services"
          className="border-t border-line bg-pure py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-xl">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-bronze">
                  Service Menu
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-[-0.025em] text-espresso sm:text-4xl">
                  Transparent gender-neutral pricing.
                </h2>
              </div>
              <Link
                href="/"
                className="text-sm font-semibold text-espresso underline underline-offset-4 transition-colors hover:text-bronze"
              >
                Try interactive estimator in Premium →
              </Link>
            </div>

            <div className="mt-10 grid gap-8 md:grid-cols-2">
              {SALON_CATEGORIES.map((category) => {
                const items = SALON_SERVICES.filter(
                  (svc) => svc.category === category
                );
                return (
                  <div
                    key={category}
                    className="rounded-[6px] border border-line bg-parchment p-6 sm:p-7"
                  >
                    <h3 className="border-b border-line pb-3 font-mono text-xs font-medium uppercase tracking-[0.16em] text-bronze">
                      {category}
                    </h3>
                    <ul className="divide-y divide-line">
                      {items.map((item) => (
                        <li key={item.id} className="py-4 last:pb-0">
                          <div className="flex items-baseline justify-between gap-3">
                            <p className="text-base font-semibold text-espresso">
                              {item.title}
                            </p>
                            <span className="shrink-0 font-mono text-sm font-semibold tabular-nums text-espresso">
                              ${item.priceUsd}
                            </span>
                          </div>
                          <p className="mt-1 text-sm leading-relaxed text-muted-ink">
                            {item.description}
                          </p>
                          <p className="mt-1.5 font-mono text-[11px] text-bronze">
                            {formatMinutes(item.durationMin)}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4 Visit Steps */}
        <section
          id="visit"
          className="border-t border-line bg-travertine/55 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-bronze">
                Your Visit
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-[-0.025em] text-espresso sm:text-4xl">
                Four unhurried steps from booking to final mirror.
              </h2>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {VISIT_STEPS.map((step) => (
                <div
                  key={step.id}
                  className="rounded-[6px] border border-line bg-parchment p-6"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] bg-espresso font-mono text-xs font-semibold text-bronze-light">
                    {step.number}
                  </span>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-espresso">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-ink">
                    {step.description}
                  </p>
                  <p className="mt-4 font-mono text-[11px] text-bronze">
                    {step.duration} · {step.comfortNote}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3 Reviews */}
        <section
          id="reviews"
          className="border-t border-line bg-parchment py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-bronze">
                Client Notes
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-[-0.025em] text-espresso sm:text-4xl">
                Rated {BRAND.rating} across {BRAND.reviewCount}+ visits.
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {topReviews.map((review) => (
                <article
                  key={review.id}
                  className="flex flex-col rounded-[6px] border border-line bg-pure p-6"
                >
                  <div className="flex items-center gap-1">
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-bronze text-bronze"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-ink/90">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                  <div className="mt-6 flex items-center gap-3 border-t border-line pt-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-[4px] bg-espresso font-mono text-xs font-semibold text-bronze-light">
                      {review.initials}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-espresso">
                        {review.name}
                      </p>
                      <p className="font-mono text-[11px] text-muted-ink">
                        {review.service} · {review.location}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Static Booking Inquiry */}
        <section id="book" className="border-t border-line bg-pure py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-bronze">
                Book a Chair
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-[-0.025em] text-espresso sm:text-4xl">
                Ready for your next cut or colour?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-ink sm:text-base">
                Send your service interest below and our front desk will follow
                up with the next open Williamsburg or Austin chair block.
              </p>
              <div className="mt-6 space-y-2 text-sm text-espresso">
                <p className="font-mono">{BRAND.phone}</p>
                <p className="text-muted-ink">{BRAND.address}</p>
                <p className="text-muted-ink">{BRAND.hours}</p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <BasicContactForm />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter tone="dark" />
    </div>
  );
}
