"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { HeadlineReveal } from "@/components/premium/headline-reveal";
import { MARQUEE_ITEMS, MEDIA } from "@/lib/marlowe-data";
import { ScrollcraftMagnet } from "./scrollcraft-primitives";
import { useSafeReducedMotion } from "./premium-shell";

export function HeroChair() {
  const prefersReduced = useSafeReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "7%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.4]);

  const marqueeSequence = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div id="top" className="relative w-full bg-espresso">
      <section
        ref={heroRef}
        className="relative flex min-h-[calc(100svh-52px)] w-full flex-col justify-end overflow-hidden bg-espresso pt-28 pb-10 sm:min-h-[calc(100svh-56px)] sm:pb-12"
      >
        {/* Full-bleed background photograph with subtle Scrollcraft depth push-in */}
        <motion.div
          style={prefersReduced ? undefined : { scale: bgScale, y: bgY }}
          className="pointer-events-none absolute inset-0 z-0 will-change-transform"
        >
          <img
            src={MEDIA.heroStudio}
            alt="Warm interior of Marlowe Studio with stylist and client"
            className="h-full w-full object-cover object-[center_28%]"
          />
        </motion.div>

        {/* Warm architectural espresso scrim for crisp editorial legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#1F1C19]/92 via-[#1F1C19]/70 to-[#1F1C19]/42 lg:from-[#1F1C19]/88 lg:via-[#1F1C19]/52 lg:to-[#1F1C19]/18"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#1F1C19]/82 via-transparent to-[#1F1C19]/35"
        />

        {/* Foreground Content */}
        <motion.div
          style={
            prefersReduced
              ? undefined
              : { y: contentY, opacity: contentOpacity }
          }
          className="relative z-20 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-5 sm:px-8 lg:px-10"
        >
          {/* Main Left Editorial Block */}
          <div className="my-auto max-w-xl py-10 sm:py-14">
            {/* Scissor 01 Eyebrow Pill */}
            <div className="inline-flex items-center overflow-hidden rounded-[2px] text-[12px] font-medium tracking-[0.04em]">
              <span className="bg-espresso/85 px-2 py-1 font-mono text-[12px] text-parchment backdrop-blur-sm">
                01
              </span>
              <span className="bg-parchment/20 px-2.5 py-1 text-parchment backdrop-blur-sm">
                Hair studio, Brooklyn
              </span>
            </div>

            <h1 className="mt-5 font-sans text-[clamp(3.25rem,7.8vw,7rem)] font-medium leading-[0.94] tracking-[-0.045em] text-parchment">
              <HeadlineReveal text="The art of" y={50} blur={10} stagger={0.09} duration={0.95} />{" "}
              <span className="font-serif text-[1.06em] font-normal italic tracking-[-0.015em] text-parchment">
                <HeadlineReveal
                  text="great hair."
                  y={50}
                  blur={10}
                  stagger={0.09}
                  duration={0.95}
                  delay={0.27}
                />
              </span>
            </h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReduced ? 0 : 0.65,
                delay: prefersReduced ? 0 : 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-5 max-w-md text-[15px] leading-relaxed text-parchment/82 sm:text-base"
            >
              Cuts, colour and grooming for every head of hair. Tailored to
              your texture, your lifestyle and the look you actually want.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReduced ? 0 : 0.65,
                delay: prefersReduced ? 0 : 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <ScrollcraftMagnet>
                <Link
                  href="/funnel"
                  className="inline-flex items-center justify-center gap-2 rounded-[3px] bg-pure px-5 py-3 text-[13px] font-semibold text-espresso shadow-[0_12px_30px_rgba(0,0,0,0.28)] transition-colors hover:bg-bronze-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze-light"
                >
                  Book a chair
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </ScrollcraftMagnet>

              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 rounded-[3px] border border-parchment/28 bg-espresso/32 px-5 py-3 text-[13px] font-medium text-parchment backdrop-blur-md transition-colors hover:border-parchment/65 hover:bg-parchment/14 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze-light"
              >
                Explore services
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          {/* Bottom-Left Frosted "Most booked this week" Card */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReduced ? 0 : 0.68,
              delay: prefersReduced ? 0 : 0.28,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex items-end justify-between"
          >
            <a
              href="#results"
              className="group flex w-full max-w-[310px] items-center gap-3.5 rounded-[3px] border border-parchment/22 bg-espresso/48 p-2.5 pr-3.5 backdrop-blur-xl transition-all duration-300 hover:border-bronze-light/70 hover:bg-espresso/68 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze-light"
            >
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-[2px] border border-parchment/15">
                <img
                  src={MEDIA.baFadeAfter}
                  alt="Finished skin fade and sculpted beard"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-[12px] font-medium tracking-[0.04em] text-parchment/72">
                  Most booked this week
                </p>
                <p className="mt-0.5 text-[15px] font-semibold leading-tight text-parchment">
                  Skin fade and beard
                </p>
                <p className="mt-1 font-mono text-[12px] text-parchment/78 tabular-nums">
                  45 min, from $65
                </p>
              </div>

              <ArrowRight
                className="h-4 w-4 shrink-0 text-parchment/80 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-pure"
                aria-hidden="true"
              />
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* Warm Bronze Infinite Marquee Strip */}
      <div
        aria-label="Signature studio services"
        className="marlowe-marquee relative z-20 overflow-hidden border-y border-parchment/15 bg-bronze py-3.5 text-parchment"
      >
        <div className="marlowe-marquee-track items-center">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1 ? "true" : undefined}
              className="flex shrink-0 items-center"
            >
              {marqueeSequence.map((item, idx) => (
                <span
                  key={`${dup}-${idx}-${item}`}
                  className="inline-flex items-center gap-7 whitespace-nowrap pr-7 font-serif text-[20px] tracking-[0.01em] text-parchment sm:text-[22px]"
                >
                  <span>{item}</span>
                  <span
                    className="font-sans text-sm text-parchment/70"
                    aria-hidden="true"
                  >
                    *
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
