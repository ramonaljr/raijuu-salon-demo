"use client";

import { CrmShell } from "@/components/crm/crm-shell";
import type { CrmConfig, CrmProps, MessageRole } from "@/components/crm/types";
import {
  CRM_SIMULATED_LEADS,
  CRM_STAGES,
  type CrmLead,
  type CrmStageId,
} from "@/lib/marlowe-data";

const newId = (id: string) =>
  `${id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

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
    fields: [
      { label: "Hair notes", value: lead.textureNote },
      { label: "Chair time", value: lead.durationLabel },
      { label: "Deposit", value: lead.depositPaid ? "Paid" : "Not paid" },
    ],
    messages: lead.messages.map((m) => ({
      id: m.id,
      role:
        m.sender === "client" ? "in" : m.sender === "studio" ? "out" : "auto",
      text: m.text,
      time: m.time,
    })),
  }),
  move: (lead, stage) => ({ ...lead, stage: stage as CrmStageId }),
  addMessage: (lead, role: MessageRole, text) => ({
    ...lead,
    lastActivity: "Just now",
    messages: [
      ...lead.messages,
      {
        id: newId(lead.id),
        sender: role === "in" ? "client" : role === "out" ? "studio" : "ai",
        text,
        time: "Just now",
      },
    ],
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
