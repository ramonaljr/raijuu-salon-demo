"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDownRight, ArrowRight, Sparkles, Star } from "lucide-react";
import { BRAND, MEDIA } from "@/lib/marlowe-data";
import { ScrollcraftMagnet } from "./scrollcraft-primitives";
import { useSafeReducedMotion } from "./premium-shell";

export function HeroChair() {
  const prefersReduced = useSafeReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.45]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-espresso pt-24 pb-24 sm:pt-28 sm:pb-28"
    >
      {/* Full-bleed background photograph with subtle Scrollcraft depth push-in */}
      <motion.div
        style={
          prefersReduced
            ? undefined
            : {
                scale: bgScale,
                y: bgY,
              }
        }
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        <img
          src={MEDIA.heroStudio}
          alt="Warm architectural interior of Marlowe Studio with stylist and client"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Architectural warm espresso scrim for high-contrast editorial type */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#1E1A16]/90 via-[#1E1A16]/62 to-[#1E1A16]/24"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#1E1A16]/92 via-transparent to-[#1E1A16]/45"
      />

      {/* Foreground Content */}
      <motion.div
        style={
          prefersReduced ? undefined : { y: contentY, opacity: contentOpacity }
        }
        className="relative z-20 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-5 sm:px-8 lg:px-10"
      >
        {/* Top subtle studio status strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 sm:pt-10">
          <p className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-bronze-light">
            <span className="h-[1px] w-7 bg-bronze-light/80" aria-hidden="true" />
            01 · Hair studio, Brooklyn &amp; Austin
          </p>

          <div className="hidden items-center gap-2 rounded-[4px] border border-parchment/18 bg-espresso/55 px-3 py-1.5 backdrop-blur-md sm:inline-flex">
            <Star
              className="h-3.5 w-3.5 fill-bronze-light text-bronze-light"
              aria-hidden="true"
            />
            <span className="font-mono text-[11px] text-parchment">
              {BRAND.rating}
            </span>
            <span className="text-[11px] text-muted-inverse">
              ({BRAND.reviewCount} reviews)
            </span>
          </div>
        </div>

        {/* Main Display Headline + Dual Actions */}
        <div className="mt-10 max-w-3xl pb-10 sm:mt-14 lg:pb-12">
          <motion.h1
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReduced ? 0 : 0.72,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="text-balance font-sans text-[clamp(2.9rem,7vw,5.8rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-parchment"
          >
            The art of{" "}
            <span className="font-serif text-[1.06em] font-normal italic tracking-[-0.015em] text-bronze-light">
              great hair.
            </span>
          </motion.h1>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReduced ? 0 : 0.65,
              delay: prefersReduced ? 0 : 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-6 max-w-xl text-base leading-relaxed text-parchment/82 sm:text-lg"
          >
            {BRAND.description}
          </motion.p>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReduced ? 0 : 0.65,
              delay: prefersReduced ? 0 : 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <ScrollcraftMagnet>
              <Link
                href="/funnel"
                className="inline-flex items-center justify-center gap-2 rounded-[4px] bg-pure px-6 py-3.5 text-sm font-semibold text-espresso shadow-[0_12px_32px_rgba(0,0,0,0.28)] transition-colors hover:bg-bronze-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze-light"
              >
                Book a chair
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </ScrollcraftMagnet>

            <a
              href="#menu"
              className="inline-flex items-center justify-center gap-2 rounded-[4px] border border-parchment/30 bg-espresso/40 px-6 py-3.5 text-sm font-medium text-parchment backdrop-blur-md transition-colors hover:border-parchment/70 hover:bg-parchment/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze-light"
            >
              Explore services
              <ArrowDownRight className="h-4 w-4 text-bronze-light" aria-hidden="true" />
            </a>
          </motion.div>

          {/* Subtle Studio Highlights */}
          <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-parchment/15 pt-5 text-xs text-parchment/72">
            {BRAND.highlights.map((item) => (
              <li key={item} className="inline-flex items-center gap-2">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-bronze-light"
                  aria-hidden="true"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom-left Frosted Glass "Most booked this week" Spotlight Card */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: prefersReduced ? 0 : 0.7,
            delay: prefersReduced ? 0 : 0.3,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end"
        >
          <a
            href="#menu"
            className="group flex w-full max-w-md items-center gap-4 rounded-[4px] border border-parchment/22 bg-espresso/58 p-3 pr-4 backdrop-blur-xl transition-all duration-300 hover:border-bronze-light/70 hover:bg-espresso/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze-light"
          >
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-[3px] border border-parchment/15">
              <img
                src={MEDIA.styleColour}
                alt="Dimensional caramel-copper balayage waves"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="min-w-0 flex-1">
              <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-bronze-light">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                Most booked this week
              </p>
              <p className="mt-1 truncate text-sm font-semibold text-parchment">
                Balayage &amp; Gloss
              </p>
              <p className="font-mono text-[11px] text-parchment/72 tabular-nums">
                120 min · from $240
              </p>
            </div>

            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] border border-parchment/18 text-parchment transition-colors group-hover:border-bronze-light group-hover:bg-bronze-light group-hover:text-espresso">
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </a>

          <p className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-parchment/60 lg:block">
            {BRAND.hours}
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
