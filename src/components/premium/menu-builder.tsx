"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useSpring,
} from "motion/react";
import {
  ArrowRight,
  CalendarClock,
  Check,
  Clock,
  Plus,
  Sparkles,
} from "lucide-react";
import {
  estimateChairBooking,
  SALON_ADDONS,
  SALON_CATEGORIES,
  SALON_SERVICES,
  STYLISTS,
  type ServiceCategory,
} from "@/lib/marlowe-data";
import { ScrollcraftMagnet } from "./scrollcraft-primitives";
import { useSafeReducedMotion } from "./premium-shell";

function AnimatedCurrency({
  value,
  reduced,
}: {
  value: number;
  reduced: boolean;
}) {
  const spring = useSpring(value, { stiffness: 180, damping: 24, mass: 0.7 });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (reduced) {
      setDisplay(value);
      return;
    }
    spring.set(value);
  }, [value, reduced, spring]);

  useEffect(() => {
    const unsubscribe = spring.on("change", (latest) => {
      setDisplay(Math.round(latest));
    });
    return () => unsubscribe();
  }, [spring]);

  return <span className="tabular-nums">${display.toLocaleString("en-US")}</span>;
}

export function MenuBuilder() {
  const prefersReduced = useSafeReducedMotion();
  const [activeCategory, setActiveCategory] =
    useState<ServiceCategory>("Colour & Balayage");
  const [selectedServiceId, setSelectedServiceId] =
    useState<string>("balayage-gloss");
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([
    "bond-repair",
  ]);
  const [selectedStylistId, setSelectedStylistId] =
    useState<string>("nadia-bennett");

  const servicesInCategory = useMemo(
    () => SALON_SERVICES.filter((service) => service.category === activeCategory),
    [activeCategory]
  );

  const selectedService = useMemo(
    () =>
      SALON_SERVICES.find((service) => service.id === selectedServiceId) ??
      SALON_SERVICES[0],
    [selectedServiceId]
  );

  const selectedStylist = useMemo(
    () =>
      STYLISTS.find((stylist) => stylist.id === selectedStylistId) ?? STYLISTS[0],
    [selectedStylistId]
  );

  const estimate = useMemo(
    () =>
      estimateChairBooking(
        selectedService,
        selectedAddonIds,
        selectedStylist
      ),
    [selectedService, selectedAddonIds, selectedStylist]
  );

  function handleCategoryChange(category: ServiceCategory) {
    setActiveCategory(category);
    const firstInCat = SALON_SERVICES.find((s) => s.category === category);
    if (firstInCat) {
      setSelectedServiceId(firstInCat.id);
    }
  }

  function toggleAddon(id: string) {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  const funnelHref = `/funnel?service=${encodeURIComponent(selectedService.funnelValue)}&stylist=${encodeURIComponent(selectedStylist.id)}`;

  return (
    <section
      id="services"
      className="relative border-t border-travertine-deep bg-travertine py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="grid gap-6 border-b border-espresso/14 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center overflow-hidden rounded-[2px] text-[12px] font-medium tracking-[0.04em]">
              <span className="bg-espresso px-2 py-1 font-mono text-[12px] text-parchment">
                03
              </span>
              <span className="bg-parchment/80 px-2.5 py-1 text-espresso">
                Service menu
              </span>
            </div>
            <h2 className="mt-5 text-balance text-[clamp(2rem,4.4vw,3.4rem)] font-medium leading-[1.06] tracking-[-0.03em] text-espresso">
              One menu for{" "}
              <span className="font-serif text-[1.08em] font-normal italic text-bronze-hover">
                every head of hair.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-espresso/75 sm:text-[15px] lg:col-span-5 lg:justify-self-end">
            Prices start from the time your service takes. Your stylist confirms
            the final price at consultation, before a single snip.
          </p>
        </div>

        {/* Builder Grid */}
        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left 7 Columns: Tabs, Services, Add-ons, Stylists */}
          <div className="space-y-10 lg:col-span-7">
            {/* Step 1: Category Tabs */}
            <div>
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-[12px] uppercase tracking-[0.16em] text-muted-ink">
                  1 · Choose Category
                </span>
                <span className="font-mono text-[12px] text-bronze">
                  {servicesInCategory.length} options
                </span>
              </div>

              <div
                role="tablist"
                aria-label="Service categories"
                className="flex flex-wrap gap-2"
              >
                {SALON_CATEGORIES.map((category) => {
                  const isActive = category === activeCategory;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleCategoryChange(category)}
                      className={`relative rounded-[4px] px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze ${
                        isActive
                          ? "text-parchment"
                          : "border border-line bg-pure text-ink/80 hover:border-espresso/40 hover:text-espresso"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="menu-category-pill"
                          transition={
                            prefersReduced
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 380, damping: 32 }
                          }
                          className="absolute inset-0 rounded-[4px] bg-espresso"
                        />
                      )}
                      <span className="relative z-10">{category}</span>
                    </button>
                  );
                })}
              </div>

              {/* Selectable Menu Rows */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory}
                  initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: prefersReduced ? 0 : 0.22 }}
                  className="mt-5 divide-y divide-line overflow-hidden rounded-[4px] border border-line bg-pure"
                >
                  {servicesInCategory.map((service) => {
                    const isSelected = service.id === selectedService.id;
                    return (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => setSelectedServiceId(service.id)}
                        aria-pressed={isSelected}
                        className={`group flex w-full items-start gap-4 p-5 text-left transition-colors sm:items-center sm:p-6 ${
                          isSelected
                            ? "bg-bronze-soft/65"
                            : "bg-pure hover:bg-stone/70"
                        }`}
                      >
                        {/* Thumbnail */}
                        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-[3px] border border-line bg-stone sm:h-[72px] sm:w-[72px]">
                          <img
                            src={service.image}
                            alt={service.title}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>

                        {/* Copy */}
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-base font-semibold text-espresso">
                              {service.title}
                            </span>
                            {service.popular && (
                              <span className="inline-flex items-center gap-1 rounded-[3px] bg-espresso px-2 py-0.5 font-mono text-[12px] uppercase tracking-[0.12em] text-bronze-light">
                                <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                                Popular
                              </span>
                            )}
                          </div>
                          <p className="mt-1.5 text-sm leading-relaxed text-muted-ink">
                            {service.description}
                          </p>
                          <div className="mt-2.5 flex items-center gap-4 font-mono text-[12px] text-muted-ink tabular-nums">
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3.5 w-3.5 text-bronze" aria-hidden="true" />
                              {service.durationMin} min
                            </span>
                            <span className="font-semibold text-espresso">
                              from ${service.priceUsd}
                            </span>
                          </div>
                        </div>

                        {/* Selection Circle */}
                        <span
                          aria-hidden="true"
                          className={`mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors sm:mt-0 ${
                            isSelected
                              ? "border-espresso bg-espresso text-parchment"
                              : "border-line-strong bg-pure text-transparent group-hover:border-bronze"
                          }`}
                        >
                          <Check className="h-3.5 w-3.5" />
                        </span>
                      </button>
                    );
                  })}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Step 2: Interactive Add-On Checkboxes */}
            <div>
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-[12px] uppercase tracking-[0.16em] text-muted-ink">
                  2 · Layer Chair Rituals (Optional)
                </span>
                <span className="font-mono text-[12px] text-muted-ink">
                  {selectedAddonIds.length} added
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {SALON_ADDONS.map((addon) => {
                  const checked = selectedAddonIds.includes(addon.id);
                  return (
                    <label
                      key={addon.id}
                      className={`flex cursor-pointer flex-col justify-between rounded-[4px] border p-4 transition-colors ${
                        checked
                          ? "border-espresso bg-bronze-soft/75"
                          : "border-line bg-pure hover:border-line-strong"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleAddon(addon.id)}
                        className="sr-only"
                      />
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-sm font-semibold leading-snug text-espresso">
                            {addon.title}
                          </span>
                          <span
                            aria-hidden="true"
                            className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[3px] border transition-colors ${
                              checked
                                ? "border-espresso bg-espresso text-parchment"
                                : "border-line-strong bg-pure text-muted-ink"
                            }`}
                          >
                            {checked ? (
                              <Check className="h-3 w-3" />
                            ) : (
                              <Plus className="h-3 w-3" />
                            )}
                          </span>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-muted-ink">
                          {addon.description}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-line/70 pt-2.5 font-mono text-[12px] tabular-nums">
                        <span className="font-semibold text-espresso">
                          +${addon.priceUsd}
                        </span>
                        <span className="text-muted-ink">
                          +{addon.durationMin} min
                        </span>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Senior Stylist Selector Pills */}
            <div>
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-[12px] uppercase tracking-[0.16em] text-muted-ink">
                  3 · Select Stylist Tier
                </span>
                <span className="font-mono text-[12px] text-bronze">
                  {selectedStylist.tierLabel}
                </span>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                {STYLISTS.map((stylist) => {
                  const isActive = stylist.id === selectedStylist.id;
                  return (
                    <button
                      key={stylist.id}
                      type="button"
                      onClick={() => setSelectedStylistId(stylist.id)}
                      aria-pressed={isActive}
                      className={`flex items-center gap-3.5 rounded-[4px] border p-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze ${
                        isActive
                          ? "border-espresso bg-espresso text-parchment"
                          : "border-line bg-pure text-ink hover:border-espresso/40"
                      }`}
                    >
                      <img
                        src={stylist.portrait}
                        alt={stylist.name}
                        className="h-11 w-11 shrink-0 rounded-[3px] object-cover object-top"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold">
                          {stylist.name}
                        </p>
                        <p
                          className={`truncate text-xs ${
                            isActive ? "text-bronze-light" : "text-muted-ink"
                          }`}
                        >
                          {stylist.role}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 font-mono text-[12px] uppercase tracking-[0.1em] ${
                          isActive ? "text-parchment/80" : "text-muted-ink"
                        }`}
                      >
                        {stylist.multiplier === 1
                          ? "Base"
                          : `+${Math.round((stylist.multiplier - 1) * 100)}%`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right 5 Columns: Sticky Espresso Live Estimate Card */}
          <aside className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="marlowe-grid-dark overflow-hidden rounded-[4px] border border-espresso bg-espresso p-6 text-parchment shadow-[0_24px_60px_rgba(30,26,22,0.18)] sm:p-8">
              <div className="flex items-center justify-between border-b border-parchment/14 pb-4">
                <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-bronze-light">
                  Estimated Chair Plan
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-[3px] border border-parchment/15 bg-espresso-elevated px-2.5 py-1 font-mono text-[12px] text-parchment tabular-nums">
                  <CalendarClock className="h-3.5 w-3.5 text-bronze-light" aria-hidden="true" />
                  {estimate.durationLabel}
                </span>
              </div>

              {/* Big Live Total */}
              <div className="mt-6 flex items-baseline justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-muted-inverse">
                    Estimated Total
                  </p>
                  <p
                    data-testid="menu-estimated-total"
                    className="mt-1 font-sans text-5xl font-semibold tracking-[-0.03em] text-parchment sm:text-[3.4rem]"
                  >
                    <AnimatedCurrency
                      value={estimate.totalPrice}
                      reduced={prefersReduced}
                    />
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-[12px] uppercase tracking-[0.14em] text-muted-inverse">
                    Hold Deposit
                  </p>
                  <p className="mt-1 font-mono text-lg font-medium text-bronze-light tabular-nums">
                    ${estimate.depositUsd}
                  </p>
                </div>
              </div>

              {/* Breakdown Rows */}
              <div className="mt-7 space-y-3 border-t border-parchment/12 pt-5 text-sm">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-medium text-parchment">
                      {selectedService.title}
                    </p>
                    <p className="font-mono text-[12px] text-muted-inverse tabular-nums">
                      {selectedService.category} · {selectedService.durationMin} min
                    </p>
                  </div>
                  <span className="font-mono text-parchment tabular-nums">
                    ${estimate.basePrice}
                  </span>
                </div>

                {estimate.stylistAdjustment > 0 && (
                  <div className="flex items-center justify-between gap-4 text-muted-inverse">
                    <span>
                      {selectedStylist.shortName} · {selectedStylist.tierLabel}
                    </span>
                    <span className="font-mono tabular-nums">
                      +${estimate.stylistAdjustment}
                    </span>
                  </div>
                )}

                {estimate.addonsSelected.map((addon) => (
                  <div
                    key={addon.id}
                    className="flex items-center justify-between gap-4 text-bronze-soft"
                  >
                    <span>
                      {addon.title}{" "}
                      <span className="font-mono text-[12px] text-muted-inverse">
                        (+{addon.durationMin}m)
                      </span>
                    </span>
                    <span className="font-mono tabular-nums">
                      +${addon.priceUsd}
                    </span>
                  </div>
                ))}
              </div>

              {/* Stylist Preview Strip */}
              <div className="mt-6 flex items-center gap-3 rounded-[4px] border border-parchment/12 bg-espresso-elevated/80 p-3">
                <img
                  src={selectedStylist.portrait}
                  alt={selectedStylist.name}
                  className="h-10 w-10 rounded-[3px] object-cover object-top"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-parchment">
                    With {selectedStylist.name}
                  </p>
                  <p className="truncate text-[12px] text-muted-inverse">
                    {selectedStylist.availability}
                  </p>
                </div>
              </div>

              {/* Primary CTA */}
              <div className="mt-6">
                <ScrollcraftMagnet className="w-full">
                  <Link
                    href={funnelHref}
                    data-testid="menu-reserve-cta"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-[4px] bg-pure px-6 py-4 text-sm font-semibold text-espresso transition-colors hover:bg-bronze-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze-light"
                  >
                    Reserve This Chair
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </ScrollcraftMagnet>
              </div>

              <p className="mt-4 text-center text-[12px] leading-relaxed text-muted-inverse">
                25% deposit applied to your final bill · Free SMS reschedule up
                to 24 hrs prior. Formula card saved for life.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
