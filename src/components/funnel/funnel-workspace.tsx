"use client";

import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { LayoutDashboard, Scissors } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { FunnelFlow } from "@/components/funnel/funnel-flow";
import { CrmDashboard } from "@/components/funnel/crm-dashboard";
import { ingestLiveLead } from "@/components/crm/adapters";
import { CRM_INITIAL_LEADS, type CrmLead } from "@/lib/marlowe-data";

type WorkspaceView = "funnel" | "crm";

export function FunnelWorkspace() {
  const searchParams = useSearchParams();
  const rawReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  const initialViewParam = searchParams.get("view");
  const initialService = searchParams.get("service") ?? undefined;
  const initialStylist = searchParams.get("stylist") ?? undefined;

  const [view, setView] = useState<WorkspaceView>(
    initialViewParam === "crm" ? "crm" : "funnel",
  );
  const [leads, setLeads] = useState<CrmLead[]>(CRM_INITIAL_LEADS);
  const [selectedLeadId, setSelectedLeadId] = useState<string>(
    CRM_INITIAL_LEADS[0].id,
  );
  const [newBadgeCount, setNewBadgeCount] = useState(0);

  useEffect(() => {
    setMounted(true);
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
        source: lead.channel,
        age: lead.lastActivity,
        ...(lead.slotLabel && lead.slotLabel !== "Unscheduled"
          ? { slot: lead.slotLabel }
          : {}),
        live: true,
      },
      "/salon-demo",
    );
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
            : lead,
        ),
      );
      setSelectedLeadId(leadId);
    },
    [],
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
        <div
          role="tablist"
          aria-label="Perspective switcher"
          className="inline-flex w-fit items-center sm:shrink-0 gap-1 rounded-[6px] border border-parchment/15 bg-espresso-elevated/95 p-1 shadow-xl shadow-black/25"
        >
          <button
            role="tab"
            type="button"
            aria-selected={view === "funnel"}
            onClick={() => switchView("funnel")}
            className={`relative inline-flex items-center gap-2 sm:whitespace-nowrap rounded-[4px] px-4 py-2.5 text-xs font-semibold transition-colors sm:px-5 ${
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
            className={`relative inline-flex items-center gap-2 sm:whitespace-nowrap rounded-[4px] px-4 py-2.5 text-xs font-semibold transition-colors sm:px-5 ${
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
      </div>

      {/* Active Workspace */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={view}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.4 } }}
          exit={{ opacity: 0, y: -14, transition: { duration: 0.2 } }}
        >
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
              focusedLeadId={selectedLeadId}
              onOpenFunnel={() => switchView("funnel")}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
