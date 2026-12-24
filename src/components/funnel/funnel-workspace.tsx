"use client";

import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { LayoutDashboard, Scissors } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { FunnelFlow, type BookedSlotInput } from "@/components/funnel/funnel-flow";
import {
  CRM_LOOK,
  CrmDashboard,
  type FunnelLeadExtra,
} from "@/components/funnel/crm-dashboard";
import { ingestLiveLead } from "@/components/crm/adapters";
import {
  EmbedModeBridge,
  attributionTags,
  attributionValues,
  captureUtmAttribution,
  formatAttributionSource,
  readUtmAttribution,
  useEmbedMode,
} from "@/components/crm/funnel";
import { CRM_INITIAL_LEADS, type CrmLead } from "@/lib/marlowe-data";

type WorkspaceView = "funnel" | "crm";

function toDealMessages(lead: CrmLead) {
  return lead.messages.map((m) => ({
    id: m.id,
    role:
      m.sender === "client"
        ? ("in" as const)
        : m.sender === "studio"
          ? ("out" as const)
          : ("auto" as const),
    text: m.text,
    time: m.time,
  }));
}

export function FunnelWorkspace() {
  const searchParams = useSearchParams();
  const rawReducedMotion = useReducedMotion();
  const embed = useEmbedMode();
  const [mounted, setMounted] = useState(false);

  const initialViewParam = searchParams.get("view");
  const initialService = searchParams.get("service") ?? undefined;
  const initialStylist = searchParams.get("stylist") ?? undefined;

  const [view, setView] = useState<WorkspaceView>(
    initialViewParam === "crm" ? "crm" : "funnel",
  );
  const [leads, setLeads] = useState<FunnelLeadExtra[]>(CRM_INITIAL_LEADS);
  const [selectedLeadId, setSelectedLeadId] = useState<string>(
    CRM_INITIAL_LEADS[0].id,
  );
  const [newBadgeCount, setNewBadgeCount] = useState(0);

  useEffect(() => {
    setMounted(true);
    captureUtmAttribution();
  }, []);

  useEffect(() => {
    if (initialViewParam === "crm" && !embed) {
      setView("crm");
    }
  }, [initialViewParam, embed]);

  const reducedMotion = mounted && Boolean(rawReducedMotion);
  const activeView: WorkspaceView = embed ? "funnel" : view;
  const isFunnel = activeView === "funnel";

  const handleLeadSubmitted = useCallback((lead: CrmLead) => {
    const utm = readUtmAttribution();
    const source = formatAttributionSource(lead.channel, utm);
    const tags = attributionTags(utm);
    const utmValues = attributionValues(utm);
    const enriched: FunnelLeadExtra = {
      ...lead,
      attribution: utm,
      attributionSource: source,
      attributionTags: tags,
    };

    setLeads((prev) => [enriched, ...prev]);
    setSelectedLeadId(lead.id);
    setNewBadgeCount((n) => n + 1);

    void ingestLiveLead(
      {
        id: lead.id,
        name: lead.name,
        email: lead.email,
        phone: lead.phone,
        title: lead.service,
        value: lead.estimatedValueUsd,
        score: lead.score,
        stage: lead.stage,
        owner: lead.stylist,
        source,
        tags,
        age: lead.lastActivity,
        ...(lead.slotLabel &&
        lead.slotLabel !== "Unscheduled" &&
        lead.slotLabel !== "Awaiting chair selection"
          ? { slot: lead.slotLabel }
          : {}),
        values: {
          hair: lead.textureNote,
          time: lead.durationLabel,
          deposit: lead.depositPaid,
          ...utmValues,
        },
        messages: toDealMessages(lead),
        live: true,
      },
      CRM_LOOK.basePath,
    );
  }, []);

  const handleSlotBooked = useCallback(
    (leadId: string, slot: string | BookedSlotInput, smsText: string) => {
      const slotLabel = typeof slot === "string" ? slot : slot.label;
      const bookedSlotStart = typeof slot === "string" ? undefined : slot.start;
      const bookedSlotEnd = typeof slot === "string" ? undefined : slot.end;
      const bookedResource = typeof slot === "string" ? undefined : slot.resource;

      setLeads((prev) => {
        const current = prev.find((l) => l.id === leadId);
        const updatedMessages = current
          ? [
              ...current.messages,
              {
                id: `${leadId}-slot-${Date.now()}`,
                sender: "ai" as const,
                text: smsText,
                time: "Just now",
              },
            ]
          : [];

        if (current) {
          const updatedLead: FunnelLeadExtra = {
            ...current,
            stage: "chair-booked",
            slotLabel,
            bookedSlotStart,
            bookedSlotEnd,
            bookedResource: bookedResource || current.stylist,
            depositPaid: true,
            lastActivity: "Just now",
            messages: updatedMessages,
          };

          const utm = current.attribution ?? readUtmAttribution();
          const dueDate = new Date(Date.now() + 42 * 86_400_000)
            .toISOString()
            .slice(0, 10);

          const isColour = /balayage|colour|color|gloss|toner|highlight|blonde|dye/i.test(
            current.service,
          );
          const records = [
            ...(isColour
              ? [
                  {
                    id: `rec-funnel-formulas-${leadId}-0`,
                    object: "formulas",
                    dealId: leadId,
                    values: {
                      name: `${current.service} formula`,
                      status: "Testing",
                      mix: current.textureNote,
                      developer: "20 vol",
                      minutes: 35,
                    },
                  },
                ]
              : []),
            {
              id: `rec-funnel-rebookings-${leadId}-0`,
              object: "rebookings",
              dealId: leadId,
              values: {
                name: current.service,
                status: "Booked",
                due: dueDate,
                weeks: 6,
                value: current.estimatedValueUsd,
              },
            },
          ];

          const event =
            bookedSlotStart && bookedSlotEnd
              ? {
                  id: `evt-funnel-${leadId}`,
                  title: `${current.name} — ${current.service}`,
                  start: bookedSlotStart,
                  end: bookedSlotEnd,
                  dealId: leadId,
                  resource: bookedResource || current.stylist,
                  status: "confirmed" as const,
                  notes: `${current.durationLabel} · ${current.textureNote}`,
                }
              : undefined;

          void ingestLiveLead(
            {
              id: leadId,
              name: current.name,
              email: current.email,
              phone: current.phone,
              title: current.service,
              value: current.estimatedValueUsd,
              score: current.score,
              stage: "chair-booked",
              owner: current.stylist,
              source:
                current.attributionSource ??
                formatAttributionSource(current.channel, utm),
              tags: current.attributionTags ?? attributionTags(utm),
              age: "Just now",
              slot: slotLabel,
              values: {
                hair: current.textureNote,
                time: current.durationLabel,
                deposit: true,
                ...attributionValues(utm),
              },
              messages: toDealMessages(updatedLead),
              live: true,
            },
            CRM_LOOK.basePath,
            { update: true, event, records },
          );
        }

        return prev.map((lead) =>
          lead.id === leadId
            ? {
                ...lead,
                stage: "chair-booked",
                slotLabel,
                bookedSlotStart,
                bookedSlotEnd,
                bookedResource: bookedResource || lead.stylist,
                depositPaid: true,
                lastActivity: "Just now",
                messages: updatedMessages,
              }
            : lead,
        );
      });
      setSelectedLeadId(leadId);
    },
    [],
  );

  function switchView(nextView: WorkspaceView, focusLeadId?: string) {
    if (embed) return;
    setView(nextView);
    if (focusLeadId) {
      setSelectedLeadId(focusLeadId);
    }
    if (nextView === "crm") {
      setNewBadgeCount(0);
    }
  }

  return (
    <div className="space-y-8">
      <EmbedModeBridge />

      {/* Header + Spring layoutId Perspective Switcher */}
      <div
        data-funnel-chrome
        className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
      >
        <div data-hide-in-crm>
          <h1 className="mt-2 font-serif text-4xl leading-[1.05] text-parchment sm:text-5xl">
            Book a chair, then see it in the CRM.
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-inverse">
            Fill in the form as a client. Your request shows up in the Salon CRM
            tab.
          </p>
        </div>

        {/* Spring layoutId Switcher */}
        {!embed && (
          <div
            role="tablist"
            aria-label="Perspective switcher"
            className="inline-flex w-fit items-center sm:shrink-0 gap-1 rounded-[6px] border border-parchment/15 bg-espresso-elevated/95 p-1 shadow-xl shadow-black/25"
          >
            <button
              role="tab"
              type="button"
              aria-selected={isFunnel}
              onClick={() => switchView("funnel")}
              className={`relative inline-flex items-center gap-2 sm:whitespace-nowrap rounded-[4px] px-4 py-2.5 text-xs font-semibold transition-colors sm:px-5 ${
                isFunnel
                  ? "text-espresso"
                  : "text-parchment/75 hover:text-parchment"
              }`}
            >
              {isFunnel && (
                <motion.span
                  layoutId="marlowe-perspective-pill"
                  transition={
                    reducedMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 420, damping: 32 }
                  }
                  className="absolute inset-0 rounded-[4px] bg-travertine shadow-sm"
                />
              )}
              <Scissors
                className={`relative z-10 h-3.5 w-3.5 ${
                  isFunnel ? "text-bronze" : "text-bronze-light"
                }`}
                aria-hidden="true"
              />
              <span className="relative z-10">Chair Booking Funnel</span>
            </button>

            <button
              role="tab"
              type="button"
              aria-selected={!isFunnel}
              onClick={() => switchView("crm")}
              className={`relative inline-flex items-center gap-2 sm:whitespace-nowrap rounded-[4px] px-4 py-2.5 text-xs font-semibold transition-colors sm:px-5 ${
                !isFunnel
                  ? "text-parchment"
                  : "text-parchment/75 hover:text-parchment"
              }`}
            >
              {!isFunnel && (
                <motion.span
                  layoutId="marlowe-perspective-pill"
                  transition={
                    reducedMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 420, damping: 32 }
                  }
                  className="absolute inset-0 rounded-[4px] bg-bronze shadow-sm"
                />
              )}
              <LayoutDashboard
                className="relative z-10 h-3.5 w-3.5"
                aria-hidden="true"
              />
              <span className="relative z-10">Salon CRM</span>
              {newBadgeCount > 0 && (
                <span className="relative z-10 ml-0.5 inline-flex items-center rounded-[3px] bg-parchment px-1.5 py-0.5 font-mono text-[12px] font-bold text-espresso">
                  +{newBadgeCount} New
                </span>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Keep FunnelFlow always mounted so switching to CRM never wipes answers/confirmations */}
      <div className={isFunnel ? "block" : "hidden"}>
        <FunnelFlow
          initialService={initialService}
          initialStylist={initialStylist}
          onLeadSubmitted={handleLeadSubmitted}
          onSlotBooked={handleSlotBooked}
          onOpenCrm={(leadId) => switchView("crm", leadId)}
        />
      </div>

      {!isFunnel && (
        <CrmDashboard
          leads={leads}
          focusedLeadId={selectedLeadId}
          onOpenFunnel={() => switchView("funnel")}
        />
      )}
    </div>
  );
}
