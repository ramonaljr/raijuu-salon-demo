"use client";

import { CrmShell } from "@/components/crm/crm-shell";
import { addNote, addRecord, day, moveDeal, uid } from "@/components/crm/store";
import type {
  CalendarEvent,
  CrmConfig,
  CrmProps,
  CrmStageConfig,
  SavedView,
} from "@/components/crm/types";
import {
  attributionValues,
  type UtmAttribution,
} from "@/components/crm/funnel";
import {
  CRM_INITIAL_LEADS,
  CRM_SIMULATED_LEADS,
  CRM_STAGES,
  type CrmLead,
} from "@/lib/marlowe-data";

export type FunnelLeadExtra = CrmLead & {
  bookedSlotStart?: string;
  bookedSlotEnd?: string;
  bookedResource?: string;
  attribution?: UtmAttribution;
  attributionSource?: string;
  attributionTags?: string[];
  tags?: string[];
};

const isColourService = (service: string) =>
  /balayage|colour|color|gloss|toner|highlight|blonde|dye/i.test(service);

const ODDS = [0.1, 0.35, 0.65, 0.85];
const STYLIST_NAMES = [...new Set(CRM_INITIAL_LEADS.map((l) => l.stylist))];
const SHORT_DAYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
const pad2 = (n: number) => String(n).padStart(2, "0");

/** Converts a duration label such as "2 hr 20 min" or "60 min" to minutes. */
function parseDurationMinutes(label: string): number {
  const hr = label.match(/(\d+)\s*hr/i);
  const min = label.match(/(\d+)\s*min/i);
  const total = (hr ? Number(hr[1]) * 60 : 0) + (min ? Number(min[1]) : 0);
  return total > 0 ? total : 60;
}

/** Resolves a seeded slot label like "Sat · 11:00 AM · Brooklyn" into an upcoming ISO datetime range. */
function nextChairRange(
  slotLabel: string,
  durationLabel: string,
): { start: string; end: string } | null {
  const text = slotLabel.toLowerCase();
  const timeMatch = text.match(/(\d{1,2}):(\d{2})\s*(am|pm)/i);
  const dayIdx = SHORT_DAYS.findIndex((d) => new RegExp(`\\b${d}\\b`).test(text));
  if (!timeMatch || dayIdx < 0) return null;
  const hour =
    (Number(timeMatch[1]) % 12) +
    (timeMatch[3].toLowerCase() === "pm" ? 12 : 0);
  const min = Number(timeMatch[2]);
  const start = new Date();
  const diff = (dayIdx - start.getDay() + 7) % 7;
  start.setDate(start.getDate() + (diff === 0 ? 7 : diff));
  start.setHours(hour, min, 0, 0);
  const end = new Date(
    start.getTime() + parseDurationMinutes(durationLabel) * 60_000,
  );
  const fmt = (d: Date) =>
    `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}T${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
  return { start: fmt(start), end: fmt(end) };
}

/** Evaluates patch test validity (> 180 days or missing triggers a warning). */
function patchTestStatus(raw: unknown): string {
  if (!raw || typeof raw !== "string" || !raw.trim()) {
    return "Missing — required before colour";
  }
  const dt = new Date(raw.includes("T") ? raw : `${raw}T12:00:00`);
  if (Number.isNaN(dt.getTime())) return "Invalid date";
  const daysAgo = Math.floor((Date.now() - dt.getTime()) / 86_400_000);
  if (daysAgo > 180) return `Expired (${daysAgo}d ago — > 180d)`;
  if (daysAgo >= 150) return `Due soon (${180 - daysAgo}d left)`;
  return `Valid (${180 - daysAgo}d left)`;
}

const STAGES: CrmStageConfig[] = [
  ...CRM_STAGES.map((s, i) => ({
    id: s.id,
    label: s.label,
    odds: ODDS[i] ?? 0.5,
    kind: "open" as const,
  })),
  { id: "completed", label: "Completed", odds: 1, kind: "won" },
  { id: "no-show-cancelled", label: "No-Show / Cancelled", odds: 0, kind: "lost" },
];

const INITIAL_EVENTS: Omit<CalendarEvent, "id">[] = CRM_INITIAL_LEADS.flatMap(
  (lead): Omit<CalendarEvent, "id">[] => {
    const range =
      lead.slotLabel === "Unscheduled"
        ? null
        : nextChairRange(lead.slotLabel, lead.durationLabel);
    if (!range) {
      if (lead.stage === "rebook-drip") {
        const due = day(9);
        return [
          {
            title: `${lead.name} — ${lead.service} (6-wk)`,
            start: `${due}T11:00`,
            end: `${due}T12:30`,
            dealId: lead.id,
            resource: lead.stylist,
            status: "tentative",
            notes: `${lead.durationLabel} · ${lead.textureNote}`,
          },
        ];
      }
      return [];
    }
    return [
      {
        title: `${lead.name} — ${lead.service}`,
        start: range.start,
        end: range.end,
        dealId: lead.id,
        resource: lead.stylist,
        status: lead.stage === "chair-booked" ? "confirmed" : "tentative",
        notes: `${lead.durationLabel} · ${lead.textureNote}`,
      },
    ];
  },
);

const SAVED_VIEWS: Omit<SavedView, "id">[] = [
  {
    scope: "deals",
    name: "Color Clients",
    mode: "table",
    filterLogic: "or",
    filters: [
      { field: "title", op: "contains", value: "balayage" },
      { field: "title", op: "contains", value: "colour" },
      { field: "title", op: "contains", value: "color" },
      { field: "title", op: "contains", value: "gloss" },
    ],
    sort: null,
    hidden: [],
  },
  {
    scope: "deals",
    name: "Unpaid Deposits",
    mode: "table",
    filters: [{ field: "deposit", op: "is", value: "false" }],
    sort: { field: "value", desc: true },
    hidden: [],
  },
  {
    scope: "rebookings",
    name: "Rebookings Due",
    mode: "table",
    filters: [{ field: "status", op: "is", value: "Due soon" }],
    sort: { field: "due", desc: false },
    hidden: [],
  },
];

const CONFIG: CrmConfig<CrmLead> = {
  basePath: "/salon-demo",
  brand: "Marlowe",
  greetingName: "Claire",
  person: "client",
  people: "clients",
  valueLabel: "Visit value",
  monthly: [
    18200, 19400, 21800, 23100, 22400, 25600, 27100, 24800, 26300, 28900, 31200,
    20400,
  ],
  monthlyTarget: 24000,
  stages: STAGES,
  calendarResource: {
    label: "Stylist",
    field: "owner",
    options: STYLIST_NAMES,
  },
  events: INITIAL_EVENTS,
  savedViews: SAVED_VIEWS,
  templates: [
    {
      name: "Hair Photo Request",
      channel: "sms",
      body: "Hi {name} — {sender} at {brand} here. Before your {interest} visit, could you reply with 2 photos of your current hair in daylight plus 1 inspo photo so {owner} can prep your formula?",
    },
    {
      name: "Patch Test Reminder",
      channel: "sms",
      body: "Hi {name}, quick reminder that a complimentary 48-hour patch test is required before colour services if it has been more than 180 days. Reply with a time to pop in.",
    },
    {
      name: "24h Chair Confirmation",
      channel: "sms",
      body: "Hi {name}, looking forward to seeing you tomorrow for {interest} with {owner}. Reply YES to confirm or R to reschedule free up to 24 hours before.",
    },
    {
      name: "6-Week Rebook",
      channel: "sms",
      body: "Hi {name}, you are coming up on week 6 since your {interest}. Ready to lock in your next chair with {owner} before weekend times fill up?",
    },
  ],
  dealActions: [
    {
      id: "complete-visit-rebook",
      label: "Complete Visit & Cycle Rebook",
      icon: "check",
      run: (deal, state) => {
        const today = day(0);
        const nextDue = day(42);
        let next = moveDeal(state, deal.id, "completed");

        const hasActiveFormula = next.records.some(
          (r) =>
            r.object === "formulas" &&
            r.dealId === deal.id &&
            r.values.status !== "Retired",
        );
        if (hasActiveFormula) {
          next = {
            ...next,
            records: next.records.map((r) =>
              r.object === "formulas" &&
              r.dealId === deal.id &&
              r.values.status !== "Retired"
                ? { ...r, values: { ...r.values, used: today } }
                : r,
            ),
          };
        }

        next = addRecord(
          next,
          {
            id: uid("rec"),
            object: "rebookings",
            dealId: deal.id,
            values: {
              name: deal.title || "Return visit",
              status: "Due soon",
              due: nextDue,
              weeks: 6,
              value: deal.value,
            },
          },
          { rules: false },
        );

        return addNote(
          next,
          deal.id,
          `Visit completed on ${today}.${hasActiveFormula ? " Updated Last used on active Color formula." : ""} Created next 6-week Rebooking due ${nextDue}.`,
        );
      },
    },
  ],
  theme: {
    bg: "#efe8de",
    card: "#fbf9f5",
    ink: "#1f1c19",
    muted: "#625a52",
    line: "#ddd3c6",
    a: ["#7a614a", "#ffffff"],
    b: ["#c3a88d", "#1f1c19"],
    dark: ["#1f1c19", "#f7f5f0"],
    hi: ["#e5d9ca", "#1f1c19"],
    chart: "#7a614a",
    radius: 3,
    pill: 3,
    headingFont: "var(--font-serif)",
  },
  steps: [
    {
      title: "The form is finished",
      detail: "The client picks a service and describes their hair.",
    },
    {
      title: "A stylist is matched",
      detail: "Texture, service and chair time point to the right person.",
    },
    {
      title: "A contact and a deal are created",
      detail: "The service, length and price stay on one card.",
    },
    {
      title: "A text goes out",
      detail: "It confirms the match and offers a chair time.",
    },
    {
      title: "The chair is booked",
      detail: "The deposit is noted and a rebooking reminder is set.",
    },
  ],
  asks: [
    {
      text: "Can I add a gloss?",
      reply: (d) =>
        `Yes. A gloss fits after ${d.title}. It adds about 25 minutes, and we will confirm the price first.`,
    },
    {
      text: "Do you work with 3C curls?",
      reply: (d) =>
        "Yes. Imani cuts curls dry, curl by curl. Would you like to be booked with her?",
    },
    {
      text: "Is Saturday at 11 free?",
      reply: (d) =>
        "Saturday at 11:00 AM is open. Reply YES and we will hold it.",
    },
  ],
  fields: [
    { id: "hair", label: "Hair notes", type: "text" },
    { id: "time", label: "Chair time", type: "text" },
    { id: "deposit", label: "Deposit paid", type: "yesno" },
    { id: "retailAddOns", label: "Retail add-ons", type: "money" },
    { id: "patch", label: "Patch test on", type: "date" },
    {
      id: "patchStatus",
      label: "Patch test status",
      type: "formula",
      computed: true,
      formula: (row) => patchTestStatus(row.patch),
    },
    { id: "allergies", label: "Allergies", type: "text" },
    { id: "drink", label: "Favorite drink", type: "text" },
  ],
  objects: [
    {
      id: "formulas",
      label: "Color formulas",
      single: "Color formula",
      fields: [
        { id: "name", label: "Formula", type: "text" },
        {
          id: "status",
          label: "Status",
          type: "choice",
          options: ["Testing", "Current", "Retired"],
        },
        { id: "mix", label: "Mix", type: "text" },
        {
          id: "developer",
          label: "Developer",
          type: "choice",
          options: ["10 vol", "20 vol", "30 vol"],
        },
        { id: "minutes", label: "Minutes", type: "number" },
        { id: "used", label: "Last used", type: "date" },
      ],
    },
    {
      id: "rebookings",
      label: "Rebookings",
      single: "Rebooking",
      fields: [
        { id: "name", label: "Service", type: "text" },
        {
          id: "status",
          label: "Status",
          type: "choice",
          options: ["Due soon", "Text sent", "Booked", "Lapsed"],
        },
        { id: "due", label: "Due", type: "date" },
        { id: "weeks", label: "Every how many weeks", type: "number" },
        { id: "value", label: "Visit value", type: "money" },
      ],
    },
  ],
  records: () => [
    {
      object: "formulas",
      person: "Elena Vance",
      values: {
        name: "Warm copper balayage",
        status: "Current",
        mix: "7.44 + 8.34, 1 to 1",
        developer: "20 vol",
        minutes: 35,
        used: day(-44),
      },
    },
    {
      object: "formulas",
      person: "Naomi Reyes",
      values: {
        name: "Formula 418, curl gloss",
        status: "Current",
        mix: "5N clear gloss, 1 to 2",
        developer: "10 vol",
        minutes: 20,
        used: day(-33),
      },
    },
    {
      object: "formulas",
      person: "Jules Park",
      values: {
        name: "Espresso gloss",
        status: "Testing",
        mix: "4.15 + 5.0, 1 to 1",
        developer: "10 vol",
        minutes: 25,
      },
    },
    {
      object: "rebookings",
      person: "Naomi Reyes",
      values: {
        name: "Curly dry sculpt",
        status: "Due soon",
        due: day(9),
        weeks: 6,
        value: 295,
      },
    },
    {
      object: "rebookings",
      person: "Marcus Hale",
      values: {
        name: "Crop and skin fade",
        status: "Text sent",
        due: day(21),
        weeks: 4,
        value: 215,
      },
    },
    {
      object: "rebookings",
      person: "Elena Vance",
      values: {
        name: "Gloss refresh",
        status: "Booked",
        due: day(48),
        weeks: 8,
        value: 180,
      },
    },
  ],
  companies: {
    fields: [
      { id: "rate", label: "Team rate", type: "text" },
      { id: "chairs", label: "Chairs per visit", type: "number" },
    ],
    records: () => [
      {
        name: "Petal & Vow Weddings",
        people: ["Elena Vance"],
        values: {
          status: "Partner",
          industry: "Weddings",
          rate: "15% off for bridal parties",
          chairs: 5,
        },
      },
      {
        name: "Studio North Photo",
        people: ["Naomi Reyes", "Jules Park"],
        values: {
          status: "Active",
          industry: "Photography",
          rate: "Shoot day rate",
          chairs: 2,
        },
      },
      {
        name: "The Marlowe Theatre",
        people: ["Marcus Hale"],
        values: {
          status: "Active",
          industry: "Theatre",
          rate: "Cast rate",
          chairs: 3,
        },
      },
      {
        name: "Atelier Rue",
        values: { status: "Prospect", industry: "Fashion" },
      },
    ],
  },
  rules: [
    {
      when: { type: "created" },
      if: { field: "value", op: "more", value: "300" },
      steps: [{ type: "task", title: "Ask {name} for hair photos", days: 0 }],
    },
    {
      when: { type: "created" },
      if: { field: "value", op: "more", value: "200" },
      steps: [
        {
          type: "check",
          filter: { field: "deposit", op: "is", value: "false" },
        },
        {
          type: "task",
          title: "Follow up on deposit for {name} ({value})",
          days: 0,
        },
      ],
    },
    {
      when: { type: "stage", stage: "chair-booked" },
      steps: [{ type: "task", title: "Set out color for {name}", days: 1 }],
    },
    {
      when: { type: "stage", stage: "rebook-drip" },
      steps: [
        {
          type: "message",
          text: "Hi {name}, it is nearly time for your next visit. Want the same chair again?",
        },
        { type: "wait", amount: 2, unit: "days" },
        {
          type: "check",
          filter: { field: "stage", op: "is", value: "rebook-drip" },
        },
        { type: "task", title: "Text {name} to rebook", days: 0 },
      ],
    },
    {
      when: {
        type: "dateDue",
        scope: "rebookings",
        dateField: "due",
        offsetDays: -7,
      },
      steps: [
        {
          type: "message",
          channel: "sms",
          text: "Hi {name}, your 6-week chair refresh ({interest}) is coming up in 7 days. Reply YES to lock in your favorite slot.",
        },
        {
          type: "task",
          title: "Send 6-week rebooking reminder to {name}",
          days: 0,
        },
      ],
    },
  ],
  toDeal: (lead) => ({
    id: lead.id,
    name: lead.name,
    email: lead.email,
    phone: lead.phone,
    title: lead.service,
    value: lead.estimatedValueUsd,
    score: lead.score,
    stage: lead.stage,
    owner: lead.stylist,
    source: lead.channel,
    age: lead.lastActivity,
    slot: lead.slotLabel === "Unscheduled" ? undefined : lead.slotLabel,
    live: lead.isLiveSubmission,
    tags: (lead as FunnelLeadExtra).tags,
    values: {
      hair: lead.textureNote,
      time: lead.durationLabel,
      deposit: lead.depositPaid,
    },
    messages: lead.messages.map((m) => ({
      id: m.id,
      role:
        m.sender === "client" ? "in" : m.sender === "studio" ? "out" : "auto",
      text: m.text,
      time: m.time,
    })),
  }),
  onFunnelLead: (rawLead, deal) => {
    const lead = rawLead as FunnelLeadExtra;
    const utmVals = attributionValues(lead.attribution);
    const values = {
      hair: lead.textureNote,
      time: lead.durationLabel,
      deposit: lead.depositPaid,
      ...Object.fromEntries(
        Object.entries(deal.values).filter(([k]) =>
          /^(utm_|gclid|fbclid|msclkid|ref|referrer)/.test(k),
        ),
      ),
      ...utmVals,
    };

    const hasSlot =
      Boolean(lead.slotLabel) &&
      lead.slotLabel !== "Unscheduled" &&
      lead.slotLabel !== "Awaiting chair selection";

    let event: (Omit<CalendarEvent, "id"> & { id?: string }) | undefined;
    if (hasSlot) {
      const range =
        lead.bookedSlotStart && lead.bookedSlotEnd
          ? { start: lead.bookedSlotStart, end: lead.bookedSlotEnd }
          : nextChairRange(lead.slotLabel, lead.durationLabel);
      if (range) {
        event = {
          id: `evt-funnel-${deal.id}`,
          title: `${lead.name} — ${lead.service}`,
          start: range.start,
          end: range.end,
          dealId: deal.id,
          resource: lead.bookedResource || lead.stylist,
          status: lead.stage === "chair-booked" ? "confirmed" : "tentative",
          notes: `${lead.durationLabel} · ${lead.textureNote}`,
        };
      }
    }

    const records: Array<{
      id?: string;
      object: string;
      values: Record<string, string | number | boolean | null>;
    }> = [];

    if (isColourService(lead.service)) {
      const mins = parseDurationMinutes(lead.durationLabel);
      records.push({
        id: `rec-funnel-formulas-${deal.id}-0`,
        object: "formulas",
        values: {
          name: `${lead.service} formula`,
          status: "Testing",
          mix: lead.textureNote,
          developer: "20 vol",
          minutes: mins >= 120 ? 35 : 20,
        },
      });
    }

    records.push({
      id: `rec-funnel-rebookings-${deal.id}-0`,
      object: "rebookings",
      values: {
        name: lead.service,
        status: lead.stage === "chair-booked" ? "Booked" : "Due soon",
        due: day(42),
        weeks: 6,
        value: lead.estimatedValueUsd,
      },
    });

    return { values, ...(event ? { event } : {}), records };
  },
  sample: (n, id) => ({
    ...CRM_SIMULATED_LEADS[n % CRM_SIMULATED_LEADS.length],
    id,
    stage: "new-inquiry",
    lastActivity: "Just now",
    isLiveSubmission: true,
  }),
};

export function CrmDashboard(props: CrmProps<CrmLead>) {
  return <CrmShell config={CONFIG} {...props} />;
}

/** Shared with the form, so both sides show the same steps and colours */
export const CRM_LOOK = {
  steps: CONFIG.steps,
  theme: CONFIG.theme,
  storageKey: "crm:Marlowe",
  basePath: CONFIG.basePath,
};
