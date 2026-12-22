"use client";

import { CrmShell } from "@/components/crm/crm-shell";
import { day } from "@/components/crm/store";
import type { CrmConfig, CrmProps } from "@/components/crm/types";
import {
  CRM_SIMULATED_LEADS,
  CRM_STAGES,
  type CrmLead,
} from "@/lib/marlowe-data";

const ODDS = [0.1, 0.35, 0.65, 0.85];

const CONFIG: CrmConfig<CrmLead> = {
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
  stages: CRM_STAGES.map((s, i) => ({
    id: s.id,
    label: s.label,
    odds: ODDS[i],
  })),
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
    { id: "patch", label: "Patch test on", type: "date" },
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
export const CRM_LOOK = { steps: CONFIG.steps, theme: CONFIG.theme };
