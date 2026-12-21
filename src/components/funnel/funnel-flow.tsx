"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  CalendarCheck2,
  Check,
  CheckCircle2,
  Clock3,
  RotateCcw,
  Scissors,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { AutomationTrace } from "@/components/funnel/automation-trace";
import {
  CHAIR_SLOTS,
  FUNNEL_SERVICE_OPTIONS,
  FUNNEL_STYLIST_OPTIONS,
  FUNNEL_TEXTURE_OPTIONS,
  FUNNEL_TIMELINE_OPTIONS,
  SALON_SERVICES,
  buildSmsPreview,
  buildWebhookPayload,
  scoreSalonLead,
  type CrmLead,
} from "@/lib/marlowe-data";

interface FunnelFlowProps {
  initialService?: string;
  initialStylist?: string;
  onLeadSubmitted: (lead: CrmLead) => void;
  onSlotBooked: (leadId: string, slotLabel: string, smsText: string) => void;
  onOpenCrm: (leadId?: string) => void;
}

const STEP_META = [
  { id: 0, label: "Service" },
  { id: 1, label: "Texture & History" },
  { id: 2, label: "Stylist & Timing" },
  { id: 3, label: "Contact" },
] as const;

function resolveInitialService(param?: string): string {
  if (!param) return FUNNEL_SERVICE_OPTIONS[1].value; // default Balayage & Dimensional Colour
  if (FUNNEL_SERVICE_OPTIONS.some((opt) => opt.value === param)) return param;
  const menuMatch = SALON_SERVICES.find((s) => s.id === param);
  if (menuMatch && FUNNEL_SERVICE_OPTIONS.some((opt) => opt.value === menuMatch.funnelValue)) {
    return menuMatch.funnelValue;
  }
  return FUNNEL_SERVICE_OPTIONS[1].value;
}

function resolveInitialStylist(param?: string): string {
  if (!param) return FUNNEL_STYLIST_OPTIONS[0].value;
  if (FUNNEL_STYLIST_OPTIONS.some((opt) => opt.value === param)) return param;
  return FUNNEL_STYLIST_OPTIONS[0].value;
}

export function FunnelFlow({
  initialService,
  initialStylist,
  onLeadSubmitted,
  onSlotBooked,
  onOpenCrm,
}: FunnelFlowProps) {
  const rawReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  const [step, setStep] = useState(0);
  const [serviceValue, setServiceValue] = useState(() =>
    resolveInitialService(initialService)
  );
  const [textureValue, setTextureValue] = useState<string>(
    FUNNEL_TEXTURE_OPTIONS[1].value
  );
  const [addGlossToner, setAddGlossToner] = useState(false);
  const [stylistValue, setStylistValue] = useState(() =>
    resolveInitialStylist(initialStylist)
  );
  const [timelineValue, setTimelineValue] = useState<string>(
    FUNNEL_TIMELINE_OPTIONS[0].value
  );

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const [submittedLeadId, setSubmittedLeadId] = useState<string | null>(null);
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (initialService) {
      setServiceValue(resolveInitialService(initialService));
    }
  }, [initialService]);

  useEffect(() => {
    if (initialStylist) {
      setStylistValue(resolveInitialStylist(initialStylist));
    }
  }, [initialStylist]);

  const reducedMotion = mounted && Boolean(rawReducedMotion);

  const scoreResult = useMemo(
    () =>
      scoreSalonLead({
        serviceValue,
        textureValue,
        stylistValue,
        timelineValue,
        addGlossToner,
      }),
    [serviceValue, textureValue, stylistValue, timelineValue, addGlossToner]
  );

  const selectedServiceOption = useMemo(
    () =>
      FUNNEL_SERVICE_OPTIONS.find((opt) => opt.value === serviceValue) ??
      FUNNEL_SERVICE_OPTIONS[0],
    [serviceValue]
  );

  const selectedTextureOption = useMemo(
    () =>
      FUNNEL_TEXTURE_OPTIONS.find((opt) => opt.value === textureValue) ??
      FUNNEL_TEXTURE_OPTIONS[0],
    [textureValue]
  );

  const stylistFirstName = scoreResult.recommendedStylistName.split(" ")[0];

  const selectedSlot = useMemo(
    () => CHAIR_SLOTS.find((slot) => slot.id === selectedSlotId),
    [selectedSlotId]
  );

  const slotLabel = selectedSlot
    ? `${selectedSlot.day} · ${selectedSlot.time} · ${selectedSlot.location}`
    : undefined;

  const smsText = useMemo(
    () =>
      buildSmsPreview(
        firstName || "Elena",
        stylistFirstName,
        scoreResult.score,
        slotLabel
      ),
    [firstName, stylistFirstName, scoreResult.score, slotLabel]
  );

  const webhookPayload = useMemo(
    () =>
      buildWebhookPayload({
        firstName: firstName || "Hannah",
        lastName: lastName || "Delacroix",
        phone: phone || "(718) 555-0194",
        email: email || "hannah.d@example.com",
        service: selectedServiceOption.label,
        texture: selectedTextureOption.label,
        stylist: stylistValue,
        timeline: timelineValue,
        slot: slotLabel,
        score: scoreResult,
      }),
    [
      firstName,
      lastName,
      phone,
      email,
      selectedServiceOption.label,
      selectedTextureOption.label,
      stylistValue,
      timelineValue,
      slotLabel,
      scoreResult,
    ]
  );

  function handlePrefillSample() {
    setFirstName("Hannah");
    setLastName("Delacroix");
    setEmail("hannah.d@example.com");
    setPhone("(718) 555-0194");
    setError("");
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!firstName.trim() || !email.trim().includes("@") || !phone.trim()) {
      setError(
        "Please add your first name, a valid email, and mobile number (or click Prefill sample client)."
      );
      return;
    }

    setError("");
    const leadId = `live-${Date.now()}`;
    const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();
    const initialSms = buildSmsPreview(
      firstName.trim(),
      stylistFirstName,
      scoreResult.score
    );

    const newLead: CrmLead = {
      id: leadId,
      name: fullName,
      phone: phone.trim(),
      email: email.trim(),
      channel: "Web Funnel",
      service: selectedServiceOption.label,
      stylist: scoreResult.recommendedStylistName,
      textureNote: selectedTextureOption.label,
      estimatedValueUsd: scoreResult.estimatedValueUsd,
      durationLabel: scoreResult.durationLabel,
      depositPaid: false,
      score: scoreResult.score,
      stage: "style-matched",
      slotLabel: "Awaiting chair selection",
      lastActivity: "Just now",
      isLiveSubmission: true,
      messages: [
        {
          id: `${leadId}-m1`,
          sender: "ai",
          text: initialSms,
          time: "Just now",
        },
      ],
    };

    onLeadSubmitted(newLead);
    setSubmittedLeadId(leadId);
  }

  function handleBookSlot(slotId: string) {
    setSelectedSlotId(slotId);
    const chosen = CHAIR_SLOTS.find((s) => s.id === slotId);
    if (!chosen || !submittedLeadId) return;
    const label = `${chosen.day} · ${chosen.time} · ${chosen.location}`;
    const bookedSms = buildSmsPreview(
      firstName.trim() || "there",
      stylistFirstName,
      scoreResult.score,
      label
    );
    onSlotBooked(submittedLeadId, label, bookedSms);
  }

  function handleReset() {
    setSubmittedLeadId(null);
    setSelectedSlotId(null);
    setStep(0);
    setError("");
  }

  /* ------------------------------------------------------------------------ */
  /*                              RESULT VIEW                                 */
  /* ------------------------------------------------------------------------ */

  if (submittedLeadId) {
    return (
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="space-y-6"
      >
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Personalized Chair & Duration Match Card */}
          <div className="rounded-xl border border-bronze/30 bg-travertine p-6 text-espresso shadow-2xl shadow-black/20 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-espresso px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-bronze-soft">
                <CheckCircle2
                  className="h-3.5 w-3.5 text-bronze-light"
                  aria-hidden="true"
                />
                Live Synced to GHL CRM
              </span>
              <span className="rounded-[4px] border border-espresso/15 bg-parchment px-3 py-1 font-mono text-[11px] font-semibold text-espresso">
                Match {scoreResult.score} / 99 · {scoreResult.tier}
              </span>
            </div>

            <h2 className="mt-5 font-serif text-4xl leading-[1.08] text-espresso sm:text-5xl">
              Your chair is matched, {firstName.trim()}.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-espresso/75">
              Matched with{" "}
              <strong className="text-espresso">
                {scoreResult.recommendedStylistName}
              </strong>{" "}
              for {selectedServiceOption.label} ({selectedTextureOption.label}).
              Recommended add-on:{" "}
              <strong className="text-espresso">
                {scoreResult.recommendedAddOn}
              </strong>
              .
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-lg border border-espresso/10 bg-parchment p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-ink">
                  Est. Total
                </p>
                <p className="mt-1 font-serif text-2xl text-espresso tabular-nums">
                  ${scoreResult.estimatedValueUsd}
                </p>
              </div>
              <div className="rounded-lg border border-bronze/35 bg-parchment p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-bronze">
                  Chair Time
                </p>
                <p className="mt-1 font-serif text-2xl text-espresso tabular-nums">
                  {scoreResult.durationLabel}
                </p>
              </div>
              <div className="rounded-lg border border-espresso/10 bg-parchment p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-ink">
                  25% Deposit
                </p>
                <p className="mt-1 font-serif text-2xl text-espresso tabular-nums">
                  ${scoreResult.depositUsd}
                </p>
              </div>
              <div className="rounded-lg border border-espresso/10 bg-parchment p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-ink">
                  Stylist
                </p>
                <p className="mt-1 font-serif text-2xl text-espresso">
                  {stylistFirstName}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-espresso/12 pt-5">
              <button
                type="button"
                onClick={() => onOpenCrm(submittedLeadId)}
                className="inline-flex items-center gap-2 rounded-[4px] bg-espresso px-6 py-3 text-sm font-semibold text-parchment transition-colors hover:bg-bronze"
              >
                Inspect in GHL CRM →
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-[4px] border border-espresso/20 bg-parchment px-4 py-3 text-xs font-semibold text-espresso transition-colors hover:bg-pure"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Start another inquiry
              </button>
            </div>
          </div>

          {/* Chair Slot Picker */}
          <div className="flex flex-col rounded-xl border border-parchment/12 bg-espresso-card p-6 sm:p-7 lg:col-span-5">
            <div className="flex items-center gap-2 text-bronze-light">
              <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em]">
                Hold a Chair Slot
              </span>
            </div>
            <h3 className="mt-2 font-serif text-2xl text-parchment">
              {scoreResult.recommendedStylistName} · {scoreResult.durationLabel}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-inverse">
              Picking a time promotes your card live from{" "}
              <span className="text-bronze-soft">Style Matched</span> to{" "}
              <span className="text-bronze-soft">Chair Booked</span> inside the
              Salon GHL CRM tab.
            </p>

            <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              {CHAIR_SLOTS.map((slot) => {
                const isSelected = selectedSlotId === slot.id;
                return (
                  <button
                    key={slot.id}
                    type="button"
                    onClick={() => handleBookSlot(slot.id)}
                    className={`flex items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left transition-all ${
                      isSelected
                        ? "border-bronze-light bg-bronze text-parchment shadow-lg shadow-black/25"
                        : "border-parchment/12 bg-parchment/[0.03] text-parchment hover:border-bronze-light/50 hover:bg-espresso-elevated"
                    }`}
                  >
                    <div>
                      <p className="text-sm font-semibold">
                        {slot.day} · {slot.time}
                      </p>
                      <p
                        className={`mt-0.5 text-xs ${
                          isSelected
                            ? "text-parchment/90"
                            : "text-muted-inverse"
                        }`}
                      >
                        {slot.location} Studio
                      </p>
                    </div>
                    <span
                      className={`inline-flex shrink-0 items-center rounded-[4px] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] ${
                        isSelected
                          ? "bg-parchment text-espresso"
                          : "bg-parchment/10 text-bronze-soft"
                      }`}
                    >
                      {isSelected ? "Held" : "Hold"}
                    </span>
                  </button>
                );
              })}
            </div>

            {selectedSlot && (
              <div className="mt-4 rounded-lg border border-bronze/45 bg-bronze/15 px-4 py-3 text-xs text-bronze-soft">
                Chair held for{" "}
                <strong className="text-parchment">
                  {selectedSlot.day} at {selectedSlot.time} ({selectedSlot.location})
                </strong>
                . Pipeline updated live in CRM!
              </div>
            )}
          </div>
        </div>

        {/* 4s Replayable Automation Trace */}
        <AutomationTrace
          payload={webhookPayload}
          smsText={smsText}
          clientName={`${firstName} ${lastName}`.trim() || "Client"}
          autoPlay
        />
      </motion.div>
    );
  }

  /* ------------------------------------------------------------------------ */
  /*                           4-STEP QUALIFIER VIEW                          */
  /* ------------------------------------------------------------------------ */

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Main Interactive Qualifier Card */}
      <div className="rounded-xl border border-parchment/12 bg-espresso-card/95 p-6 shadow-2xl shadow-black/25 sm:p-8 lg:col-span-8">
        {/* Stepper Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-parchment/10 pb-5">
          <div className="flex items-center gap-2">
            {STEP_META.map((item, idx) => {
              const active = idx === step;
              const complete = idx < step;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (idx <= step) setStep(idx);
                  }}
                  className={`inline-flex items-center gap-2 rounded-[4px] border px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "border-bronze bg-bronze text-parchment"
                      : complete
                        ? "border-bronze-light/40 bg-bronze/15 text-bronze-soft hover:bg-bronze/25"
                        : "border-parchment/10 bg-parchment/[0.03] text-parchment/45"
                  }`}
                >
                  <span className="font-mono text-[10px]">0{idx + 1}</span>
                  <span className="hidden sm:inline">{item.label}</span>
                </button>
              );
            })}
          </div>
          <span className="font-mono text-[11px] text-muted-inverse">
            Step {step + 1} of 4
          </span>
        </div>

        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div
              key="step-0"
              initial={reducedMotion ? false : { opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, x: -14 }}
              transition={{ duration: 0.25 }}
              className="mt-6"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-bronze-light">
                01 · Service Category
              </p>
              <h2 className="mt-2 font-serif text-3xl text-parchment sm:text-4xl">
                What brings you to the chair?
              </h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {FUNNEL_SERVICE_OPTIONS.map((opt) => {
                  const selected = serviceValue === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setServiceValue(opt.value)}
                      className={`group rounded-lg border p-4 text-left transition-all ${
                        selected
                          ? "border-bronze-light bg-bronze/20 shadow-lg shadow-black/20"
                          : "border-parchment/10 bg-parchment/[0.03] hover:border-parchment/25 hover:bg-parchment/[0.06]"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold text-parchment">
                          {opt.label}
                        </p>
                        <span
                          className={`mt-0.5 h-4 w-4 shrink-0 rounded-full border-2 transition-colors ${
                            selected
                              ? "border-bronze-light bg-bronze-light"
                              : "border-parchment/25 group-hover:border-bronze-light/60"
                          }`}
                        />
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted-inverse">
                        {opt.sublabel}
                      </p>
                      <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-bronze-soft">
                        From ${opt.basePriceUsd} · {opt.baseMinutes} min base
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-7 flex justify-end">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-2 rounded-[4px] bg-bronze px-6 py-3 text-sm font-semibold text-parchment transition-colors hover:bg-bronze-hover"
                >
                  Continue
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div
              key="step-1"
              initial={reducedMotion ? false : { opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, x: -14 }}
              transition={{ duration: 0.25 }}
              className="mt-6"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-bronze-light">
                02 · Hair Texture &amp; Colour History
              </p>
              <h2 className="mt-2 font-serif text-3xl text-parchment sm:text-4xl">
                Tell us about your current canvas.
              </h2>
              <div className="mt-6 grid gap-3">
                {FUNNEL_TEXTURE_OPTIONS.map((opt) => {
                  const selected = textureValue === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setTextureValue(opt.value)}
                      className={`flex items-center justify-between gap-4 rounded-lg border p-4 text-left transition-all ${
                        selected
                          ? "border-bronze-light bg-bronze/20"
                          : "border-parchment/10 bg-parchment/[0.03] hover:border-parchment/25"
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold text-parchment">
                          {opt.label}
                        </p>
                        <p className="mt-1 text-xs text-muted-inverse">
                          {opt.sublabel}
                        </p>
                      </div>
                      <span
                        className={`h-4 w-4 shrink-0 rounded-full border-2 ${
                          selected
                            ? "border-bronze-light bg-bronze-light"
                            : "border-parchment/25"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setAddGlossToner((prev) => !prev)}
                className={`mt-4 flex w-full items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left transition-colors ${
                  addGlossToner
                    ? "border-bronze-light bg-travertine text-espresso"
                    : "border-dashed border-parchment/20 bg-parchment/[0.02] text-parchment hover:border-bronze-light/50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`inline-flex h-5 w-5 items-center justify-center rounded-[3px] border ${
                      addGlossToner
                        ? "border-espresso bg-espresso text-parchment"
                        : "border-parchment/30"
                    }`}
                  >
                    {addGlossToner && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                  </span>
                  <div>
                    <p className="text-xs font-semibold">
                      Add High-Shine Gloss Toner
                    </p>
                    <p
                      className={`text-[11px] ${
                        addGlossToner ? "text-espresso/75" : "text-muted-inverse"
                      }`}
                    >
                      Demi-permanent glass shine veil that cancels brassiness
                    </p>
                  </div>
                </div>
                <span
                  className={`font-mono text-xs font-semibold ${
                    addGlossToner ? "text-espresso" : "text-bronze-soft"
                  }`}
                >
                  +$55 · 20m
                </span>
              </button>

              <div className="mt-7 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setStep(0)}
                  className="rounded-[4px] border border-parchment/15 px-5 py-2.5 text-xs font-semibold text-parchment/80 hover:border-parchment/35 hover:text-parchment"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-2 rounded-[4px] bg-bronze px-6 py-3 text-sm font-semibold text-parchment transition-colors hover:bg-bronze-hover"
                >
                  Continue
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step-2"
              initial={reducedMotion ? false : { opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, x: -14 }}
              transition={{ duration: 0.25 }}
              className="mt-6"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-bronze-light">
                03 · Preferred Stylist &amp; Timing
              </p>
              <h2 className="mt-2 font-serif text-3xl text-parchment sm:text-4xl">
                Who should shape your visit?
              </h2>
              <div className="mt-6 grid gap-2.5">
                {FUNNEL_STYLIST_OPTIONS.map((opt) => {
                  const selected = stylistValue === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setStylistValue(opt.value)}
                      className={`flex flex-wrap items-center justify-between gap-4 rounded-lg border p-3.5 text-left transition-all ${
                        selected
                          ? "border-bronze-light bg-bronze/20"
                          : "border-parchment/10 bg-parchment/[0.03] hover:border-parchment/25"
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold text-parchment">
                          {opt.label}
                        </p>
                        <p className="mt-0.5 text-xs text-muted-inverse">
                          {opt.sublabel}
                        </p>
                      </div>
                      <span
                        className={`h-4 w-4 shrink-0 rounded-full border-2 ${
                          selected
                            ? "border-bronze-light bg-bronze-light"
                            : "border-parchment/25"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="mt-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-inverse">
                  Ideal Visit Window
                </p>
                <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
                  {FUNNEL_TIMELINE_OPTIONS.map((opt) => {
                    const selected = timelineValue === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setTimelineValue(opt.value)}
                        className={`rounded-lg border px-3.5 py-3 text-left transition-colors ${
                          selected
                            ? "border-travertine bg-travertine text-espresso"
                            : "border-parchment/10 bg-parchment/[0.03] text-parchment hover:border-parchment/25"
                        }`}
                      >
                        <p className="text-xs font-semibold">{opt.label}</p>
                        <p
                          className={`mt-1 text-[11px] ${
                            selected
                              ? "text-espresso/75"
                              : "text-muted-inverse"
                          }`}
                        >
                          {opt.sublabel}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-7 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="rounded-[4px] border border-parchment/15 px-5 py-2.5 text-xs font-semibold text-parchment/80 hover:border-parchment/35 hover:text-parchment"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="inline-flex items-center gap-2 rounded-[4px] bg-bronze px-6 py-3 text-sm font-semibold text-parchment transition-colors hover:bg-bronze-hover"
                >
                  Final Step
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.form
              key="step-3"
              onSubmit={handleSubmit}
              initial={reducedMotion ? false : { opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, x: -14 }}
              transition={{ duration: 0.25 }}
              className="mt-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-bronze-light">
                    04 · Client Details
                  </p>
                  <h2 className="mt-2 font-serif text-3xl text-parchment sm:text-4xl">
                    Where should we send your chair match?
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={handlePrefillSample}
                  className="inline-flex items-center gap-1.5 rounded-[4px] border border-bronze-light/45 bg-bronze/15 px-4 py-2 text-xs font-semibold text-bronze-soft transition-colors hover:bg-travertine hover:text-espresso"
                >
                  <UserRound className="h-3.5 w-3.5" aria-hidden="true" />
                  Prefill sample client
                </button>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="marlowe-fn"
                    className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-inverse"
                  >
                    First Name
                  </label>
                  <input
                    id="marlowe-fn"
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Hannah"
                    className="mt-1.5 w-full rounded-[4px] border border-parchment/15 bg-espresso px-4 py-3 text-sm text-parchment placeholder:text-parchment/30 outline-none transition-colors focus:border-bronze-light"
                  />
                </div>
                <div>
                  <label
                    htmlFor="marlowe-ln"
                    className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-inverse"
                  >
                    Last Name
                  </label>
                  <input
                    id="marlowe-ln"
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Delacroix"
                    className="mt-1.5 w-full rounded-[4px] border border-parchment/15 bg-espresso px-4 py-3 text-sm text-parchment placeholder:text-parchment/30 outline-none transition-colors focus:border-bronze-light"
                  />
                </div>
                <div>
                  <label
                    htmlFor="marlowe-email"
                    className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-inverse"
                  >
                    Email Address
                  </label>
                  <input
                    id="marlowe-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="hannah.d@example.com"
                    className="mt-1.5 w-full rounded-[4px] border border-parchment/15 bg-espresso px-4 py-3 text-sm text-parchment placeholder:text-parchment/30 outline-none transition-colors focus:border-bronze-light"
                  />
                </div>
                <div>
                  <label
                    htmlFor="marlowe-phone"
                    className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-inverse"
                  >
                    Mobile (SMS Preview)
                  </label>
                  <input
                    id="marlowe-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(718) 555-0194"
                    className="mt-1.5 w-full rounded-[4px] border border-parchment/15 bg-espresso px-4 py-3 text-sm text-parchment placeholder:text-parchment/30 outline-none transition-colors focus:border-bronze-light"
                  />
                </div>
              </div>

              {error && (
                <p className="mt-4 rounded-[4px] border border-bronze-light/50 bg-bronze/15 px-3.5 py-2.5 text-xs text-bronze-soft">
                  {error}
                </p>
              )}

              <p className="mt-4 flex items-center gap-2 text-[11px] text-muted-inverse">
                <ShieldCheck
                  className="h-3.5 w-3.5 shrink-0 text-bronze-light"
                  aria-hidden="true"
                />
                Demo mode only — submitting adds a live card to the Salon GHL CRM tab in this browser.
              </p>

              <div className="mt-7 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="rounded-[4px] border border-parchment/15 px-5 py-2.5 text-xs font-semibold text-parchment/80 hover:border-parchment/35 hover:text-parchment"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-[4px] bg-travertine px-6 py-3 text-sm font-semibold text-espresso shadow-lg shadow-black/25 transition-colors hover:bg-parchment"
                >
                  See My Chair Match
                  <Scissors className="h-4 w-4 text-bronze" aria-hidden="true" />
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>

      {/* Right Column: Live Duration, Price & Stylist Match Preview */}
      <aside className="flex flex-col gap-4 lg:col-span-4">
        <div className="rounded-xl border border-bronze/25 bg-travertine p-6 text-espresso shadow-xl shadow-black/15">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-espresso/70">
              Live Chair Match
            </span>
            <span className="rounded-[4px] bg-espresso px-2.5 py-1 font-mono text-[10px] font-semibold text-bronze-soft">
              {scoreResult.tier}
            </span>
          </div>

          <div className="mt-4 flex items-baseline gap-2">
            <span className="font-serif text-5xl text-espresso tabular-nums">
              {scoreResult.score}
            </span>
            <span className="font-mono text-xs text-espresso/60">/ 99 score</span>
          </div>

          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-espresso/12">
            <div
              className="h-full rounded-full bg-bronze transition-all duration-300"
              style={{ width: `${scoreResult.score}%` }}
            />
          </div>

          <div className="mt-5 space-y-2.5 border-t border-espresso/12 pt-4 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="text-espresso/70">Service</span>
              <span className="text-right font-semibold text-espresso">
                {selectedServiceOption.label}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-espresso/70">Matched Stylist</span>
              <span className="font-semibold text-espresso">
                {scoreResult.recommendedStylistName}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-espresso/70">Estimated Time</span>
              <span className="font-mono font-semibold text-espresso tabular-nums">
                {scoreResult.durationLabel}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-espresso/70">Estimated Total</span>
              <span className="font-mono font-semibold text-bronze tabular-nums">
                ${scoreResult.estimatedValueUsd}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-espresso/70">Deposit Hold (25%)</span>
              <span className="font-mono font-semibold text-espresso tabular-nums">
                ${scoreResult.depositUsd}
              </span>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-parchment/10 bg-espresso-card p-5">
          <div className="flex items-center gap-2 text-bronze-light">
            <Clock3 className="h-4 w-4" aria-hidden="true" />
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em]">
              What Happens Next
            </span>
          </div>
          <ol className="mt-3 space-y-2.5 text-xs leading-relaxed text-muted-inverse">
            <li>
              <strong className="text-parchment">1. Instant CRM sync:</strong>{" "}
              Your card lands live in the Salon GHL Kanban pipeline.
            </li>
            <li>
              <strong className="text-parchment">2. 26-sec booking SMS:</strong>{" "}
              Automated colour-prep note + chair hold link fires.
            </li>
            <li>
              <strong className="text-parchment">3. Formula card saved:</strong>{" "}
              6-week rebook drip scheduled automatically post-visit.
            </li>
          </ol>
        </div>
      </aside>
    </div>
  );
}
