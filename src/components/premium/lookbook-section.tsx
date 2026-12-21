"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { LOOKBOOK_PORTRAITS } from "@/lib/marlowe-data";
import { useSafeReducedMotion } from "./premium-shell";

export function LookbookSection() {
  const prefersReduced = useSafeReducedMotion();
  const bandRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: bandRef,
    offset: ["start end", "end start"],
  });

  // Gentle sweeping fan motion linked to vertical scroll
  const leftRotate = useTransform(scrollYProgress, [0, 1], [-8, -2]);
  const innerLeftRotate = useTransform(scrollYProgress, [0, 1], [-4, -1]);
  const innerRightRotate = useTransform(scrollYProgress, [0, 1], [4, 1]);
  const rightRotate = useTransform(scrollYProgress, [0, 1], [8, 2]);
  const fanX = useTransform(scrollYProgress, [0, 1], [14, -14]);
  const outerY = useTransform(scrollYProgress, [0, 1], [28, 6]);
  const centerY = useTransform(scrollYProgress, [0, 1], [-6, -24]);

  const rotations = [
    leftRotate,
    innerLeftRotate,
    undefined,
    innerRightRotate,
    rightRotate,
  ];

  return (
    <section
      id="lookbook"
      ref={bandRef}
      className="relative overflow-hidden border-y border-travertine-deep bg-travertine py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header Split */}
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center overflow-hidden rounded-[2px] text-[11px] font-medium tracking-[0.04em]">
              <span className="bg-espresso px-2 py-1 font-mono text-[10px] text-parchment">
                08
              </span>
              <span className="bg-parchment/85 px-2.5 py-1 text-espresso">
                Lookbook
              </span>
            </div>
            <h2 className="mt-5 text-balance text-[clamp(2rem,4.4vw,3.5rem)] font-medium leading-[1.04] tracking-[-0.03em] text-espresso">
              Fresh from{" "}
              <span className="font-serif text-[1.08em] font-normal italic text-bronze-hover">
                the chair.
              </span>
            </h2>
          </div>

          <div className="max-w-xs">
            <p className="text-sm leading-relaxed text-espresso/75">
              A rolling look at recent cuts, colour and grooming from our floor.
              Scroll to fan through the latest work.
            </p>
            <Link
              href="/funnel"
              className="mt-4 inline-flex items-center gap-2 rounded-[3px] border border-espresso/28 px-4 py-2 text-[13px] font-medium text-espresso transition-colors hover:border-espresso hover:bg-espresso hover:text-parchment focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
            >
              Book your look
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* 5-Portrait Fanned Arc */}
      <div className="mx-auto mt-16 max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <motion.div
          style={prefersReduced ? undefined : { x: fanX }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:items-center lg:gap-5 will-change-transform"
        >
          {LOOKBOOK_PORTRAITS.map((portrait, idx) => {
            const isCenter = idx === 2;
            const isOuter = idx === 0 || idx === 4;
            const dynamicRotate = rotations[idx];
            const dynamicY = isCenter ? centerY : isOuter ? outerY : undefined;

            return (
              <motion.figure
                key={portrait.id}
                style={
                  prefersReduced
                    ? undefined
                    : {
                        rotate: dynamicRotate ?? 0,
                        y: dynamicY ?? portrait.offsetY,
                      }
                }
                whileHover={
                  prefersReduced
                    ? undefined
                    : {
                        rotate: 0,
                        y: -14,
                        scale: 1.04,
                        zIndex: 30,
                      }
                }
                transition={{ type: "spring", stiffness: 260, damping: 24 }}
                className="group relative z-10 overflow-hidden rounded-[2px] bg-parchment p-1.5 shadow-[0_22px_48px_rgba(31,28,25,0.14)] lg:origin-bottom"
              >
                <div className="aspect-[4/5] w-full overflow-hidden rounded-[1px] bg-stone">
                  <img
                    src={portrait.image}
                    alt={`${portrait.cutLabel} by ${portrait.stylist}`}
                    className={`h-full w-full object-cover ${
                      portrait.objectPosition ?? "object-top"
                    } transition-transform duration-700 group-hover:scale-105`}
                  />
                </div>
                <figcaption className="flex items-baseline justify-between gap-2 px-2 pb-1.5 pt-3">
                  <span className="truncate text-[13px] font-medium text-espresso">
                    {portrait.cutLabel}
                  </span>
                  <span className="shrink-0 font-mono text-[10px] text-muted-ink">
                    {portrait.stylist.split(" ")[0]}
                  </span>
                </figcaption>
              </motion.figure>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
