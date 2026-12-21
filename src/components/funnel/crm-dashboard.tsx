"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  BellRing,
  Bot,
  CalendarClock,
  CheckCircle2,
  KanbanSquare,
  MessageSquare,
  Plus,
  Send,
  ShieldCheck,
  Timer,
  TrendingUp,
  Workflow,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { AutomationTrace } from "@/components/funnel/automation-trace";
import {
  CRM_STAGES,
  buildSmsPreview,
  buildWebhookPayload,
  scoreSalonLead,
  type CrmLead,
  type CrmStageId,
} from "@/lib/marlowe-data";

type CrmSubTab = "opportunities" | "conversations" | "automations";

const QUICK_REPLIES = [
  "Yes, hold Saturday 11 AM",
  "Can I add a gloss toner?",
  "Do you work with 3C curls?",
] as const;

const WORKFLOW_NODES = [
  {
    id: "n1",
    number: "01",
    title: "Web/IG Inquiry",
    metric: "100% captured",
    detail: "Reel DMs, booking widget & chair matcher submissions.",
  },
  {
    id: "n2",
    number: "02",
    title: "AI Stylist & Time Match",
    metric: "0.4s match",
    detail: "Scores texture, colour history, duration & ideal stylist.",
  },
  {
    id: "n3",
    number: "03",
    title: "GHL Chair Pipeline",
    metric: "Auto-staged",
    detail: "Upserts client record & advances New Inquiry → Style Matched.",
  },
  {
    id: "n4",
    number: "04",
    title: "Deposit Link Trigger",
    metric: "25% hold",
    detail: "Sends no-show protection link & colour-prep card.",
  },
  {
    id: "n5",
    number: "05",
    title: "Instant SMS & 6-Wk Rebook Drip",
    metric: "26 sec avg.",
    detail: "Two-way SMS confirmation + automated 42-day formula reminder.",
  },
] as const;

function getAiReplyForChip(text: string, clientName: string): string {
  const first = clientName.split(" ")[0] || "there";
  const lower = text.toLowerCase();
  if (lower.includes("saturday") || lower.includes("11 am")) {
    return `Locked in, ${first}! Holding Saturday at 11:00 AM for you. Just texted your refundable 25% deposit link and calm colour-prep card — arrive with clean, dry hair styled as you naturally wear it.`;
  }
  if (lower.includes("gloss") || lower.includes("toner")) {
    return `Yes! Our High-Shine Gloss Toner (+$55, +20 min) adds an ammonia-free glass shine veil that cancels brassiness. I added it to your chair block and saved it to your Formula Card.`;
  }
  if (lower.includes("3c") || lower.includes("curl")) {
    return `Absolutely — Imani Brooks specializes in 2C–4C dry sculpting! We shape curl-by-curl on dry hair before cleansing so your silhouette holds naturally with zero triangle volume.`;
  }
  return `Thanks ${first}! Marlowe Concierge saved your note for your stylist. Want me to hold Saturday 11:00 AM or Friday 10:00 AM and send your colour-prep link?`;
}

interface CrmDashboardProps {
  leads: CrmLead[];
  selectedLeadId: string;
  onSelectLead: (leadId: string) => void;
  onAdvanceStage: (leadId: string) => void;
  onSimulateLead: () => CrmLead;
  onAppendMessage: (
    leadId: string,
    sender: "client" | "ai" | "studio",
    text: string
  ) => void;
}

export function CrmDashboard({
  leads,
  selectedLeadId,
  onSelectLead,
  onAdvanceStage,
  onSimulateLead,
  onAppendMessage,
}: CrmDashboardProps) {
  const rawReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [subTab, setSubTab] = useState<CrmSubTab>("opportunities");
  const [draft, setDraft] = useState("");
  const [isAiTyping, setIsAiTyping] = useState(false);
  const [simNotice, setSimNotice] = useState<string | null>(null);
  const timerRefs = useRef<number[]>([]);

  useEffect(() => {
    setMounted(true);
    return () => {
      timerRefs.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const reducedMotion = mounted && Boolean(rawReducedMotion);

  const selectedLead = useMemo(
    () => leads.find((l) => l.id === selectedLeadId) ?? leads[0],
    [leads, selectedLeadId]
  );

  // Live KPI metrics
  const kpis = useMemo(() => {
    const chairRevenueUsd = leads.reduce(
      (sum, l) => sum + l.estimatedValueUsd,
      0
    );
    const depositCount = leads.filter((l) => l.depositPaid).length;
    const depositPct =
      leads.length > 0 ? Math.round((depositCount / leads.length) * 100) : 0;
    const rebookQueue = leads.filter((l) => l.stage === "rebook-drip").length;
    return {
      chairRevenueUsd,
      depositPct,
      rebookQueue,
      totalLeads: leads.length,
    };
  }, [leads]);

  const sampleTraceScore = useMemo(
    () =>
      scoreSalonLead({
        serviceValue: "colour",
        textureValue: "colour-treated",
        stylistValue: "nadia-bennett",
        timelineValue: "this-week",
        addGlossToner: true,
      }),
    []
  );

  const tracePayload = useMemo(
    () =>
      buildWebhookPayload({
        firstName: (selectedLead?.name ?? "Elena Vance").split(" ")[0],
        lastName: (selectedLead?.name ?? "Elena Vance")
          .split(" ")
          .slice(1)
          .join(" "),
        phone: selectedLead?.phone ?? "(718) 555-0193",
        email: selectedLead?.email ?? "client@example.com",
        service: selectedLead?.service ?? "Balayage & Gloss",
        texture: selectedLead?.textureNote ?? "2A wavy",
        stylist: "nadia-bennett",
        timeline: "this-week",
        slot: selectedLead?.slotLabel,
        score: sampleTraceScore,
      }),
    [selectedLead, sampleTraceScore]
  );

  const traceSms = useMemo(
    () =>
      buildSmsPreview(
        (selectedLead?.name ?? "Elena").split(" ")[0],
        (selectedLead?.stylist ?? "Nadia").split(" ")[0],
        selectedLead?.score ?? sampleTraceScore.score,
        selectedLead?.slotLabel
      ),
    [selectedLead, sampleTraceScore.score]
  );

  function handleSimulate() {
    const simulated = onSimulateLead();
    setSimNotice(
      `Incoming IG DM captured: ${simulated.name} — auto-promoting to Style Matched...`
    );
    const t = window.setTimeout(() => {
      setSimNotice(
        `Auto-promoted ${simulated.name} → Style Matched (Match Score ${simulated.score})`
      );
    }, 1200);
    const tClear = window.setTimeout(() => setSimNotice(null), 4500);
    timerRefs.current.push(t, tClear);
  }

  function sendClientMessage(text: string) {
    if (!selectedLead || !text.trim()) return;
    const clean = text.trim();
    onAppendMessage(selectedLead.id, "client", clean);
    setDraft("");
    setIsAiTyping(true);

    const t = window.setTimeout(() => {
      const reply = getAiReplyForChip(clean, selectedLead.name);
      onAppendMessage(selectedLead.id, "ai", reply);
      setIsAiTyping(false);
    }, 750);
    timerRefs.current.push(t);
  }

  function getNextStageLabel(stage: CrmStageId): string | null {
    const idx = CRM_STAGES.findIndex((s) => s.id === stage);
    if (idx < 0 || idx >= CRM_STAGES.length - 1) return null;
    return CRM_STAGES[idx + 1].label;
  }

  return (
    <div className="space-y-6">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-parchment/12 bg-espresso-card px-5 py-4 sm:px-6">
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: "opportunities", label: "Opportunities", icon: KanbanSquare },
              { id: "conversations", label: "Conversations", icon: MessageSquare },
              { id: "automations", label: "Automations", icon: Workflow },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = subTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSubTab(tab.id)}
                className={`relative inline-flex items-center gap-2 rounded-[4px] px-4 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? "text-parchment"
                    : "text-parchment/70 hover:bg-parchment/5 hover:text-parchment"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="marlowe-crm-subtab-pill"
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 420, damping: 32 }
                    }
                    className="absolute inset-0 rounded-[4px] bg-bronze shadow-sm"
                  />
                )}
                <Icon className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleSimulate}
          className="inline-flex items-center gap-2 rounded-[4px] border border-bronze/40 bg-travertine px-4 py-2 text-xs font-semibold text-espresso transition-colors hover:bg-parchment"
        >
          <Plus className="h-3.5 w-3.5 text-bronze" aria-hidden="true" />
          Simulate IG DM Booking
        </button>
      </div>

      {simNotice && (
        <div className="flex items-center gap-2.5 rounded-lg border border-bronze/45 bg-bronze/15 px-4 py-3 text-xs font-medium text-bronze-soft">
          <BellRing
            className="h-4 w-4 shrink-0 text-bronze-light"
            aria-hidden="true"
          />
          {simNotice}
        </div>
      )}

      {/* 4-Card Live KPI Strip */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border border-parchment/10 bg-espresso-card p-5">
          <div className="flex items-center justify-between text-bronze-light">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-inverse">
              Active Chair Revenue
            </span>
            <TrendingUp className="h-4 w-4 text-bronze-light" aria-hidden="true" />
          </div>
          <p className="mt-2 font-serif text-3xl text-parchment tabular-nums">
            ${kpis.chairRevenueUsd.toLocaleString()}
          </p>
          <p className="mt-1 text-[11px] text-muted-inverse">
            {kpis.totalLeads} active salon bookings
          </p>
        </div>

        <div className="rounded-lg border border-parchment/10 bg-espresso-card p-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-inverse">
              Avg. SMS Reply
            </span>
            <Timer className="h-4 w-4 text-bronze-light" aria-hidden="true" />
          </div>
          <p className="mt-2 font-serif text-3xl text-parchment tabular-nums">
            26 sec
          </p>
          <p className="mt-1 text-[11px] text-muted-inverse">
            IG DM &amp; chair matcher auto-reply
          </p>
        </div>

        <div className="rounded-lg border border-parchment/10 bg-espresso-card p-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-inverse">
              Deposit-Secured
            </span>
            <ShieldCheck className="h-4 w-4 text-bronze-light" aria-hidden="true" />
          </div>
          <p className="mt-2 font-serif text-3xl text-parchment tabular-nums">
            {kpis.depositPct}%
          </p>
          <p className="mt-1 text-[11px] text-muted-inverse">
            25% refundable hold collected
          </p>
        </div>

        <div className="rounded-lg border border-bronze/40 bg-travertine p-5 text-espresso">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-espresso/70">
              6-Wk Rebook Queue
            </span>
            <CalendarClock className="h-4 w-4 text-bronze" aria-hidden="true" />
          </div>
          <p className="mt-2 font-serif text-3xl text-espresso tabular-nums">
            {kpis.rebookQueue}
          </p>
          <p className="mt-1 text-[11px] text-espresso/70">
            Formula cards queued for SMS drip
          </p>
        </div>
      </div>

      {/* Sub-Tab 1: Opportunities 4-Col Kanban + Client Inspector */}
      {subTab === "opportunities" && (
        <div className="grid gap-5 xl:grid-cols-12">
          <div className="grid gap-3 md:grid-cols-2 xl:col-span-9 xl:grid-cols-4">
            {CRM_STAGES.map((stage) => {
              const stageLeads = leads.filter((l) => l.stage === stage.id);
              const stageTotal = stageLeads.reduce(
                (s, l) => s + l.estimatedValueUsd,
                0
              );
              return (
                <div
                  key={stage.id}
                  className="flex min-h-[340px] flex-col rounded-lg border border-parchment/10 bg-[#171310] p-3"
                >
                  <div className="flex items-center justify-between border-b border-parchment/10 pb-2.5">
                    <div>
                      <p className="text-xs font-semibold text-parchment">
                        {stage.label}
                      </p>
                      <p className="font-mono text-[10px] text-muted-inverse tabular-nums">
                        ${stageTotal.toLocaleString()}
                      </p>
                    </div>
                    <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-[4px] bg-parchment/10 px-1.5 font-mono text-[10px] font-semibold text-bronze-soft">
                      {stageLeads.length}
                    </span>
                  </div>

                  <div className="mt-3 space-y-2.5">
                    {stageLeads.map((lead) => {
                      const isSelected = lead.id === selectedLead?.id;
                      return (
                        <button
                          key={lead.id}
                          type="button"
                          onClick={() => onSelectLead(lead.id)}
                          className={`w-full rounded-lg border p-3 text-left transition-all ${
                            isSelected
                              ? "border-bronze-light bg-espresso-elevated shadow-lg shadow-black/25"
                              : "border-parchment/10 bg-espresso-card hover:border-parchment/25"
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-1.5">
                            <span className="text-xs font-semibold text-parchment">
                              {lead.name}
                            </span>
                            <span className="rounded-[3px] bg-bronze/25 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-bronze-soft">
                              {lead.score} fit
                            </span>
                          </div>

                          {lead.isLiveSubmission && (
                            <span className="mt-1.5 inline-flex items-center gap-1 rounded-[3px] bg-bronze px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.08em] text-parchment">
                              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-travertine" />
                              LIVE SUBMISSION
                            </span>
                          )}

                          <p className="mt-1.5 text-[11px] leading-snug text-muted-inverse">
                            {lead.service}
                          </p>
                          <p className="mt-0.5 text-[10px] text-parchment/55">
                            w/ {lead.stylist.split(" ")[0]} · {lead.durationLabel}
                          </p>

                          <div className="mt-2.5 flex items-center justify-between border-t border-parchment/10 pt-2">
                            <span className="font-mono text-[11px] font-semibold text-bronze-soft tabular-nums">
                              ${lead.estimatedValueUsd.toLocaleString()}
                            </span>
                            <span className="font-mono text-[9px] text-parchment/50">
                              {lead.channel}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                    {stageLeads.length === 0 && (
                      <div className="rounded-md border border-dashed border-parchment/10 px-3 py-8 text-center text-[11px] text-parchment/40">
                        No clients in stage
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Client Inspector */}
          {selectedLead && (
            <aside className="flex flex-col rounded-xl border border-bronze/25 bg-espresso-card p-5 xl:col-span-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-bronze-light">
                    Client Inspector
                  </p>
                  <h3 className="mt-1 font-serif text-2xl text-parchment">
                    {selectedLead.name}
                  </h3>
                </div>
                <span className="rounded-[4px] bg-travertine px-2.5 py-1 font-mono text-[10px] font-bold text-espresso">
                  {selectedLead.score}
                </span>
              </div>

              {selectedLead.isLiveSubmission && (
                <div className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-[4px] bg-bronze/25 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-bronze-soft">
                  <CheckCircle2
                    className="h-3.5 w-3.5 text-bronze-light"
                    aria-hidden="true"
                  />
                  LIVE SUBMISSION
                </div>
              )}

              <dl className="mt-5 space-y-3 border-y border-parchment/10 py-4 text-xs">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-inverse">
                    Service &amp; Texture
                  </dt>
                  <dd className="mt-0.5 font-semibold text-parchment">
                    {selectedLead.service}
                  </dd>
                  <dd className="mt-0.5 text-parchment/65">
                    {selectedLead.textureNote}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-inverse">
                    Chair Value &amp; Deposit
                  </dt>
                  <dd className="mt-0.5 font-semibold text-bronze-soft tabular-nums">
                    ${selectedLead.estimatedValueUsd.toLocaleString()} ·{" "}
                    {selectedLead.depositPaid ? "Deposit paid" : "Hold pending"}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-inverse">
                    Stylist &amp; Slot
                  </dt>
                  <dd className="mt-0.5 text-parchment/90">
                    {selectedLead.stylist}
                  </dd>
                  <dd className="mt-0.5 text-bronze-light">
                    {selectedLead.slotLabel}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-inverse">
                    Contact
                  </dt>
                  <dd className="mt-0.5 text-parchment/85">{selectedLead.phone}</dd>
                  <dd className="break-all text-muted-inverse">
                    {selectedLead.email}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 space-y-2.5">
                {getNextStageLabel(selectedLead.stage) ? (
                  <button
                    type="button"
                    onClick={() => onAdvanceStage(selectedLead.id)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-[4px] bg-bronze px-4 py-2.5 text-xs font-semibold text-parchment transition-colors hover:bg-bronze-hover"
                  >
                    Advance Stage →
                  </button>
                ) : (
                  <div className="rounded-[4px] border border-bronze/35 bg-bronze/15 px-4 py-2.5 text-center text-xs font-semibold text-bronze-soft">
                    Active 6-Wk Rebook Drip
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setSubTab("conversations")}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-[4px] border border-parchment/15 bg-parchment/[0.04] px-4 py-2.5 text-xs font-semibold text-parchment transition-colors hover:border-bronze-light/55 hover:bg-espresso-elevated"
                >
                  <MessageSquare
                    className="h-3.5 w-3.5 text-bronze-light"
                    aria-hidden="true"
                  />
                  Open SMS Thread
                </button>
              </div>
            </aside>
          )}
        </div>
      )}

      {/* Sub-Tab 2: Conversations (2-Way Client SMS Inbox) */}
      {subTab === "conversations" && selectedLead && (
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Thread List */}
          <div className="rounded-xl border border-parchment/10 bg-[#171310] p-3 lg:col-span-4">
            <p className="px-2 pb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-bronze-light">
              Active SMS Threads ({leads.length})
            </p>
            <div className="max-h-[460px] space-y-1.5 overflow-y-auto pr-1">
              {leads.map((lead) => {
                const active = lead.id === selectedLead.id;
                const lastMsg = lead.messages[lead.messages.length - 1];
                return (
                  <button
                    key={lead.id}
                    type="button"
                    onClick={() => onSelectLead(lead.id)}
                    className={`w-full rounded-lg border p-3 text-left transition-colors ${
                      active
                        ? "border-bronze-light bg-espresso-elevated"
                        : "border-transparent bg-parchment/[0.02] hover:border-parchment/15"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-parchment">
                        {lead.name}
                      </span>
                      <span className="font-mono text-[9px] text-muted-inverse">
                        {lastMsg?.time ?? lead.lastActivity}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-[11px] text-muted-inverse">
                      {lastMsg?.text ?? lead.service}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Conversation */}
          <div className="flex min-h-[500px] flex-col rounded-xl border border-parchment/12 bg-espresso-card p-5 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-parchment/10 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-serif text-2xl text-parchment">
                    {selectedLead.name}
                  </h3>
                  {selectedLead.isLiveSubmission && (
                    <span className="rounded-[3px] bg-bronze px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-parchment">
                      LIVE
                    </span>
                  )}
                </div>
                <p className="text-xs text-muted-inverse">
                  {selectedLead.service} w/ {selectedLead.stylist} ·{" "}
                  {selectedLead.phone}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-bronze/40 bg-bronze/15 px-3 py-1 font-mono text-[10px] font-semibold text-bronze-soft">
                <Bot className="h-3.5 w-3.5 text-bronze-light" aria-hidden="true" />
                Prep, Deposit &amp; 6-Wk Rebook AI Active
              </span>
            </div>

            {/* Messages */}
            <div className="mt-4 flex-1 space-y-3 overflow-y-auto pr-1">
              {selectedLead.messages.map((msg) => {
                const isClient = msg.sender === "client";
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      isClient ? "items-end" : "items-start"
                    }`}
                  >
                    <div
                      className={`max-w-[82%] rounded-lg px-4 py-3 text-[13px] leading-relaxed ${
                        isClient
                          ? "rounded-tr-[2px] bg-bronze text-parchment"
                          : "rounded-tl-[2px] bg-travertine text-espresso"
                      }`}
                    >
                      {msg.text}
                    </div>
                    <span className="mt-1 font-mono text-[10px] text-parchment/45">
                      {msg.sender === "client"
                        ? "Client"
                        : msg.sender === "ai"
                          ? "Marlowe AI Concierge"
                          : "Studio Desk"}{" "}
                      · {msg.time}
                    </span>
                  </div>
                );
              })}

              {isAiTyping && (
                <div className="flex items-start">
                  <div className="rounded-lg rounded-tl-[2px] bg-travertine/90 px-4 py-2.5 text-xs font-medium text-espresso">
                    Marlowe AI is drafting response...
                  </div>
                </div>
              )}
            </div>

            {/* 3 Interactive Quick-Reply Chips */}
            <div className="mt-4 border-t border-parchment/10 pt-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-inverse">
                Simulate Client Quick-Reply (triggers 750ms AI auto-response)
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {QUICK_REPLIES.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    disabled={isAiTyping}
                    onClick={() => sendClientMessage(chip)}
                    className="rounded-[4px] border border-bronze/40 bg-bronze/15 px-3.5 py-2 text-xs font-medium text-bronze-soft transition-colors hover:bg-bronze hover:text-parchment disabled:opacity-50"
                  >
                    {chip}
                  </button>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendClientMessage(draft);
                }}
                className="mt-3 flex gap-2"
              >
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Type a simulated client SMS reply..."
                  className="min-w-0 flex-1 rounded-[4px] border border-parchment/15 bg-espresso px-4 py-2.5 text-sm text-parchment placeholder:text-parchment/35 outline-none focus:border-bronze-light"
                />
                <button
                  type="submit"
                  disabled={isAiTyping || !draft.trim()}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-[4px] bg-bronze px-5 py-2.5 text-xs font-semibold text-parchment transition-colors hover:bg-bronze-hover disabled:opacity-50"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  Send
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Sub-Tab 3: Automations (5-Node Salon Workflow Graph + Trace) */}
      {subTab === "automations" && (
        <div className="space-y-6">
          <div className="rounded-xl border border-parchment/12 bg-espresso-card p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-bronze-light">
                  Salon Automation Architecture
                </p>
                <h3 className="mt-1 font-serif text-3xl text-parchment">
                  5-Node Chair Booking &amp; Retention Workflow
                </h3>
              </div>
              <span className="rounded-[4px] bg-bronze/25 px-3 py-1 font-mono text-[10px] font-semibold text-bronze-soft">
                Active · Demo Simulation
              </span>
            </div>

            <div className="mt-6 grid gap-3 lg:grid-cols-5">
              {WORKFLOW_NODES.map((node, index) => (
                <div
                  key={node.id}
                  data-workflow-node={node.id}
                  className="relative flex flex-col rounded-lg border border-parchment/12 bg-[#171310] p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-[3px] bg-bronze/25 px-2 py-0.5 font-mono text-[10px] font-semibold text-bronze-soft">
                      {node.number}
                    </span>
                    <span className="font-mono text-[10px] text-bronze-light">
                      {node.metric}
                    </span>
                  </div>
                  <h4 className="mt-3 text-sm font-semibold leading-snug text-parchment">
                    {node.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-inverse">
                    {node.detail}
                  </p>
                  {index < WORKFLOW_NODES.length - 1 && (
                    <ArrowRight
                      aria-hidden="true"
                      className="mt-3 hidden h-4 w-4 text-bronze-light/80 lg:absolute lg:-right-3.5 lg:top-1/2 lg:mt-0 lg:block lg:-translate-y-1/2"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          <AutomationTrace
            payload={tracePayload}
            smsText={traceSms}
            clientName={selectedLead?.name ?? "Client"}
            autoPlay
            compact
          />
        </div>
      )}
    </div>
  );
}
