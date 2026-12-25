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
import {
  StepHeading,
  StepPrompt,
  focusFirstInvalid,
  useStepGuide,
} from "@/components/funnel/step-guide";
import { NextSteps } from "@/components/crm/next-steps";
import type { CalendarEvent } from "@/components/crm/types";
import {
  HoneypotField,
  clearFunnelDraft,
  fetchLiveBusyEvents,
  generateUpcomingSlots,
  isHoneypotTripped,
  loadFunnelDraft,
  readBusyEvents,
  saveFunnelDraft,
  subscribeBusyEvents,
  useFunnelCurrency,
  type CalendarInviteInput,
  type SlotOption,
} from "@/components/crm/funnel";
import { CRM_LOOK } from "@/components/funnel/crm-dashboard";
import {
  FUNNEL_SERVICE_OPTIONS,
  FUNNEL_STYLIST_OPTIONS,
  FUNNEL_TEXTURE_OPTIONS,
  FUNNEL_TIMELINE_OPTIONS,
  SALON_SERVICES,
  buildSmsPreview,
  scoreSalonLead,
  type CrmLead,
} from "@/lib/marlowe-data";

export interface BookedSlotInput {
  label: string;
  start?: string;
  end?: string;
  resource?: string;
}

interface FunnelFlowProps {
  initialService?: string;
  initialStylist?: string;
  onLeadSubmitted: (lead: CrmLead) => void;
  onSlotBooked: (
    leadId: string,
    slot: string | BookedSlotInput,
    smsText: string,
  ) => void;
  onOpenCrm: (leadId?: string) => void;
}

interface SalonDraft {
  step: number;
  serviceValue: string;
  textureValue: string;
  addGlossToner: boolean;
  stylistValue: string;
  timelineValue: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

const DRAFT_KEY = `${CRM_LOOK.storageKey}:funnel-draft`;
const SLOT_TIMES = ["10:00 AM", "11:30 AM", "2:30 PM", "4:00 PM"] as const;

function parseDurationMinutes(label: string): number {
  const hr = label.match(/(\d+)\s*hr/i);
  const min = label.match(/(\d+)\s*min/i);
  const total = (hr ? Number(hr[1]) * 60 : 0) + (min ? Number(min[1]) : 0);
  return total > 0 ? total : 60;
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
  if (
    menuMatch &&
    FUNNEL_SERVICE_OPTIONS.some((opt) => opt.value === menuMatch.funnelValue)
  ) {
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
  const { formatMoney } = useFunnelCurrency(CRM_LOOK.storageKey, "USD");

  const guide = useStepGuide();
  const { pick } = guide;
  const [step, setStep] = useState(0);
  const [serviceValue, setServiceValue] = useState(() =>
    resolveInitialService(initialService),
  );
  const [textureValue, setTextureValue] = useState<string>(
    FUNNEL_TEXTURE_OPTIONS[1].value,
  );
  const [addGlossToner, setAddGlossToner] = useState(false);
  const [stylistValue, setStylistValue] = useState(() =>
    resolveInitialStylist(initialStylist),
  );
  const [timelineValue, setTimelineValue] = useState<string>(
    FUNNEL_TIMELINE_OPTIONS[0].value,
  );

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState("");
  const [draftRestored, setDraftRestored] = useState(false);
  const [draftChecked, setDraftChecked] = useState(false);

  const [submittedLeadId, setSubmittedLeadId] = useState<string | null>(null);
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const [busyEvents, setBusyEvents] = useState<CalendarEvent[]>([]);

  useEffect(() => {
    setMounted(true);
    const draft = loadFunnelDraft<SalonDraft>(DRAFT_KEY);
    if (draft && typeof draft === "object") {
      if (typeof draft.step === "number" && draft.step >= 0 && draft.step <= 3) {
        setStep(draft.step);
      }
      if (draft.serviceValue) {
        setServiceValue(draft.serviceValue);
        pick("service");
      }
      if (draft.textureValue) {
        setTextureValue(draft.textureValue);
        pick("texture");
      }
      if (typeof draft.addGlossToner === "boolean") {
        setAddGlossToner(draft.addGlossToner);
      }
      if (draft.stylistValue) {
        setStylistValue(draft.stylistValue);
        pick("stylist");
      }
      if (draft.timelineValue) {
        setTimelineValue(draft.timelineValue);
        pick("timeline");
      }
      if (typeof draft.firstName === "string") setFirstName(draft.firstName);
      if (typeof draft.lastName === "string") setLastName(draft.lastName);
      if (typeof draft.email === "string") setEmail(draft.email);
      if (typeof draft.phone === "string") setPhone(draft.phone);
      const hasProgress =
        draft.step > 0 ||
        Boolean(draft.firstName) ||
        Boolean(draft.email) ||
        Boolean(draft.phone);
      if (hasProgress) setDraftRestored(true);
    }
    setDraftChecked(true);
  }, [pick]);

  useEffect(() => {
    if (!draftChecked || submittedLeadId) return;
    const hasData =
      step > 0 ||
      Boolean(firstName.trim()) ||
      Boolean(lastName.trim()) ||
      Boolean(email.trim()) ||
      Boolean(phone.trim()) ||
      addGlossToner;
    if (!hasData) return;
    saveFunnelDraft<SalonDraft>(DRAFT_KEY, {
      step,
      serviceValue,
      textureValue,
      addGlossToner,
      stylistValue,
      timelineValue,
      firstName,
      lastName,
      email,
      phone,
    });
  }, [
    draftChecked,
    submittedLeadId,
    step,
    serviceValue,
    textureValue,
    addGlossToner,
    stylistValue,
    timelineValue,
    firstName,
    lastName,
    email,
    phone,
  ]);

  useEffect(() => {
    let active = true;
    const refresh = () => {
      const localEvents = readBusyEvents(CRM_LOOK.storageKey);
      setBusyEvents(localEvents);
      void fetchLiveBusyEvents(CRM_LOOK.basePath).then((liveEvents) => {
        if (!active || liveEvents.length === 0) return;
        const seen = new Set(localEvents.map((e) => e.id));
        setBusyEvents([
          ...localEvents,
          ...liveEvents.filter((e) => !seen.has(e.id)),
        ]);
      });
    };
    refresh();
    const unsubscribe = subscribeBusyEvents(CRM_LOOK.storageKey, refresh);
    return () => {
      active = false;
      unsubscribe();
    };
  }, [submittedLeadId]);

  useEffect(() => {
    if (initialService) {
      setServiceValue(resolveInitialService(initialService));
      if (
        FUNNEL_SERVICE_OPTIONS.some((o) => o.value === initialService) ||
        SALON_SERVICES.some((s) => s.id === initialService)
      ) {
        pick("service");
      }
    }
  }, [initialService, pick]);

  useEffect(() => {
    if (initialStylist) {
      setStylistValue(resolveInitialStylist(initialStylist));
      if (FUNNEL_STYLIST_OPTIONS.some((o) => o.value === initialStylist)) {
        pick("stylist");
      }
    }
  }, [initialStylist, pick]);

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
    [serviceValue, textureValue, stylistValue, timelineValue, addGlossToner],
  );

  const selectedServiceOption = useMemo(
    () =>
      FUNNEL_SERVICE_OPTIONS.find((opt) => opt.value === serviceValue) ??
      FUNNEL_SERVICE_OPTIONS[0],
    [serviceValue],
  );

  const selectedTextureOption = useMemo(
    () =>
      FUNNEL_TEXTURE_OPTIONS.find((opt) => opt.value === textureValue) ??
      FUNNEL_TEXTURE_OPTIONS[0],
    [textureValue],
  );

  const stylistFirstName = scoreResult.recommendedStylistName.split(" ")[0];

  const availableSlots = useMemo<SlotOption[]>(() => {
    if (!mounted) return [];
    const groups = generateUpcomingSlots({
      days: 3,
      includeWeekends: true,
      times: SLOT_TIMES,
      durationMinutes: parseDurationMinutes(scoreResult.durationLabel),
      resource: scoreResult.recommendedStylistName,
      busyEvents,
    });
    return groups.flatMap((g) => g.slots.slice(0, 2));
  }, [mounted, scoreResult.durationLabel, scoreResult.recommendedStylistName, busyEvents]);

  const selectedSlot = useMemo(
    () => availableSlots.find((slot) => slot.id === selectedSlotId),
    [availableSlots, selectedSlotId],
  );

  const slotLabel = selectedSlot?.label;

  const calendarInvite = useMemo<CalendarInviteInput | null>(() => {
    if (!selectedSlot) return null;
    return {
      title: `Marlowe Studio — ${selectedServiceOption.label} with ${scoreResult.recommendedStylistName}`,
      start: selectedSlot.start,
      end: selectedSlot.end,
      description: `Chair consultation & service (${scoreResult.durationLabel}). Texture note: ${selectedTextureOption.label}.`,
      location: "Marlowe Studio",
      organizerName: "Marlowe Studio",
      attendeeName: `${firstName.trim()} ${lastName.trim()}`.trim() || undefined,
      attendeeEmail: email.trim() || undefined,
      uid: submittedLeadId ? `marlowe-${submittedLeadId}` : undefined,
    };
  }, [
    selectedSlot,
    selectedServiceOption.label,
    scoreResult.recommendedStylistName,
    scoreResult.durationLabel,
    selectedTextureOption.label,
    firstName,
    lastName,
    email,
    submittedLeadId,
  ]);

  const smsText = useMemo(
    () =>
      buildSmsPreview(
        firstName || "Elena",
        stylistFirstName,
        slotLabel,
      ),
    [firstName, stylistFirstName, slotLabel],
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
        "Please add your first name, a valid email, and mobile number (or click Prefill sample client).",
      );
      focusFirstInvalid(event.currentTarget);
      return;
    }

    setError("");
    const leadId = `live-${Date.now()}`;
    clearFunnelDraft(DRAFT_KEY);
    setDraftRestored(false);

    if (isHoneypotTripped(honeypot)) {
      setSubmittedLeadId(leadId);
      return;
    }

    const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();
    const initialSms = buildSmsPreview(
      firstName.trim(),
      stylistFirstName,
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
    const chosen = availableSlots.find((s) => s.id === slotId);
    if (!chosen || chosen.busy || !submittedLeadId) return;
    setSelectedSlotId(slotId);
    const bookedSms = buildSmsPreview(
      firstName.trim() || "there",
      stylistFirstName,
      chosen.label,
    );
    onSlotBooked(
      submittedLeadId,
      {
        label: chosen.label,
        start: chosen.start,
        end: chosen.end,
        resource: chosen.resource ?? scoreResult.recommendedStylistName,
      },
      bookedSms,
    );
  }

  const invalid = {
    name: Boolean(error) && !firstName.trim(),
    email: Boolean(error) && !email.trim().includes("@"),
    phone: Boolean(error) && !phone.trim(),
  };

  function handleReset() {
    clearFunnelDraft(DRAFT_KEY);
    setDraftRestored(false);
    setSubmittedLeadId(null);
    setSelectedSlotId(null);
    setFirstName("");
    setLastName("");
    setEmail("");
    setPhone("");
    setHoneypot("");
    setStep(0);
    setError("");
    setAddGlossToner(false);
    guide.reset();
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
              <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-espresso px-3 py-1 text-[12px] font-semibold text-bronze-soft">
                <CheckCircle2
                  className="h-3.5 w-3.5 text-bronze-hover"
                  aria-hidden="true"
                />
                Sent to the CRM
              </span>
            </div>

            <StepHeading ready={guide.ready} className="mt-5 font-serif text-4xl leading-[1.08] text-espresso sm:text-5xl">
              Your chair is matched, {firstName.trim()}.
            </StepHeading>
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
                <p className="text-[12px] text-muted-ink">Est. Total</p>
                <p className="mt-1 font-serif text-2xl text-espresso tabular-nums">
                  {formatMoney(scoreResult.estimatedValueUsd)}
                </p>
              </div>
              <div className="rounded-lg border border-bronze/35 bg-parchment p-3.5">
                <p className="text-[12px] text-bronze-hover">Chair Time</p>
                <p className="mt-1 font-serif text-2xl text-espresso tabular-nums">
                  {scoreResult.durationLabel}
                </p>
              </div>
              <div className="rounded-lg border border-espresso/10 bg-parchment p-3.5">
                <p className="text-[12px] text-muted-ink">25% Deposit</p>
                <p className="mt-1 font-serif text-2xl text-espresso tabular-nums">
                  {formatMoney(scoreResult.depositUsd)}
                </p>
              </div>
              <div className="rounded-lg border border-espresso/10 bg-parchment p-3.5">
                <p className="text-[12px] text-muted-ink">Stylist</p>
                <p className="mt-1 font-serif text-2xl text-espresso">
                  {stylistFirstName}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-espresso/12 pt-5">
              <button
                type="button"
                onClick={() => onOpenCrm(submittedLeadId)}
                className="inline-flex items-center gap-2 rounded-[4px] bg-espresso px-6 py-3 text-sm font-semibold text-parchment transition-colors hover:bg-bronze-hover"
              >
                See it in the CRM →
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
          <div className="flex flex-col rounded-xl border border-line bg-pure p-6 sm:p-7 lg:col-span-5">
            <div className="flex items-center gap-2 text-bronze-hover">
              <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
              <span className="text-[12px] font-semibold ">
                Hold a Chair Slot
              </span>
            </div>
            <h3 className="mt-2 font-serif text-2xl text-espresso">
              {scoreResult.recommendedStylistName} · {scoreResult.durationLabel}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-ink">
              Choose the time that suits you. You can then see the booking land
              in the Salon CRM tab.
            </p>

            <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              {availableSlots.map((slot) => {
                const isSelected = selectedSlotId === slot.id;
                const isBusy = slot.busy;
                return (
                  <button
                    key={slot.id}
                    type="button"
                    disabled={isBusy}
                    aria-pressed={isSelected}
                    onClick={() => handleBookSlot(slot.id)}
                    className={`flex items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left transition-all ${
                      isBusy
                        ? "cursor-not-allowed border-line/60 bg-canvas/50 text-muted-ink opacity-65"
                        : isSelected
                          ? "border-bronze-light bg-bronze-hover text-parchment shadow-lg shadow-black/25"
                          : "border-line bg-canvas text-espresso hover:border-bronze-light/50 hover:bg-canvas"
                    }`}
                  >
                    <div>
                      <p className="text-sm font-semibold">
                        {slot.dayLabel} · {slot.timeLabel}
                      </p>
                      <p
                        className={`mt-0.5 text-xs ${
                          isSelected ? "text-parchment/85" : "text-muted-ink"
                        }`}
                      >
                        {isBusy
                          ? slot.busyReason || "Unavailable"
                          : `${slot.resource ?? scoreResult.recommendedStylistName}`}
                      </p>
                    </div>
                    <span
                      className={`inline-flex shrink-0 items-center rounded-[4px] px-2.5 py-1 text-[12px] font-semibold ${
                        isBusy
                          ? "bg-espresso/10 text-muted-ink"
                          : isSelected
                            ? "bg-parchment text-espresso"
                            : "bg-parchment/10 text-bronze-hover"
                      }`}
                    >
                      {isBusy ? "Booked" : isSelected ? "Held" : "Hold"}
                    </span>
                  </button>
                );
              })}
            </div>

            {selectedSlot && (
              <div className="mt-4 rounded-lg border border-bronze/45 bg-bronze-soft px-4 py-3 text-xs text-bronze-hover">
                Chair held for{" "}
                <strong className="text-espresso">{selectedSlot.label}</strong>.
              </div>
            )}
          </div>
        </div>

        <NextSteps
          {...CRM_LOOK}
          name={firstName}
          message={smsText}
          basePath={CRM_LOOK.basePath}
          recipientEmail={email.trim() || undefined}
          recipientPhone={phone.trim() || undefined}
          calendarInvite={calendarInvite}
          receipt={{
            title: "Chair consultation request",
            referenceId: submittedLeadId,
            summaryLines: [
              { label: "Service", value: selectedServiceOption.label },
              { label: "Stylist", value: scoreResult.recommendedStylistName },
              { label: "Chair time", value: scoreResult.durationLabel },
              {
                label: "Est. total",
                value: formatMoney(scoreResult.estimatedValueUsd),
              },
              ...(selectedSlot
                ? [{ label: "Chair slot", value: selectedSlot.label }]
                : []),
            ],
            footer: `25% deposit hold: ${formatMoney(scoreResult.depositUsd)}`,
          }}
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
      <div className="rounded-xl border border-line bg-pure p-6 shadow-2xl shadow-black/25 sm:p-8 lg:col-span-8">
        {/* Stepper Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
          <div className="flex items-center gap-2">
            {STEP_META.map((item, idx) => {
              const active = idx === step;
              const complete = idx < step;
              return (
                <button
                  key={item.id}
                  type="button" aria-current={active ? "step" : undefined}
                  onClick={() => {
                    if (idx <= step) setStep(idx);
                  }}
                  className={`inline-flex items-center gap-2 rounded-[4px] border px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "border-bronze bg-bronze-hover text-parchment"
                      : complete
                        ? "border-bronze-light/40 bg-bronze-soft text-bronze-hover hover:bg-bronze-soft"
                        : "border-line bg-canvas text-espresso"
                  }`}
                >
                  <span className="text-[12px]">0{idx + 1}</span>
                  <span className="hidden sm:inline">{item.label}</span>
                </button>
              );
            })}
          </div>
          <span className="text-[12px] text-muted-ink">
            Step {step + 1} of 4
          </span>
        </div>

        {draftRestored && (
          <div className="mt-4 flex items-center justify-between gap-3 rounded-md border border-bronze/30 bg-bronze-soft px-3.5 py-2 text-xs text-espresso">
            <span>Draft restored</span>
            <button
              type="button"
              onClick={handleReset}
              className="font-semibold text-bronze-hover underline underline-offset-2 hover:text-espresso"
            >
              Start over
            </button>
          </div>
        )}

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
              <p className="text-[12px] text-bronze-hover">
                01 · Service Category
              </p>
              <StepHeading ready={guide.ready} className="mt-2 font-serif text-3xl text-espresso sm:text-4xl">
                What brings you to the chair?
              </StepHeading>
              <div role="group" aria-label="Service" className="mt-6 grid gap-3 sm:grid-cols-2">
                {FUNNEL_SERVICE_OPTIONS.map((opt) => {
                  const selected = guide.picked("service") && serviceValue === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button" aria-pressed={selected}
                      onClick={() => { setServiceValue(opt.value); guide.pick("service"); }}
                      className={`group rounded-lg border p-4 text-left transition-all ${
                        selected
                          ? "border-bronze-light bg-bronze-soft shadow-lg shadow-black/20"
                          : "border-line bg-canvas hover:border-line hover:bg-canvas"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold text-espresso">
                          {opt.label}
                        </p>
                        <span
                          className={`mt-0.5 h-4 w-4 shrink-0 rounded-full border-2 transition-colors ${
                            selected
                              ? "border-bronze-light bg-bronze-light"
                              : "border-line group-hover:border-bronze-light/60"
                          }`}
                        />
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted-ink">
                        {opt.sublabel}
                      </p>
                      <p className="mt-3 text-[12px] text-bronze-hover">
                        From {formatMoney(opt.basePriceUsd ?? 0)} · {opt.baseMinutes} min base
                      </p>
                    </button>
                  );
                })}
              </div>

              <StepPrompt className="mt-5 text-bronze-hover">{guide.prompt}</StepPrompt>

              <div className="mt-7 flex justify-end">
                <button
                  type="button"
                  onClick={() => { if (guide.check({ service: "a service" })) setStep(1); }}
                  className="inline-flex items-center gap-2 rounded-[4px] bg-bronze-hover px-6 py-3 text-sm font-semibold text-parchment transition-colors hover:bg-bronze-hover"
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
              <p className="text-[12px] text-bronze-hover">
                02 · Hair Texture &amp; Colour History
              </p>
              <StepHeading ready={guide.ready} className="mt-2 font-serif text-3xl text-espresso sm:text-4xl">
                Tell us about your current canvas.
              </StepHeading>
              <div role="group" aria-label="Hair texture and history" className="mt-6 grid gap-3">
                {FUNNEL_TEXTURE_OPTIONS.map((opt) => {
                  const selected = guide.picked("texture") && textureValue === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button" aria-pressed={selected}
                      onClick={() => { setTextureValue(opt.value); guide.pick("texture"); }}
                      className={`flex items-center justify-between gap-4 rounded-lg border p-4 text-left transition-all ${
                        selected
                          ? "border-bronze-light bg-bronze-soft"
                          : "border-line bg-canvas hover:border-line"
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold text-espresso">
                          {opt.label}
                        </p>
                        <p className="mt-1 text-xs text-muted-ink">
                          {opt.sublabel}
                        </p>
                      </div>
                      <span
                        className={`h-4 w-4 shrink-0 rounded-full border-2 ${
                          selected
                            ? "border-bronze-light bg-bronze-light"
                            : "border-line"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <button
                type="button" aria-pressed={addGlossToner}
                onClick={() => setAddGlossToner((prev) => !prev)}
                className={`mt-4 flex w-full items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left transition-colors ${
                  addGlossToner
                    ? "border-bronze-light bg-travertine text-espresso"
                    : "border-dashed border-line bg-canvas text-espresso hover:border-bronze-light/50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`inline-flex h-5 w-5 items-center justify-center rounded-[3px] border ${
                      addGlossToner
                        ? "border-espresso bg-espresso text-parchment"
                        : "border-line"
                    }`}
                  >
                    {addGlossToner && (
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </span>
                  <div>
                    <p className="text-xs font-semibold">
                      Add High-Shine Gloss Toner
                    </p>
                    <p
                      className={`text-[12px] ${
                        addGlossToner ? "text-espresso/75" : "text-muted-ink"
                      }`}
                    >
                      Demi-permanent glass shine veil that cancels brassiness
                    </p>
                  </div>
                </div>
                <span
                  className={`text-xs font-semibold ${
                    addGlossToner ? "text-espresso" : "text-bronze-hover"
                  }`}
                >
                  +{formatMoney(55)} · 20m
                </span>
              </button>

              <StepPrompt className="mt-5 text-bronze-hover">{guide.prompt}</StepPrompt>

              <div className="mt-7 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setStep(0)}
                  className="rounded-[4px] border border-line px-5 py-2.5 text-xs font-semibold text-espresso hover:border-line hover:text-espresso"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => { if (guide.check({ texture: "your hair type" })) setStep(2); }}
                  className="inline-flex items-center gap-2 rounded-[4px] bg-bronze-hover px-6 py-3 text-sm font-semibold text-parchment transition-colors hover:bg-bronze-hover"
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
              <p className="text-[12px] text-bronze-hover">
                03 · Preferred Stylist &amp; Timing
              </p>
              <StepHeading ready={guide.ready} className="mt-2 font-serif text-3xl text-espresso sm:text-4xl">
                Who should shape your visit?
              </StepHeading>
              <div role="group" aria-label="Stylist" className="mt-6 grid gap-2.5">
                {FUNNEL_STYLIST_OPTIONS.map((opt) => {
                  const selected = guide.picked("stylist") && stylistValue === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button" aria-pressed={selected}
                      onClick={() => { setStylistValue(opt.value); guide.pick("stylist"); }}
                      className={`flex flex-wrap items-center justify-between gap-4 rounded-lg border p-3.5 text-left transition-all ${
                        selected
                          ? "border-bronze-light bg-bronze-soft"
                          : "border-line bg-canvas hover:border-line"
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold text-espresso">
                          {opt.label}
                        </p>
                        <p className="mt-0.5 text-xs text-muted-ink">
                          {opt.sublabel}
                        </p>
                      </div>
                      <span
                        className={`h-4 w-4 shrink-0 rounded-full border-2 ${
                          selected
                            ? "border-bronze-light bg-bronze-light"
                            : "border-line"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="mt-6">
                <p className="text-[12px] text-muted-ink">Ideal Visit Window</p>
                <div role="group" aria-label="Visit window" className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
                  {FUNNEL_TIMELINE_OPTIONS.map((opt) => {
                    const selected = guide.picked("timeline") && timelineValue === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button" aria-pressed={selected}
                        onClick={() => { setTimelineValue(opt.value); guide.pick("timeline"); }}
                        className={`rounded-lg border px-3.5 py-3 text-left transition-colors ${
                          selected
                            ? "border-travertine bg-travertine text-espresso"
                            : "border-line bg-canvas text-espresso hover:border-line"
                        }`}
                      >
                        <p className="text-xs font-semibold">{opt.label}</p>
                        <p
                          className={`mt-1 text-[12px] ${
                            selected ? "text-espresso/75" : "text-muted-ink"
                          }`}
                        >
                          {opt.sublabel}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <StepPrompt className="mt-5 text-bronze-hover">{guide.prompt}</StepPrompt>

              <div className="mt-7 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="rounded-[4px] border border-line px-5 py-2.5 text-xs font-semibold text-espresso hover:border-line hover:text-espresso"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => { if (guide.check({ stylist: "a stylist", timeline: "a visit window" })) setStep(3); }}
                  className="inline-flex items-center gap-2 rounded-[4px] bg-bronze-hover px-6 py-3 text-sm font-semibold text-parchment transition-colors hover:bg-bronze-hover"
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
                  <p className="text-[12px] text-bronze-hover">
                    04 · Client Details
                  </p>
                  <StepHeading ready={guide.ready} className="mt-2 font-serif text-3xl text-espresso sm:text-4xl">
                    Where should we send your chair match?
                  </StepHeading>
                </div>
                <button
                  type="button"
                  onClick={handlePrefillSample}
                  className="inline-flex items-center gap-1.5 rounded-[4px] border border-bronze-light/45 bg-bronze-soft px-4 py-2 text-xs font-semibold text-bronze-hover transition-colors hover:bg-travertine hover:text-espresso"
                >
                  <UserRound className="h-3.5 w-3.5" aria-hidden="true" />
                  Prefill sample client
                </button>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <HoneypotField value={honeypot} onChange={setHoneypot} />
                <div>
                  <label
                    htmlFor="marlowe-fn"
                    className="text-[12px] text-muted-ink"
                  >
                    First Name
                  </label>
                  <input
                    id="marlowe-fn"
 aria-invalid={invalid.name}
 aria-describedby={invalid.name ? "marlowe-error" : undefined}
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Hannah"
                    className="mt-1.5 w-full rounded-[4px] border border-muted-ink/60 bg-pure px-4 py-3 text-sm text-espresso placeholder:text-muted-ink outline-none transition-colors focus:border-espresso focus:ring-2 focus:ring-espresso/20 aria-invalid:border-red-700"
                  />
                </div>
                <div>
                  <label
                    htmlFor="marlowe-ln"
                    className="text-[12px] text-muted-ink"
                  >
                    Last Name
                  </label>
                  <input
                    id="marlowe-ln"
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Delacroix"
                    className="mt-1.5 w-full rounded-[4px] border border-muted-ink/60 bg-pure px-4 py-3 text-sm text-espresso placeholder:text-muted-ink outline-none transition-colors focus:border-espresso focus:ring-2 focus:ring-espresso/20 aria-invalid:border-red-700"
                  />
                </div>
                <div>
                  <label
                    htmlFor="marlowe-email"
                    className="text-[12px] text-muted-ink"
                  >
                    Email Address
                  </label>
                  <input
                    id="marlowe-email"
 aria-invalid={invalid.email}
 aria-describedby={invalid.email ? "marlowe-error" : undefined}
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="hannah.d@example.com"
                    className="mt-1.5 w-full rounded-[4px] border border-muted-ink/60 bg-pure px-4 py-3 text-sm text-espresso placeholder:text-muted-ink outline-none transition-colors focus:border-espresso focus:ring-2 focus:ring-espresso/20 aria-invalid:border-red-700"
                  />
                </div>
                <div>
                  <label
                    htmlFor="marlowe-phone"
                    className="text-[12px] text-muted-ink"
                  >
                    Mobile (SMS Preview)
                  </label>
                  <input
                    id="marlowe-phone"
 aria-invalid={invalid.phone}
 aria-describedby={invalid.phone ? "marlowe-error" : undefined}
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(718) 555-0194"
                    className="mt-1.5 w-full rounded-[4px] border border-muted-ink/60 bg-pure px-4 py-3 text-sm text-espresso placeholder:text-muted-ink outline-none transition-colors focus:border-espresso focus:ring-2 focus:ring-espresso/20 aria-invalid:border-red-700"
                  />
                </div>
              </div>

              {error && (
                <p id="marlowe-error" role="alert" className="mt-4 rounded-[4px] border border-bronze-light/50 bg-bronze-soft px-3.5 py-2.5 text-xs text-bronze-hover">
                  {error}
                </p>
              )}

              <p className="mt-4 flex items-center gap-2 text-[12px] text-muted-ink">
                <ShieldCheck
                  className="h-3.5 w-3.5 shrink-0 text-bronze-hover"
                  aria-hidden="true"
                />
                This is a demo. Sending it adds a sample lead to the Salon CRM
                tab in this browser.
              </p>

              <StepPrompt className="mt-5 text-bronze-hover">{guide.prompt}</StepPrompt>

              <div className="mt-7 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="rounded-[4px] border border-line px-5 py-2.5 text-xs font-semibold text-espresso hover:border-line hover:text-espresso"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-[4px] bg-travertine px-6 py-3 text-sm font-semibold text-espresso shadow-lg shadow-black/25 transition-colors hover:bg-parchment"
                >
                  See My Chair Match
                  <Scissors
                    className="h-4 w-4 text-bronze-hover"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>

      {/* Right Column: Live Duration, Price & Stylist Match Preview */}
      <aside className="flex flex-col gap-4 lg:col-span-4">
        <div className="rounded-xl border border-bronze/25 bg-travertine p-6 text-espresso shadow-xl shadow-black/15">
          <p className="text-[12px] font-semibold text-espresso/70">
            Your visit so far
          </p>

          <div className="mt-4 space-y-2.5 border-t border-espresso/12 pt-4 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="text-espresso/70">Service</span>
              <span className="text-right font-semibold text-espresso">
                {guide.picked("service") ? selectedServiceOption.label : "Not chosen yet"}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-espresso/70">Matched Stylist</span>
              <span className="font-semibold text-espresso">
                {guide.picked("stylist") ? scoreResult.recommendedStylistName : "Not chosen yet"}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-espresso/70">Estimated Time</span>
              <span className="font-semibold text-espresso tabular-nums">
                {guide.picked("service", "texture") ? scoreResult.durationLabel : "Not yet"}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-espresso/70">Estimated Total</span>
              <span className="font-semibold text-espresso tabular-nums">
                {guide.picked("service", "texture", "stylist") ? formatMoney(scoreResult.estimatedValueUsd) : "Not yet"}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-espresso/70">Deposit Hold (25%)</span>
              <span className="font-semibold text-espresso tabular-nums">
                {guide.picked("service", "texture", "stylist") ? formatMoney(scoreResult.depositUsd) : "Not yet"}
              </span>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-line bg-pure p-5">
          <div className="flex items-center gap-2 text-bronze-hover">
            <Clock3 className="h-4 w-4" aria-hidden="true" />
            <span className="text-[12px] font-semibold ">
              What Happens Next
            </span>
          </div>
          <ol className="mt-3 space-y-2.5 text-xs leading-relaxed text-muted-ink">
            <li>
              <strong className="text-espresso">1. Your card appears:</strong>{" "}
              It shows up in the CRM pipeline.
            </li>
            <li>
              <strong className="text-espresso">2. A text goes out:</strong> It
              has prep notes and a chair time to confirm.
            </li>
            <li>
              <strong className="text-espresso">3. Formula card saved:</strong>{" "}
              6-week rebook drip scheduled automatically post-visit.
            </li>
          </ol>
        </div>
      </aside>
    </div>
  );
}
