"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "motion/react";
import { ArrowRight, Menu, X } from "lucide-react";
import { MarloweLogo } from "@/components/marlowe-logo";
import { BRAND } from "@/lib/marlowe-data";
import { useSafeReducedMotion } from "./premium-shell";

const NAV_LINKS = [
  { id: "about", label: "About", href: "#about" },
  { id: "studio", label: "Studio", href: "#studio" },
  { id: "services", label: "Services", href: "#services" },
  { id: "stylists", label: "Stylists", href: "#stylists" },
  { id: "book", label: "Contact", href: "#book" },
] as const;

export function PremiumNav() {
  const prefersReduced = useSafeReducedMotion();
  const [activeId, setActiveId] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const hairlineScale = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 34,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 56);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDrawerOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-parchment/12 bg-espresso/92 backdrop-blur-md"
            : "border-b border-transparent bg-gradient-to-b from-espresso/55 to-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-[74px] sm:px-8 lg:px-10">
          {/* Brand Left */}
          <a
            href="#top"
            aria-label="Marlowe Studio home"
            className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze-light"
          >
            <MarloweLogo tone="light" showSubtitle={false} />
          </a>

          {/* Center Minimal Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative px-3.5 py-2 text-[13px] font-medium tracking-[0.01em] transition-colors ${
                    isActive
                      ? "text-parchment"
                      : "text-parchment/78 hover:text-parchment"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 32 }
                      }
                      className="absolute inset-x-3.5 bottom-0.5 h-[1.5px] bg-bronze-light"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right White CTA + Mobile Menu */}
          <div className="flex items-center gap-3">
            <Link
              href="/funnel"
              className="hidden items-center gap-2 rounded-[3px] bg-pure px-4 py-2.5 text-[13px] font-semibold text-espresso shadow-sm transition-colors hover:bg-bronze-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze-light sm:inline-flex"
            >
              Book a chair
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-expanded={drawerOpen}
              aria-controls="marlowe-mobile-drawer"
              aria-label={drawerOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-[3px] border border-parchment/22 bg-espresso/35 text-parchment backdrop-blur-sm transition-colors hover:border-bronze-light hover:text-bronze-light md:hidden"
            >
              {drawerOpen ? (
                <X className="h-4.5 w-4.5" aria-hidden="true" />
              ) : (
                <Menu className="h-4.5 w-4.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* 2px bronze scroll-progress hairline (only visible when scrolled) */}
        <motion.div
          aria-hidden="true"
          style={
            prefersReduced
              ? { scaleX: 0 }
              : {
                  scaleX: hairlineScale,
                  transformOrigin: "0% 50%",
                  opacity: scrolled ? 1 : 0,
                }
          }
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-bronze-light transition-opacity duration-300"
        />
      </header>

      {/* Accessible Mobile Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.2 }}
            className="fixed inset-0 z-40 bg-espresso/65 backdrop-blur-xs md:hidden"
            onClick={() => setDrawerOpen(false)}
          >
            <motion.aside
              id="marlowe-mobile-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation menu"
              initial={prefersReduced ? false : { x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={
                prefersReduced
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 320, damping: 32 }
              }
              onClick={(event) => event.stopPropagation()}
              className="absolute inset-y-0 right-0 flex w-[min(86vw,340px)] flex-col justify-between border-l border-parchment/12 bg-espresso px-6 pb-24 pt-24 text-parchment shadow-2xl"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-bronze-light">
                  Navigate Studio
                </p>
                <nav aria-label="Mobile links" className="mt-5 flex flex-col">
                  {NAV_LINKS.map((link, index) => (
                    <a
                      key={link.id}
                      href={link.href}
                      onClick={() => setDrawerOpen(false)}
                      className="flex items-center justify-between border-b border-parchment/10 py-4 text-lg font-medium text-parchment transition-colors hover:text-bronze-light"
                    >
                      <span>{link.label}</span>
                      <span className="font-mono text-[11px] text-muted-inverse">
                        0{index + 1}
                      </span>
                    </a>
                  ))}
                </nav>
              </div>

              <div className="space-y-4">
                <Link
                  href="/funnel"
                  onClick={() => setDrawerOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-[3px] bg-pure px-5 py-3.5 text-sm font-semibold text-espresso transition-colors hover:bg-bronze-soft"
                >
                  Book a chair
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <div className="flex items-center justify-between text-xs text-muted-inverse">
                  <span>{BRAND.city}</span>
                  <a
                    href={BRAND.phoneHref}
                    className="font-mono text-parchment/90 underline underline-offset-4"
                  >
                    {BRAND.phone}
                  </a>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
