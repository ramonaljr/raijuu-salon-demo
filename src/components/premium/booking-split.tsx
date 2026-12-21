"use client";

import Link from "next/link";
import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { BRAND } from "@/lib/marlowe-data";

export function BookingSplit() {
  return (
    <section
      id="book"
      className="marlowe-grid-dark border-t border-parchment/10 bg-espresso py-20 text-parchment sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Left: Heading + Studio Info */}
          <div className="lg:col-span-6">
            <p className="font-mono text-[12px] uppercase tracking-[0.2em] text-bronze-light">
              Williamsburg &amp; Austin
            </p>
            <h2 className="mt-4 text-balance text-[clamp(2.2rem,4.6vw,3.75rem)] font-medium leading-[1.03] tracking-[-0.03em] text-parchment">
              Book your{" "}
              <span className="font-serif text-[1.08em] font-normal italic text-bronze-light">
                chair.
              </span>
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-inverse sm:text-[15px]">
              Same-week chairs are held for cuts, colour consultations, and
              grooming. Walk-ins are welcome when a station opens on the floor.
            </p>

            <dl className="mt-10 grid gap-6 border-t border-parchment/14 pt-8 sm:grid-cols-2">
              <div>
                <dt className="inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.16em] text-bronze-light">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  Brooklyn Studio
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-parchment/85">
                  {BRAND.address}
                </dd>
              </div>
              <div>
                <dt className="inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.16em] text-bronze-light">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  Austin Studio
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-parchment/85">
                  {BRAND.secondaryAddress}
                </dd>
              </div>
              <div>
                <dt className="inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.16em] text-bronze-light">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  Hours
                </dt>
                <dd className="mt-2 text-sm text-parchment/85">
                  Tue–Fri · 9 AM – 8 PM
                  <br />
                  Sat–Sun · 9 AM – 6 PM
                </dd>
              </div>
              <div>
                <dt className="inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.16em] text-bronze-light">
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  Front Desk
                </dt>
                <dd className="mt-2 space-y-1 text-sm text-parchment/85">
                  <a
                    href={BRAND.phoneHref}
                    className="block font-mono hover:text-bronze-light"
                  >
                    {BRAND.phone}
                  </a>
                  <span className="inline-flex items-center gap-1.5 text-xs text-muted-inverse">
                    <Mail className="h-3 w-3" aria-hidden="true" />
                    {BRAND.email}
                  </span>
                </dd>
              </div>
            </dl>
          </div>

          {/* Right: Parchment Booking Card */}
          <div className="lg:col-span-6 lg:pl-8">
            <div className="rounded-[2px] border border-parchment/20 bg-parchment p-7 text-espresso sm:p-10">
              <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-bronze">
                {BRAND.availability}
              </p>
              <h3 className="mt-3 text-2xl font-medium tracking-[-0.025em] text-espresso sm:text-[1.85rem]">
                Match your stylist &amp; time in 60 seconds.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-ink">
                Tell us your hair texture, colour history, and preferred day.
                Our chair matcher reserves the exact time block and previews the
                automated salon CRM confirmation.
              </p>

              <ul className="mt-6 space-y-2.5 border-y border-line py-5 text-sm text-espresso/85">
                <li className="flex items-center justify-between">
                  <span>Cuts &amp; dry sculpts</span>
                  <span className="font-mono text-xs text-muted-ink tabular-nums">
                    60–75 min · from $115
                  </span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Balayage &amp; gloss</span>
                  <span className="font-mono text-xs text-muted-ink tabular-nums">
                    120–150 min · from $240
                  </span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Skin fade &amp; beard</span>
                  <span className="font-mono text-xs text-muted-ink tabular-nums">
                    45 min · from $65
                  </span>
                </li>
              </ul>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/funnel"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-[3px] bg-espresso px-6 py-3.5 text-sm font-semibold text-parchment transition-colors hover:bg-espresso-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
                >
                  Start chair matcher
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/funnel?view=crm"
                  className="inline-flex items-center justify-center rounded-[3px] border border-espresso/25 px-5 py-3.5 text-sm font-medium text-espresso transition-colors hover:border-espresso hover:bg-stone"
                >
                  Preview CRM
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
