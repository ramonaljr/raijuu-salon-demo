"use client";

import { useRef, useState } from "react";
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useTransform,
} from "motion/react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import type { LookbookPortrait } from "@/lib/marlowe-data";

const REPEAT = 2;
const DRIFT = 5; // degrees per second

/**
 * Photos on the inside of a slowly turning cylinder, so the outer ones swing
 * towards the viewer. Drag, use the arrows, or pause it.
 */
export function LookbookRing({ portraits }: { portraits: LookbookPortrait[] }) {
  const stage = useRef<HTMLDivElement | null>(null);
  const inView = useInView(stage, { amount: 0.1 });
  const [paused, setPaused] = useState(false);
  const hovering = useRef(false);
  const drag = useRef<number | null>(null);
  const velocity = useRef(0);
  const nudge = useRef(0);
  const angle = useMotionValue(0);
  const transform = useTransform(
    angle,
    (a) => `translateZ(var(--r)) rotateY(${a}deg)`,
  );

  const cards = Array.from({ length: REPEAT }, () => portraits).flat();
  const step = 360 / cards.length;

  useAnimationFrame((_, delta) => {
    if (!inView) return;
    const dt = Math.min(delta, 50) / 1000;
    let move = 0;
    if (Math.abs(nudge.current) > 0.02) {
      const part = nudge.current * Math.min(1, dt * 6);
      nudge.current -= part;
      move += part;
    } else if (drag.current === null) {
      if (Math.abs(velocity.current) > 0.5) {
        move += velocity.current * dt;
        velocity.current *= Math.exp(-3 * dt);
      } else if (!paused && !hovering.current) {
        move += DRIFT * dt;
      }
    }
    if (move) angle.set(angle.get() + move);
  });

  const button =
    "inline-flex h-11 w-11 items-center justify-center rounded-[3px] border border-espresso/28 text-espresso transition-colors hover:bg-espresso hover:text-parchment focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze";

  return (
    <div className="mt-12 lg:mt-16">
      <div
        ref={stage}
        data-ring
        className="relative h-[calc(var(--w)*1.72)] cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing [--w:200px] sm:[--w:250px] lg:[--w:clamp(270px,21vw,330px)]"
        style={
          {
            "--r": `calc(var(--w) * ${(0.56 / Math.tan(Math.PI / cards.length)).toFixed(3)})`,
            perspective: "1100px",
          } as React.CSSProperties
        }
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") hovering.current = true;
        }}
        onPointerLeave={() => {
          hovering.current = false;
        }}
        onPointerDown={(e) => {
          drag.current = e.clientX;
          velocity.current = 0;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (drag.current === null) return;
          const turn = (e.clientX - drag.current) * 0.1;
          drag.current = e.clientX;
          velocity.current = turn * 40;
          angle.set(angle.get() + turn);
        }}
        onPointerUp={() => {
          drag.current = null;
        }}
        onPointerCancel={() => {
          drag.current = null;
        }}
      >
        <motion.div
          style={{ transform, transformStyle: "preserve-3d" }}
          className="absolute left-1/2 top-1/2 h-0 w-0"
        >
          {cards.map((portrait, i) => (
            <figure
              key={`${portrait.id}-${i}`}
              aria-hidden={i >= portraits.length ? true : undefined}
              className="absolute w-[var(--w)] bg-parchment p-1.5 shadow-[0_22px_48px_rgba(31,28,25,0.14)] [backface-visibility:hidden]"
              style={{
                left: "calc(var(--w) / -2)",
                top: "calc(var(--w) * -0.7)",
                transform: `rotateY(${-i * step}deg) translateZ(calc(var(--r) * -1))`,
              }}
            >
              <img
                src={portrait.image}
                alt={
                  i < portraits.length
                    ? `${portrait.cutLabel} by ${portrait.stylist}`
                    : ""
                }
                draggable={false}
                className={`aspect-[4/5] w-full object-cover ${portrait.objectPosition ?? "object-top"}`}
              />
              <figcaption className="flex items-baseline justify-between gap-2 px-2 pb-1.5 pt-3">
                <span className="truncate text-[13px] font-medium text-espresso">
                  {portrait.cutLabel}
                </span>
                <span className="shrink-0 text-[12px] text-muted-ink">
                  {portrait.stylist.split(" ")[0]}
                </span>
              </figcaption>
            </figure>
          ))}
        </motion.div>
      </div>

      <div className="mt-6 flex justify-center gap-2">
        <button
          type="button"
          aria-label="Previous look"
          className={button}
          onClick={() => {
            nudge.current -= step;
          }}
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label={paused ? "Play lookbook" : "Pause lookbook"}
          className={button}
          onClick={() => setPaused((v) => !v)}
        >
          {paused ? (
            <Play className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Pause className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
        <button
          type="button"
          aria-label="Next look"
          className={button}
          onClick={() => {
            nudge.current += step;
          }}
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
