"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { BRAND } from "@/lib/marlowe-data";
import { useHostBrand } from "@/lib/use-host-brand";

const DEMO_ROUTES = [
  { href: "/basic", label: "Basic" },
  { href: "/", label: "Premium" },
  { href: "/funnel", label: "Funnel + CRM" },
] as const;

export function DemoSwitcher() {
  const pathname = usePathname();
  const hostBrand = useHostBrand();

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-3">
      <nav
        aria-label="Demo variant switcher"
        className="pointer-events-auto flex max-w-full items-center gap-1.5 rounded-full border border-parchment/15 bg-espresso/95 p-1.5 text-parchment shadow-[0_22px_54px_-16px_rgba(30,26,22,0.72)] backdrop-blur-md"
      >
        <span className="hidden items-center gap-1.5 pl-2.5 pr-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-inverse md:inline-flex">
          <span
            className="h-1.5 w-1.5 rounded-full bg-bronze-light"
            aria-hidden="true"
          />
          {BRAND.disclosureShort}
        </span>

        <span
          className="hidden h-4 w-px bg-parchment/15 md:block"
          aria-hidden="true"
        />

        <div className="flex items-center gap-0.5 rounded-full bg-parchment/[0.06] p-0.5">
          {DEMO_ROUTES.map((route) => {
            const isActive =
              route.href === "/"
                ? pathname === "/" || pathname === ""
                : pathname.startsWith(route.href);

            return (
              <Link
                key={route.href}
                href={route.href}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-full px-3 py-1.5 text-xs font-medium tracking-[-0.01em] whitespace-nowrap transition-colors sm:px-3.5 ${
                  isActive
                    ? "bg-bronze font-semibold text-parchment shadow-sm"
                    : "text-parchment/75 hover:bg-parchment/10 hover:text-parchment"
                }`}
              >
                {route.label}
              </Link>
            );
          })}
        </div>

        <span className="h-4 w-px bg-parchment/15" aria-hidden="true" />

        <a
          href={hostBrand.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-full bg-parchment/10 px-3 py-1.5 text-xs font-medium whitespace-nowrap text-parchment transition-colors hover:bg-bronze hover:text-parchment sm:px-3.5"
        >
          <span className="hidden sm:inline">Book this build</span>
          <span className="sm:hidden">Book</span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </a>
      </nav>
    </div>
  );
}
