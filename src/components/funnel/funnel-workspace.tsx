"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { LayoutDashboard, Scissors } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { FunnelFlow } from "@/components/funnel/funnel-flow";
import { CrmDashboard } from "@/components/funnel/crm-dashboard";
import {
  CRM_INITIAL_LEADS,
  CRM_SIMULATED_LEADS,
  CRM_STAGES,
  type CrmLead,
} from "@/lib/marlowe-data";

type WorkspaceView = "funnel" | "crm";

export function FunnelWorkspace() {
  const searchParams = useSearchParams();
  const rawReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  const initialViewParam = searchParams.get("view");
  const initialService = searchParams.get("service") ?? undefined;
  const initialStylist = searchParams.get("stylist") ?? undefined;

  const [view, setView] = useState<WorkspaceView>(
    initialViewParam === "crm" ? "crm" : "funnel"
  );
  const [leads, setLeads] = useState<CrmLead[]>(CRM_INITIAL_LEADS);
  const [selectedLeadId, setSelectedLeadId] = useState<string>(CRM_INITIAL_LEADS[0].id);
  const [newBadgeCount, setNewBadgeCount] = useState(0);
  const simCursorRef = useRef(0);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    setMounted(true);
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  useEffect(() => {
    if (initialViewParam === "crm") {
      setView("crm");
    }
  }, [initialViewParam]);

  const reducedMotion = mounted && Boolean(rawReducedMotion);

  const handleLeadSubmitted = useCallback((lead: CrmLead) => {
    setLeads((prev) => [lead, ...prev]);
    setSelectedLeadId(lead.id);
    setNewBadgeCount((n) => n + 1);
  }, []);

  const handleSlotBooked = useCallback(
    (leadId: string, slotLabel: string, smsText: string) => {
      setLeads((prev) =>
        prev.map((lead) =>
          lead.id === leadId
            ? {
                ...lead,
                stage: "chair-booked",
                slotLabel,
                depositPaid: true,
                lastActivity: "Just now",
                messages: [
                  ...lead.messages,
                  {
                    id: `${leadId}-slot-${Date.now()}`,
                    sender: "ai",
                    text: smsText,
                    time: "Just now",
                  },
                ],
              }
            : lead
        )
      );
      setSelectedLeadId(leadId);
    },
    []
  );

  const handleAdvanceStage = useCallback((leadId: string) => {
    setLeads((prev) =>
      prev.map((lead) => {
        if (lead.id !== leadId) return lead;
        const idx = CRM_STAGES.findIndex((s) => s.id === lead.stage);
        if (idx < 0 || idx >= CRM_STAGES.length - 1) return lead;
        const nextStage = CRM_STAGES[idx + 1].id;
        return {
          ...lead,
          stage: nextStage,
          depositPaid:
            nextStage === "chair-booked" || nextStage === "rebook-drip"
              ? true
              : lead.depositPaid,
          lastActivity: "Just now",
          slotLabel:
            nextStage === "chair-booked" && lead.slotLabel === "Unscheduled"
              ? "Sat · 11:00 AM · Concierge Hold"
              : nextStage === "rebook-drip"
                ? "Due in 42 days (6-wk cycle)"
                : lead.slotLabel,
        };
      })
    );
  }, []);

  const handleSimulateLead = useCallback((): CrmLead => {
    const template =
      CRM_SIMULATED_LEADS[simCursorRef.current % CRM_SIMULATED_LEADS.length];
    simCursorRef.current += 1;
    const newId = `sim-${Date.now()}-${simCursorRef.current}`;
    const lead: CrmLead = {
      ...template,
      id: newId,
      lastActivity: "Just now",
      stage: "new-inquiry",
      isLiveSubmission: true,
    };

    setLeads((prev) => [lead, ...prev]);
    setSelectedLeadId(newId);
    if (view !== "crm") {
      setNewBadgeCount((n) => n + 1);
    }

    // Auto-promote New Inquiry -> Style Matched after 1.15s
    const timer = window.setTimeout(() => {
      setLeads((prev) =>
        prev.map((item) =>
          item.id === newId && item.stage === "new-inquiry"
            ? { ...item, stage: "style-matched", lastActivity: "Just now" }
            : item
        )
      );
    }, 1150);
    timersRef.current.push(timer);

    return lead;
  }, [view]);

  const handleAppendMessage = useCallback(
    (leadId: string, sender: "client" | "ai" | "studio", text: string) => {
      setLeads((prev) =>
        prev.map((lead) =>
          lead.id === leadId
            ? {
                ...lead,
                lastActivity: "Just now",
                messages: [
                  ...lead.messages,
                  {
                    id: `${leadId}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                    sender,
                    text,
                    time: "Just now",
                  },
                ],
              }
            : lead
        )
      );
    },
    []
  );

  function switchView(nextView: WorkspaceView, focusLeadId?: string) {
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
      {/* Header + Spring layoutId Perspective Switcher */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-bronze-light">
            Interactive Booking &amp; Retention Engine
          </p>
          <h1 className="mt-2 font-serif text-4xl leading-[1.05] text-parchment sm:text-5xl">
            {view === "funnel"
              ? "Chair & Colour Consultation Qualifier"
              : "Salon GHL CRM Command Center"}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-inverse">
            {view === "funnel"
              ? "Step through the client-facing chair qualifier below. Submitting pushes a live opportunity card, matched stylist duration/price, and SMS preview straight into the Salon GHL CRM tab."
              : "Inspect live chair submissions, advance clients across the 4-stage pipeline, simulate incoming Instagram DM bookings, and trigger instant AI SMS replies."}
          </p>
        </div>

        {/* Spring layoutId Switcher */}
        <div
          role="tablist"
          aria-label="Perspective switcher"
          className="inline-flex w-fit items-center gap-1 rounded-[6px] border border-parchment/15 bg-espresso-elevated/95 p-1 shadow-xl shadow-black/25"
        >
          <button
            role="tab"
            type="button"
            aria-selected={view === "funnel"}
            onClick={() => switchView("funnel")}
            className={`relative inline-flex items-center gap-2 rounded-[4px] px-4 py-2.5 text-xs font-semibold transition-colors sm:px-5 ${
              view === "funnel"
                ? "text-espresso"
                : "text-parchment/75 hover:text-parchment"
            }`}
          >
            {view === "funnel" && (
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
                view === "funnel" ? "text-bronze" : "text-bronze-light"
              }`}
              aria-hidden="true"
            />
            <span className="relative z-10">Chair Booking Funnel</span>
          </button>

          <button
            role="tab"
            type="button"
            aria-selected={view === "crm"}
            onClick={() => switchView("crm")}
            className={`relative inline-flex items-center gap-2 rounded-[4px] px-4 py-2.5 text-xs font-semibold transition-colors sm:px-5 ${
              view === "crm"
                ? "text-parchment"
                : "text-parchment/75 hover:text-parchment"
            }`}
          >
            {view === "crm" && (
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
            <LayoutDashboard className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
            <span className="relative z-10">Salon GHL CRM</span>
            {newBadgeCount > 0 && (
              <span className="relative z-10 ml-0.5 inline-flex items-center rounded-[3px] bg-parchment px-1.5 py-0.5 font-mono text-[10px] font-bold text-espresso">
                +{newBadgeCount} New
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Active Workspace */}
      {view === "funnel" ? (
        <FunnelFlow
          initialService={initialService}
          initialStylist={initialStylist}
          onLeadSubmitted={handleLeadSubmitted}
          onSlotBooked={handleSlotBooked}
          onOpenCrm={(leadId) => switchView("crm", leadId)}
        />
      ) : (
        <CrmDashboard
          leads={leads}
          selectedLeadId={selectedLeadId}
          onSelectLead={setSelectedLeadId}
          onAdvanceStage={handleAdvanceStage}
          onSimulateLead={handleSimulateLead}
          onAppendMessage={handleAppendMessage}
        />
      )}
    </div>
  );
}
