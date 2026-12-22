"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { HeadlineReveal } from "@/components/premium/headline-reveal";
import { MARQUEE_ITEMS, MEDIA } from "@/lib/marlowe-data";
import { ScrollcraftMagnet } from "./scrollcraft-primitives";
import { useSafeReducedMotion } from "./premium-shell";

const SLIDES = [
  {
    image: MEDIA.baBalayageAfter,
    alt: "Client with long balayage waves in a bright studio with arched mirrors",
    position: "object-[50%_30%]",
  },
  {
    image: MEDIA.baCurlsAfter,
    alt: "Client with shaped natural curls beside a sunny studio window",
    position: "object-[50%_25%]",
  },
  {
    image: MEDIA.baFadeAfter,
    alt: "Client with a fresh skin fade and beard in front of a glowing mirror",
    position: "object-[50%_20%]",
  },
];

const SLIDE_MS = 6000;

export function HeroChair() {
  const prefersReduced = useSafeReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "9%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);

  useEffect(() => {
    if (paused || prefersReduced) return;
    const t = window.setTimeout(
      () => setSlide((s) => (s + 1) % SLIDES.length),
      SLIDE_MS,
    );
    return () => window.clearTimeout(t);
  }, [slide, paused, prefersReduced]);

  const enter = (delay: number) => ({
    initial: prefersReduced ? (false as const) : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: prefersReduced ? 0 : 0.7,
      delay: prefersReduced ? 0 : delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  });

  const current = SLIDES[slide];
  const marqueeSequence = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div id="top" className="relative w-full bg-parchment">
      <div className="p-2 sm:p-3">
        <section
          ref={heroRef}
          className="relative flex min-h-[calc(100svh-72px)] w-full flex-col overflow-hidden rounded-[4px] bg-[#ecdfce] sm:min-h-[calc(100svh-84px)]"
        >
          {/* The photo melts into the wall colour, so no dark overlay is needed */}
          <motion.div
            style={prefersReduced ? undefined : { y: photoY }}
            className="relative h-[46svh] w-full shrink-0 overflow-hidden [mask-image:linear-gradient(to_bottom,black_70%,transparent)] lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[70%] lg:[mask-image:linear-gradient(to_right,transparent,black_44%)]"
          >
            <AnimatePresence initial={false}>
              <motion.img
                key={current.image}
                src={current.image}
                alt={current.alt}
                fetchPriority="high"
                initial={{ opacity: 0, scale: prefersReduced ? 1 : 1.08 }}
                animate={{ opacity: 1, scale: prefersReduced ? 1 : 1.02 }}
                exit={{ opacity: 0 }}
                transition={{
                  opacity: { duration: prefersReduced ? 0 : 1.2 },
                  scale: { duration: SLIDE_MS / 1000 + 1, ease: "easeOut" },
                }}
                className={`absolute inset-0 h-full w-full object-cover ${current.position}`}
              />
            </AnimatePresence>
          </motion.div>

          <motion.div
            style={prefersReduced ? undefined : { y: contentY }}
            className="relative z-20 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-4 pb-24 sm:px-6 lg:px-8 lg:pb-8 lg:pt-24"
          >
            <div className="my-auto max-w-[620px] py-6 lg:py-8">
              <motion.div
                {...enter(0)}
                className="inline-flex items-center rounded-[3px] bg-pure/70 p-1 pr-3 text-[13px] font-medium text-espresso"
              >
                <span className="mr-2.5 rounded-[2px] bg-espresso px-2 py-0.5 text-[12px] text-parchment">
                  01
                </span>
                Hair studio, Williamsburg &amp; Austin
              </motion.div>

              <h1 className="mt-5 font-sans text-[clamp(3.1rem,7.4vw,6.75rem)] font-medium leading-[0.96] tracking-[-0.045em] text-espresso">
                <span className="block">
                  <HeadlineReveal
                    text="The art of"
                    y={50}
                    blur={10}
                    stagger={0.09}
                    duration={0.95}
                  />
                </span>
                <span className="block">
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
                {...enter(0.12)}
                className="mt-5 max-w-[25rem] text-[16px] leading-relaxed text-espresso/85 sm:text-[17px]"
              >
                Cuts, colour and grooming for every head of hair. Tailored to
                your texture, your lifestyle and the look you actually want.
              </motion.p>

              <motion.div
                {...enter(0.2)}
                className="mt-7 flex flex-wrap items-center gap-3"
              >
                <ScrollcraftMagnet>
                  <Link
                    href="/funnel"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[3px] bg-espresso px-6 text-[14px] font-semibold text-parchment transition-colors hover:bg-bronze-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso"
                  >
                    Book a chair
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </ScrollcraftMagnet>
                <a
                  href="#services"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[3px] border border-espresso/30 bg-pure/60 px-6 text-[14px] font-medium text-espresso transition-colors hover:border-espresso hover:bg-pure focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso"
                >
                  Explore services
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </motion.div>
            </div>

            <motion.div
              {...enter(0.28)}
              className="flex flex-wrap items-end justify-between gap-5"
            >
              <a
                href="#results"
                className="group flex w-full max-w-[350px] items-center gap-4 rounded-[3px] bg-pure/85 p-2.5 pr-4 transition-colors hover:bg-pure focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso"
              >
                <img
                  src={MEDIA.baFadeAfter}
                  alt=""
                  className="h-[72px] w-[72px] shrink-0 rounded-[2px] object-cover object-top"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] text-muted-ink">
                    Most booked this week
                  </span>
                  <span className="mt-0.5 block text-[17px] font-medium leading-tight text-espresso">
                    Skin fade and beard
                  </span>
                  <span className="mt-1 block text-[12px] tabular-nums text-muted-ink">
                    45 min, from $78
                  </span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-espresso transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <div className="flex items-center rounded-[3px] bg-pure/85 px-1">
                {SLIDES.map((s, i) => (
                  <button
                    key={s.image}
                    type="button"
                    aria-label={`Show photo ${i + 1} of ${SLIDES.length}`}
                    aria-current={i === slide ? "true" : undefined}
                    onClick={() => setSlide(i)}
                    className="flex h-10 w-8 items-center justify-center focus-visible:outline-2 focus-visible:outline-espresso"
                  >
                    <span
                      className={`h-2 rounded-[1px] transition-all duration-300 ${i === slide ? "w-5 bg-espresso" : "w-2 bg-espresso/40"}`}
                    />
                  </button>
                ))}
                {!prefersReduced && (
                  <button
                    type="button"
                    aria-label={paused ? "Play the photos" : "Pause the photos"}
                    onClick={() => setPaused((p) => !p)}
                    className="flex h-10 w-9 items-center justify-center text-espresso focus-visible:outline-2 focus-visible:outline-espresso"
                  >
                    {paused ? (
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        </section>
      </div>

      {/* Warm Bronze Infinite Marquee Strip */}
      <div
        aria-label="Signature studio services"
        className="marlowe-marquee relative z-20 overflow-hidden bg-bronze py-3.5 text-parchment"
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
