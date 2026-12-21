"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { MarloweLogo } from "@/components/marlowe-logo";
import { BRAND } from "@/lib/marlowe-data";
import { useHostBrand } from "@/lib/use-host-brand";

interface SiteFooterProps {
  tone?: "dark" | "light";
}

export function SiteFooter({ tone = "dark" }: SiteFooterProps) {
  const hostBrand = useHostBrand();
  const isLight = tone === "light";
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim().includes("@")) return;
    setSubscribed(true);
    setEmail("");
  }

  return (
    <footer
      className={`pb-28 pt-16 sm:pt-20 ${
        isLight
          ? "border-t border-line bg-stone text-ink"
          : "marlowe-grid-dark border-t border-parchment/10 bg-espresso text-parchment"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 pb-14 lg:grid-cols-12 lg:gap-10">
          {/* Left: Brand + Studio Dispatch Newsletter */}
          <div className="lg:col-span-5">
            <MarloweLogo tone={isLight ? "dark" : "light"} showSubtitle />
            <p
              className={`mt-5 max-w-sm text-sm leading-relaxed ${
                isLight ? "text-muted-ink" : "text-muted-inverse"
              }`}
            >
              Quiet seasonal chair releases, botanical care notes, and priority
              colour openings across our Williamsburg &amp; Austin studios.
            </p>

            {subscribed ? (
              <div
                className={`mt-5 flex max-w-sm items-center gap-2.5 rounded-[4px] border px-4 py-3 text-xs font-medium ${
                  isLight
                    ? "border-bronze/35 bg-pure text-espresso"
                    : "border-bronze-light/40 bg-espresso-elevated text-bronze-soft"
                }`}
              >
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-bronze-light"
                  aria-hidden="true"
                />
                Subscribed in demo mode — no real emails sent.
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="mt-5 flex max-w-sm flex-col gap-2.5 sm:flex-row"
              >
                <label htmlFor="marlowe-newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="marlowe-newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={`min-w-0 flex-1 rounded-[4px] border px-4 py-3 text-sm outline-none transition-colors ${
                    isLight
                      ? "border-line bg-pure text-ink placeholder:text-muted-ink/60 focus:border-espresso"
                      : "border-parchment/15 bg-espresso-elevated text-parchment placeholder:text-muted-inverse/60 focus:border-bronze-light"
                  }`}
                />
                <button
                  type="submit"
                  className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-[4px] px-5 py-3 text-sm font-semibold transition-colors ${
                    isLight
                      ? "bg-espresso text-parchment hover:bg-espresso-elevated"
                      : "bg-bronze text-parchment hover:bg-bronze-hover"
                  }`}
                >
                  Join list
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </form>
            )}

            <p
              className={`mt-3 font-mono text-[12px] tracking-[0.06em] ${
                isLight ? "text-muted-ink/80" : "text-parchment/50"
              }`}
            >
              {BRAND.address}
            </p>
          </div>

          {/* Right: 3 Clean Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7 lg:pl-10">
            <div>
              <h3
                className={`font-mono text-[12px] font-medium uppercase tracking-[0.16em] ${
                  isLight ? "text-muted-ink" : "text-bronze-light"
                }`}
              >
                Studio
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                {[
                  { href: "/#services", label: "Service Menu" },
                  { href: "/#studio", label: "The Studio" },
                  { href: "/#about", label: "Why Marlowe" },
                  { href: "/#results", label: "Transformations" },
                  { href: "/#stylists", label: "Stylists" },
                  { href: "/#visit", label: "Your Visit" },
                  { href: "/#faq", label: "FAQ" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`transition-colors ${
                        isLight
                          ? "text-ink/80 hover:text-bronze"
                          : "text-parchment/75 hover:text-bronze-light"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3
                className={`font-mono text-[12px] font-medium uppercase tracking-[0.16em] ${
                  isLight ? "text-muted-ink" : "text-bronze-light"
                }`}
              >
                Demo Tiers
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <Link
                    href="/basic"
                    className={`transition-colors ${
                      isLight
                        ? "text-ink/80 hover:text-bronze"
                        : "text-parchment/75 hover:text-bronze-light"
                    }`}
                  >
                    Basic Brochure Site
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className={`transition-colors ${
                      isLight
                        ? "text-ink/80 hover:text-bronze"
                        : "text-parchment/75 hover:text-bronze-light"
                    }`}
                  >
                    Premium Showcase
                  </Link>
                </li>
                <li>
                  <Link
                    href="/funnel"
                    className={`transition-colors ${
                      isLight
                        ? "text-ink/80 hover:text-bronze"
                        : "text-parchment/75 hover:text-bronze-light"
                    }`}
                  >
                    Chair Funnel + CRM
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3
                className={`font-mono text-[12px] font-medium uppercase tracking-[0.16em] ${
                  isLight ? "text-muted-ink" : "text-bronze-light"
                }`}
              >
                Front Desk (Demo)
              </h3>
              <ul
                className={`mt-4 space-y-3 text-sm ${
                  isLight ? "text-ink/80" : "text-parchment/75"
                }`}
              >
                <li className="font-mono text-[13px] tabular-nums">
                  {BRAND.phone}
                </li>
                <li className="break-all">{BRAND.email}</li>
                <li className={isLight ? "text-muted-ink" : "text-parchment/60"}>
                  {BRAND.hours}
                </li>
                <li>
                  <a
                    href={hostBrand.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`font-semibold underline underline-offset-4 transition-colors ${
                      isLight
                        ? "text-espresso hover:text-bronze"
                        : "text-bronze-light hover:text-parchment"
                    }`}
                  >
                    Book this build →
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div
          className={`flex flex-col gap-3 border-t pt-6 text-xs sm:flex-row sm:items-center sm:justify-between ${
            isLight
              ? "border-line text-muted-ink"
              : "border-parchment/10 text-parchment/55"
          }`}
        >
          <p>
            Fictional hair studio &amp; illustrative service pricing ·{" "}
            {BRAND.license}
          </p>
          <p>
            Concept Demo by{" "}
            <a
              href={hostBrand.homeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`underline underline-offset-4 transition-colors ${
                isLight
                  ? "text-espresso hover:text-bronze"
                  : "text-parchment/85 hover:text-bronze-light"
              }`}
            >
              {hostBrand.label}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
