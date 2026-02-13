/**
 * Variation B: "Grouped Rows"
 * 
 * Folk CRM / Superhuman inspired. Information grouped by meaning rather than by field.
 * Fewer columns, two-line rows. Trip details are the visual focus since that's
 * what the agent needs to understand the deal at a glance.
 * Contact as hover-reveal action buttons. Status has more visual weight.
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
  ArrowUpDown,
  MapPin,
  Calendar,
  Users,
  ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Lead, STATUS_CONFIG, STATUS_TO_PRIMARY, TRIP_TYPE_LABELS, PRIORITY_CONFIG, shortDate, shortLoc } from "./types";
import { LeadHoverCard } from "./LeadHoverCard";

// ── Avatar helpers ────────────────────────────────────────────
const AVATAR_COLORS = [
  { bg: "bg-[#dce8df]", text: "text-[#3d5a44]" },   // Sage
  { bg: "bg-[#d6e4ed]", text: "text-[#3a5268]" },   // Mist
  { bg: "bg-[#e5dbd2]", text: "text-[#6b4f3a]" },   // Clay
  { bg: "bg-[#ddd6e8]", text: "text-[#524068]" },   // Lavender
  { bg: "bg-[#e8ddd6]", text: "text-[#685640]" },   // Sand
  { bg: "bg-[#d6e8e5]", text: "text-[#3a6860]" },   // Teal
];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

function hashName(name: string): number {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash);
}

interface GroupedRowsProps {
  leads: Lead[];
  onClearFilters: () => void;
  onLeadClick?: (leadId: string) => void;
}

export function GroupedRows({ leads, onClearFilters, onLeadClick }: GroupedRowsProps) {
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
    <Table>
      <TableHeader className="bg-muted/20 sticky top-0 z-10 backdrop-blur-sm">
        <TableRow className="hover:bg-transparent border-b border-border">
          <TableHead className="w-[48px] pl-5" />
          <TableHead className="min-w-[220px]">
            <Button variant="ghost" size="sm" className="-ml-3 h-7 text-[11px] font-medium hover:bg-transparent text-muted-foreground uppercase tracking-wider">
              Lead <ArrowUpDown className="ml-1.5 h-3 w-3" />
            </Button>
          </TableHead>
          <TableHead className="w-[140px]">
            <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider">Status</span>
          </TableHead>
          <TableHead className="min-w-[340px]">
            <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider">Trip Details</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {leads.length > 0 ? (
          leads.map((lead) => {
            const status = STATUS_CONFIG[lead.status] || STATUS_CONFIG['Open'];
            const isSameDay = shortDate(lead.tripStart) === shortDate(lead.tripEnd);
            const initials = getInitials(lead.name);
            const colorIdx = hashName(lead.name) % AVATAR_COLORS.length;
            const avatarColor = AVATAR_COLORS[colorIdx];
            const priorityCfg = lead.priority ? PRIORITY_CONFIG[lead.priority] : null;
            const tripLabel = TRIP_TYPE_LABELS[lead.tripType] || "One-Way";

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
                {/* Avatar */}
                <TableCell className="pl-5 align-top pt-3.5">
                  <LeadHoverCard lead={lead}>
                    <div
                      className={cn(
                        "w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-medium select-none cursor-pointer hover:ring-2 hover:ring-primary/30 transition-shadow",
                        avatarColor.bg, avatarColor.text
                      )}
                      title={lead.name}
                      onClick={e => e.stopPropagation()}
                    >
                      {initials}
                    </div>
                  </LeadHoverCard>
                </TableCell>

                {/* Lead: Name + meta info line + tags */}
                <TableCell className="align-top pt-3.5 pl-4">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-foreground leading-tight">{lead.name}</span>
                      {/* Priority indicator */}
                      {priorityCfg && (
                        <span
                          className={cn(
                            "inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-medium",
                            priorityCfg.bg, priorityCfg.text
                          )}
                        >
                          <div className={cn("w-1 h-1 rounded-full", priorityCfg.dot)} />
                          {lead.priority}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[10px] text-muted-foreground font-mono">{lead.id}</span>
                      <span className="text-muted-foreground/30">·</span>
                      <span className="text-[10px] text-muted-foreground">{lead.source}</span>
                      <span className="text-muted-foreground/30">·</span>
                      <span className="text-[10px] text-muted-foreground">{shortDate(lead.created)}</span>
                      {/* Client type */}
                      {lead.clientType && (
                        <>
                          <span className="text-muted-foreground/30">·</span>
                          <span className="text-[10px] text-muted-foreground">{lead.clientType}</span>
                        </>
                      )}
                    </div>
                    {/* Tags row */}
                    {lead.tags && lead.tags.length > 0 && (
                      <div className="flex items-center gap-1 mt-0.5">
                        {lead.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="px-1.5 py-0.5 rounded bg-primary/8 text-primary text-[9px] font-medium border border-primary/10"
                          >
                            {tag}
                          </span>
                        ))}
                        {lead.tags.length > 3 && (
                          <span className="text-[9px] text-muted-foreground">+{lead.tags.length - 3}</span>
                        )}
                      </div>
                    )}
                  </div>
                </TableCell>

                {/* Status - prominent badge */}
                <TableCell className="align-top pt-3.5">
                  <div className="flex flex-col gap-1">
                    <div
                      className={cn(
                        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-sm font-medium",
                        status.bg, status.text
                      )}
                    >
                      <div className={cn("w-1.5 h-1.5 rounded-full", status.dot)} />
                      {status.shortLabel || lead.status}
                    </div>
                    {/* Show lost reason if applicable */}
                    {lead.status === 'Lost' && lead.lostReason && (
                      <span className="text-[10px] text-muted-foreground/70 pl-1 truncate max-w-[110px]">
                        {lead.lostReason}
                      </span>
                    )}
                  </div>
                </TableCell>

                {/* Trip Details: Trip type + Route + Dates */}
                <TableCell className="align-top pt-3">
                  <div className="flex flex-col gap-1.5">
                    {/* Route */}
                    <div className="flex items-center gap-1.5 text-sm">
                      <MapPin className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
                      <span className="text-foreground truncate max-w-[110px]" title={lead.fromLoc}>
                        {shortLoc(lead.fromLoc)}
                      </span>
                      <ArrowRight className="h-3 w-3 text-muted-foreground/60 flex-shrink-0" />
                      <span className="text-foreground truncate max-w-[110px]" title={lead.toLoc}>
                        {shortLoc(lead.toLoc)}
                      </span>
                    </div>
                    {/* Trip type + Pax + Dates */}
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1 text-[9px] font-medium text-muted-foreground bg-muted/60 px-1.5 py-0.5 rounded border border-border/40 flex-shrink-0">
                        <Users className="h-2.5 w-2.5" />
                        {lead.pax}
                      </span>
                      <span className="text-[9px] font-medium text-muted-foreground bg-muted/60 px-1.5 py-0.5 rounded border border-border/40 flex-shrink-0">
                        {tripLabel}
                      </span>
                      <Calendar className="h-3 w-3 flex-shrink-0" />
                      <span>
                        {lead.tripStart}
                        {lead.tripType !== 'one-way' && lead.tripEnd && (
                          <>
                            {isSameDay ? ` – ${lead.tripEnd.split(', ').slice(1).join(', ')}` : ` – ${lead.tripEnd}`}
                          </>
                        )}
                      </span>
                    </div>
                    {/* Event type if present */}
                    {lead.eventType && (
                      <div className="flex items-center gap-1 text-[10px] text-muted-foreground/80">
                        <span className="text-muted-foreground/40">Event:</span>
                        <span>{lead.eventType}</span>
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
                <p className="text-sm">No leads found matching your filters.</p>
                <Button variant="link" onClick={onClearFilters} className="h-auto p-0 text-primary text-xs">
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
