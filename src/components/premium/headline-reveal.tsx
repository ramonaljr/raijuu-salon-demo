"use client";

import { Fragment } from "react";
import { motion } from "motion/react";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";

/**
 * Splits a line into words or letters that arrive one after another.
 * Screen readers get the whole line once; the animated pieces are hidden from them.
 */
export function HeadlineReveal({
  text,
  by = "word",
  y = 24,
  blur = 8,
  stagger = 0.06,
  duration = 0.8,
  delay = 0,
  inView = false,
}: {
  text: string;
  by?: "word" | "letter";
  y?: number;
  blur?: number;
  stagger?: number;
  duration?: number;
  delay?: number;
  inView?: boolean;
}) {
  const reducedMotion = useSafeReducedMotion();
  if (reducedMotion) return <>{text}</>;

  const words = text.split(" ");
  let index = 0;

  const piece = (content: string, key: string) => {
    const order = index++;
    const shown = { opacity: 1, y: 0, filter: "blur(0px)" };
    return (
      <motion.span
        key={key}
        className="inline-block"
        initial={{ opacity: 0, y, filter: `blur(${blur}px)` }}
        {...(inView
          ? { whileInView: shown, viewport: { once: true, amount: 0.6 } }
          : { animate: shown })}
        transition={{
          duration,
          delay: delay + order * stagger,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {content}
      </motion.span>
    );
  };

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={`${word}-${w}`}>
            {by === "word" ? (
              piece(word, `w${w}`)
            ) : (
              <span className="inline-block whitespace-nowrap">
                {[...word].map((letter, l) => piece(letter, `w${w}l${l}`))}
              </span>
            )}
            {w < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </span>
    </>
  );
}
