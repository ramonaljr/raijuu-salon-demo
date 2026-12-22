"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { BRAND, FAQS } from "@/lib/marlowe-data";
import { useSafeReducedMotion } from "./premium-shell";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Questions on the left, one large answer on the right. On phones the answer
 * opens under its question.
 * Structure after "FAQ Tabbed Explorer" on 21st.dev
 * (https://21st.dev/@uilayout.contact/components/faq-tabbed-explorer),
 * written here.
 */
export function FaqSection() {
  const reduced = useSafeReducedMotion();
  const [openId, setOpenId] = useState<string>(FAQS[0].id);
  const active = FAQS.find((f) => f.id === openId) ?? FAQS[0];

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-parchment py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <h2
          id="faq-heading"
          className="text-balance text-[clamp(2.2rem,4.8vw,4rem)] font-medium leading-[1.04] tracking-[-0.035em] text-espresso"
        >
          Questions, answered.
        </h2>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-14">
          <ul className="border-t border-espresso/20 lg:col-span-6">
            {FAQS.map((item) => {
              const open = item.id === openId;
              return (
                <li key={item.id} className="relative border-b border-espresso/20">
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`faq-${item.id} faq-answer`}
                    onClick={() => setOpenId(item.id)}
                    className={`flex w-full items-center justify-between gap-5 py-5 text-left text-[17px] font-medium leading-snug tracking-[-0.015em] transition-[color,padding] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze sm:text-[19px] ${
                      open ? "text-espresso lg:pl-5" : "text-muted-ink hover:text-espresso"
                    }`}
                  >
                    {item.question}
                    <Plus
                      aria-hidden="true"
                      className={`h-4.5 w-4.5 shrink-0 transition-transform duration-300 lg:hidden ${open ? "rotate-45" : ""}`}
                    />
                  </button>
                  {open && (
                    <motion.span
                      layoutId={reduced ? undefined : "faq-marker"}
                      aria-hidden="true"
                      transition={{ duration: 0.45, ease: EASE }}
                      className="absolute inset-y-0 left-0 hidden w-1 bg-bronze lg:block"
                    />
                  )}
                  <motion.div
                    id={`faq-${item.id}`}
                    inert={!open}
                    initial={false}
                    animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
                    transition={{ duration: reduced ? 0 : 0.4, ease: EASE }}
                    className="overflow-hidden lg:hidden"
                  >
                    <p className="pb-6 text-[16px] leading-relaxed text-muted-ink">
                      {item.answer}
                    </p>
                  </motion.div>
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:col-span-6 lg:block">
            <div
              id="faq-answer"
              aria-live="polite"
              className="sticky top-28 flex min-h-[400px] flex-col justify-between rounded-[2px] bg-espresso p-10 text-parchment xl:p-12"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={active.id}
                  initial={reduced ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: reduced ? 0 : -12 }}
                  transition={{ duration: reduced ? 0 : 0.28, ease: EASE }}
                  className="text-pretty text-[clamp(1.3rem,1.9vw,1.7rem)] leading-[1.42] tracking-[-0.015em]"
                >
                  {active.answer}
                </motion.p>
              </AnimatePresence>
              <p className="mt-10 text-[15px] text-muted-inverse">
                Something else? Call{" "}
                <a
                  href={BRAND.phoneHref}
                  className="text-parchment underline underline-offset-4 hover:text-bronze-light"
                >
                  {BRAND.phone}
                </a>
              </p>
            </div>
          </div>
        </div>

        <p className="mt-8 text-[15px] text-muted-ink lg:hidden">
          Something else? Call{" "}
          <a href={BRAND.phoneHref} className="text-espresso underline underline-offset-4">
            {BRAND.phone}
          </a>
        </p>
      </div>
    </section>
  );
}
