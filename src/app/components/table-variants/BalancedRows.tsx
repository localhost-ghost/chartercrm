/**
 * Variation C: "Balanced Rows"
 *
 * Same Folk CRM aesthetic but with better horizontal space distribution.
 * Key changes vs GroupedRows:
 *  - Status column uses auto width to hug content (no truncation)
 *  - Status column uses a compound segmented badge (primary | sub-status)
 *  - Lead cell shows name, lead ID, source, created date, and tags
 *  - Trip Details shows route, pax/type/dates, and client type / event type
 *  - Activity display in dedicated column (second position after Lead)
 *  - Column order: Lead → Activity → Status → Trip Details
 */

import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Button } from "../ui/button";
import {
  Search,
  MapPin,
  Calendar,
  Users,
  ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Lead,
  STATUS_CONFIG,
  STATUS_TO_PRIMARY,
  TRIP_TYPE_LABELS,
  shortDate,
  formatTimeAgo,
  type LeadActivity,
} from "./types";

// ── Activity display helpers ───────────────────────────────────

function toTitleCase(str: string) {
  return str
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

// ── "New" badge for untouched leads (no agent activity yet) ────

function NewBadge() {
  return (
    <span className="inline-flex items-center text-[12px] font-medium text-[#8B4A2B] bg-[#F2D2BD]/60 px-1.5 py-0 rounded-full border border-[#E8B998]/30 flex-shrink-0 whitespace-nowrap leading-[16px]">
      New
    </span>
  );
}

// ── Status Renderer: Compound segmented badge ─────────────────

function StatusBadge({ lead }: { lead: Lead }) {
  const statusCfg = STATUS_CONFIG[lead.status] || STATUS_CONFIG["Open"];
  const primaryStatus = STATUS_TO_PRIMARY[lead.status] || "Open";
  const isDistinct = lead.status !== primaryStatus;

  return (
    <div className="flex flex-col gap-0.5">
      <div className={cn(
        "inline-flex items-center w-fit rounded-full overflow-hidden border border-border/50",
        statusCfg.bg
      )}>
        {/* Primary segment */}
        <div
          className={cn(
            "inline-flex items-center gap-1.5 px-2.5 py-0.5 font-medium",
            statusCfg.text
          )}
          style={{ fontSize: '12px' }}
        >
          <div
            className={cn(
              "w-1.5 h-1.5 rounded-full flex-shrink-0",
              statusCfg.dot
            )}
          />
          <span className="whitespace-nowrap">
            {primaryStatus === "In Progress" ? "In Prog" : primaryStatus}
          </span>
        </div>
        {/* Sub-status segment (only when distinct from primary) */}
        {isDistinct && (
          <div
            className={cn(
              "inline-flex items-center gap-1 px-2.5 py-0.5 font-medium border-l border-white/50",
              statusCfg.text
            )}
            style={{ fontSize: '12px' }}
          >
            <span className="whitespace-nowrap">
              {statusCfg.shortLabel || lead.status}
            </span>
          </div>
        )}
      </div>
      {lead.status === "Lost" && lead.lostReason && (
        <span className="text-[12px] text-muted-foreground/70 truncate pl-0.5">
          {lead.lostReason}
        </span>
      )}
    </div>
  );
}

// ── Narrative Activity cell ────────────────────────────────────
// Natural-language style: "Client replied" / "You responded" / "Submitted"
// Unified dusty lavender accent bar (#b5a7c9)

function getNarrativeLabel(type: LeadActivity['type']): string {
  switch (type) {
    case 'client_responded': return 'Client replied';
    case 'agent_responded': return 'You responded';
    case 'created': return 'Submitted';
  }
}

function ActivityColumnCell({ activity }: { activity: LeadActivity }) {
  return (
    <div className="flex items-start gap-2 min-w-0">
      {/* Left accent bar — dusty lavender */}
      <div className="w-[3px] rounded-full flex-shrink-0 self-stretch min-h-[28px] bg-[#b5a7c9]/50" />
      <div className="flex flex-col min-w-0">
        <span className="text-foreground font-medium leading-tight" style={{ fontSize: '12px' }}>
          {getNarrativeLabel(activity.type)}
        </span>
        <span className="text-muted-foreground leading-tight" style={{ fontSize: '12px' }}>
          {formatTimeAgo(activity.minutesAgo)}
        </span>
      </div>
    </div>
  );
}

// -- Component ------------------------------------------------
interface BalancedRowsProps {
  leads: Lead[];
  onClearFilters: () => void;
  onLeadClick?: (leadId: string) => void;
}

export function BalancedRows({
  leads,
  onClearFilters,
  onLeadClick,
}: BalancedRowsProps) {
  const handleRowKeyDown = (
    event: React.KeyboardEvent<HTMLTableRowElement>,
    leadId: string
  ) => {
    if ((event.key === "Enter" || event.key === " ") && onLeadClick) {
      event.preventDefault();
      onLeadClick(leadId);
    }
  };

  return (
    <Table className="w-full">
      {/* Column widths: Lead | Activity | Status (auto) | Trip Details */}
      <colgroup>
        <col style={{ width: "22%" }} />
        <col style={{ width: "14%" }} />
        <col />
        <col />
      </colgroup>

      <TableHeader className="bg-muted/20 sticky top-0 z-10 backdrop-blur-sm">
        <TableRow className="hover:bg-transparent border-b border-border">
          <TableHead className="pl-6">
            <span className="text-[12px] font-medium text-muted-foreground uppercase tracking-wider">
              Lead
            </span>
          </TableHead>
          <TableHead>
            <span className="text-[12px] font-medium text-muted-foreground uppercase tracking-wider">
              Activity
            </span>
          </TableHead>
          <TableHead>
            <span className="text-[12px] font-medium text-muted-foreground uppercase tracking-wider">
              Status
            </span>
          </TableHead>
          <TableHead>
            <span className="text-[12px] font-medium text-muted-foreground uppercase tracking-wider">
              Trip Details
            </span>
          </TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {leads.length > 0 ? (
          leads.map((lead) => {
            const isSameDay =
              shortDate(lead.tripStart) === shortDate(lead.tripEnd);
            const tripLabel =
              TRIP_TYPE_LABELS[lead.tripType] || "One-Way";
            const isNew = lead.lastActivity?.type === 'created' && lead.status === 'Open';

            return (
              <TableRow
                key={lead.id}
                role="button"
                tabIndex={0}
                style={{ contentVisibility: "auto" }}
                className="group hover:bg-muted/20 border-b border-border/30 transition-colors cursor-pointer"
                onClick={() => onLeadClick?.(lead.id)}
                onKeyDown={(event) => handleRowKeyDown(event, lead.id)}
              >
                {/* Lead */}
                <TableCell className="py-2.5 pr-9 pl-6 align-middle" style={{ gap: '36px' }}>
                  <div className="flex flex-col gap-0.5 min-w-0">
                    {/* Name row with optional New badge */}
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="text-sm font-medium text-foreground leading-tight truncate">
                        {lead.name}
                      </span>
                      {isNew && <NewBadge />}
                    </div>
                    <div className="flex items-center gap-1.5 text-[12px] text-muted-foreground flex-wrap">
                      <span className="font-mono">{lead.id}</span>
                      <span className="text-muted-foreground/30">&middot;</span>
                      <span>{lead.source}</span>
                      <span className="text-muted-foreground/30">
                        &middot;
                      </span>
                      <span>{shortDate(lead.created)}</span>
                    </div>
                    {/* Tags */}
                    {lead.tags && lead.tags.length > 0 && (
                      <div className="flex items-center gap-1 mt-0.5">
                        {lead.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="px-1.5 py-0.5 rounded bg-primary/8 text-primary text-[12px] font-medium border border-primary/10"
                          >
                            {tag}
                          </span>
                        ))}
                        {lead.tags.length > 3 && (
                          <span className="text-[12px] text-muted-foreground">+{lead.tags.length - 3}</span>
                        )}
                      </div>
                    )}
                  </div>
                </TableCell>

                {/* Activity Column */}
                <TableCell className="py-2.5 pr-3 align-middle">
                  {lead.lastActivity ? (
                    <ActivityColumnCell activity={lead.lastActivity} />
                  ) : (
                    <span className="text-muted-foreground/50" style={{ fontSize: '12px' }}>—</span>
                  )}
                </TableCell>

                {/* Status — hugs content, no truncation */}
                <TableCell className="py-2.5 pr-12 align-middle whitespace-nowrap">
                  <StatusBadge lead={lead} />
                </TableCell>

                {/* Trip Details */}
                <TableCell className="py-2.5 pr-3 overflow-hidden align-middle">
                  <div className="flex flex-col gap-1 min-w-0">
                    {/* Route */}
                    <div className="flex items-center gap-1.5 text-sm min-w-0">
                      <MapPin className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
                      <span
                        className="text-foreground truncate"
                        title={lead.fromLoc}
                      >
                        {lead.fromLoc}
                      </span>
                      <ArrowRight className="h-3 w-3 text-muted-foreground/60 flex-shrink-0" />
                      <span
                        className="text-foreground truncate"
                        title={lead.toLoc}
                      >
                        {lead.toLoc}
                      </span>
                    </div>
                    {/* Trip type + Pax + Dates */}
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1 text-[12px] font-medium text-muted-foreground bg-muted/60 px-1.5 py-0.5 rounded border border-border/40 flex-shrink-0">
                        <Users className="h-2.5 w-2.5" />
                        {lead.pax}
                      </span>
                      <span className="text-[12px] font-medium text-muted-foreground bg-muted/60 px-1.5 py-0.5 rounded border border-border/40 flex-shrink-0 whitespace-nowrap">
                        {tripLabel}
                      </span>
                      <Calendar className="h-3 w-3 flex-shrink-0" />
                      <span>
                        {lead.tripStart}
                        {lead.tripType !== "one-way" &&
                          lead.tripEnd && (
                            <>
                              {" \u2013 "}
                              {isSameDay
                                ? lead.tripEnd
                                    .split(", ")
                                    .slice(1)
                                    .join(", ")
                                : lead.tripEnd}
                            </>
                          )}
                      </span>
                    </div>
                    {/* Client type & Event type */}
                    {(lead.clientType || lead.eventType) && (
                      <div className="flex items-center gap-1.5 text-[12px] text-muted-foreground/80">
                        <span>
                          {[lead.clientType, lead.eventType].filter(Boolean).map(s => toTitleCase(s!)).join(' \u2013 ')}
                        </span>
                      </div>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            );
          })
        ) : (
          <TableRow>
            <TableCell colSpan={4} className="h-32 text-center">
              <div className="flex flex-col items-center gap-2 text-muted-foreground">
                <Search className="h-8 w-8 opacity-20" />
                <p className="text-sm">
                  No leads found matching your filters.
                </p>
                <Button
                  variant="link"
                  onClick={onClearFilters}
                  className="h-auto p-0 text-primary text-xs"
                >
                  Clear all filters
                </Button>
              </div>
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}
