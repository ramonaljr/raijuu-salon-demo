import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Phone, Scissors } from "lucide-react";
import { MarloweLogo } from "@/components/marlowe-logo";
import { SiteFooter } from "@/components/site-footer";
import { FunnelWorkspace } from "@/components/funnel/funnel-workspace";
import { BRAND } from "@/lib/marlowe-data";

export const metadata: Metadata = {
  title: "Chair & Colour Consultation Funnel + Salon CRM | Marlowe Studio",
  description:
    "Interactive 4-step chair & colour consultation qualifier live-synced with a Salon CRM, AI SMS follow-up, and 5-node automation trace.",
  robots: { index: false, follow: false },
};

function FunnelWorkspaceFallback() {
  return (
    <div className="space-y-6">
      <div className="h-12 w-80 animate-pulse rounded-[4px] bg-espresso-elevated" />
      <div className="h-[520px] animate-pulse rounded-xl border border-parchment/10 bg-espresso-card" />
    </div>
  );
}

export default function FunnelPage() {
  return (
    <div className="flex min-h-screen flex-col bg-espresso text-parchment">
      {/* Cohesive Scissor Espresso + Warm Bronze Top Bar */}
      <header
        data-funnel-chrome
        className="sticky top-0 z-40 border-b border-parchment/12 bg-espresso/92 backdrop-blur-xl"
      >
        <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="group inline-flex items-center gap-2 rounded-[4px] border border-parchment/15 bg-parchment/[0.04] px-3 py-1.5 text-xs font-medium text-parchment/80 transition-colors hover:border-bronze-light/55 hover:text-parchment"
              aria-label="Back to Marlowe Studio Showcase"
            >
              <ArrowLeft
                className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <span className="hidden sm:inline">Showcase</span>
            </Link>
            <Link href="/" className="shrink-0">
              <MarloweLogo tone="light" />
            </Link>
          </div>

          <div className="hidden items-center gap-2 rounded-[4px] border border-bronze/40 bg-bronze/15 px-3.5 py-1.5 md:inline-flex">
            <Scissors
              className="h-3.5 w-3.5 text-bronze-light"
              aria-hidden="true"
            />
            <span className="font-mono text-[12px] font-medium uppercase tracking-[0.14em] text-bronze-soft">
              Funnel + Salon CRM Demo
            </span>
          </div>

          <a
            href={BRAND.phoneHref}
            className="inline-flex shrink-0 items-center gap-2 rounded-[4px] border border-parchment/18 bg-espresso-elevated px-4 py-2 text-xs font-semibold text-parchment transition-colors hover:border-bronze hover:bg-bronze"
          >
            <Phone
              className="h-3.5 w-3.5 text-bronze-light"
              aria-hidden="true"
            />
            <span className="font-mono tabular-nums">{BRAND.phone}</span>
          </a>
        </div>
      </header>

      <main className="marlowe-grid-dark relative flex-1 overflow-x-clip">
        {/* Soft warm walnut ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 left-1/2 h-[380px] w-[760px] -translate-x-1/2 rounded-full bg-bronze/12 blur-[120px]"
        />

        <div
          data-funnel-embed-shell
          className="relative mx-auto max-w-7xl px-5 pb-16 pt-10 sm:px-8 sm:pt-12 lg:px-10"
        >
          <Suspense fallback={<FunnelWorkspaceFallback />}>
            <FunnelWorkspace />
          </Suspense>
        </div>
      </main>

      <div data-funnel-chrome>
        <SiteFooter tone="dark" />
      </div>
    </div>
  );
}
