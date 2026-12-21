"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { BRAND, FAQS } from "@/lib/marlowe-data";
import { useSafeReducedMotion } from "./premium-shell";

export function FaqSection() {
  const prefersReduced = useSafeReducedMotion();
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);

  return (
    <section
      id="faq"
      className="bg-parchment py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Sticky Left Heading */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="inline-flex items-center overflow-hidden rounded-[2px] text-[11px] font-medium tracking-[0.04em]">
              <span className="bg-espresso px-2 py-1 font-mono text-[10px] text-parchment">
                09
              </span>
              <span className="bg-stone px-2.5 py-1 text-espresso">FAQ</span>
            </div>

            <h2 className="mt-5 text-balance text-[clamp(2rem,4.2vw,3.35rem)] font-medium leading-[1.06] tracking-[-0.03em] text-espresso">
              Questions,{" "}
              <span className="font-serif text-[1.08em] font-normal italic text-bronze">
                answered.
              </span>
            </h2>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-ink">
              Everything to know about booking deposits, colour prep, curl
              sculpting, quiet-chair visits, and this concept showcase.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs">
              <a
                href={BRAND.phoneHref}
                className="font-mono text-espresso underline underline-offset-4 hover:text-bronze"
              >
                {BRAND.phone}
              </a>
              <span className="text-line-strong">·</span>
              <span className="text-muted-ink">{BRAND.hours}</span>
            </div>
          </div>

          {/* Right Hairline Accordion */}
          <div className="divide-y divide-line border-y border-line lg:col-span-7">
            {FAQS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`panel-${item.id}`}
                    onClick={() =>
                      setOpenFaqId((prev) => (prev === item.id ? "" : item.id))
                    }
                    className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-bronze focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-bronze sm:py-6"
                  >
                    <span className="text-[15px] font-medium text-espresso sm:text-base">
                      {item.question}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-4 w-4 shrink-0 text-bronze transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`panel-${item.id}`}
                        role="region"
                        initial={
                          prefersReduced
                            ? false
                            : { height: 0, opacity: 0 }
                        }
                        animate={{ height: "auto", opacity: 1 }}
                        exit={
                          prefersReduced
                            ? undefined
                            : { height: 0, opacity: 0 }
                        }
                        transition={{
                          duration: prefersReduced ? 0 : 0.24,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-8 text-sm leading-relaxed text-muted-ink">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
