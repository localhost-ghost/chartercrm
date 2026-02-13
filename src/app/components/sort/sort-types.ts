/**
 * Sort types, field definitions, and comparator logic for the Leads table.
 *
 * Sort fields chosen for a bus charter brokerage sales agent:
 *  - Created:    Speed-to-lead — respond to the freshest inbound first
 *  - Trip Date:  Upcoming departures that need quotes / confirmations
 *  - Passengers: Revenue proxy — more pax = more buses = bigger deal
 *  - Priority:   Work the hottest leads before they cool off
 *  - Status:     Pipeline progression (Open → Contracted → Closed)
 *  - Name:       Quick alphabetical lookup
 */

import type { Lead } from "../table-variants/types";
import { parseLooseDateTime } from "../../lib/date-utils";

// ── Sort field enum ──────────────────────────────────────────
export type SortField =
  | "created"
  | "tripStart"
  | "pax"
  | "priority"
  | "status"
  | "name";

export type SortDirection = "asc" | "desc";

export interface SortRule {
  field: SortField;
  direction: SortDirection;
}

// ── Field metadata ───────────────────────────────────────────
export const SORT_FIELD_META: Record<
  SortField,
  { label: string; shortLabel: string; icon: string; defaultDir: SortDirection; ascLabel: string; descLabel: string }
> = {
  created:   { label: "Created",      shortLabel: "Newest",    icon: "clock",      defaultDir: "desc", ascLabel: "Oldest first",  descLabel: "Newest first" },
  tripStart: { label: "Trip Date",    shortLabel: "Trip Date", icon: "calendar",   defaultDir: "asc",  ascLabel: "Soonest first", descLabel: "Latest first" },
  pax:       { label: "Passengers",   shortLabel: "Pax",       icon: "users",      defaultDir: "desc", ascLabel: "Fewest first",  descLabel: "Most first" },
  priority:  { label: "Priority",     shortLabel: "Priority",  icon: "flag",       defaultDir: "desc", ascLabel: "Low → High",    descLabel: "High → Low" },
  status:    { label: "Status",       shortLabel: "Status",    icon: "circle-dot", defaultDir: "asc",  ascLabel: "Open \u2192 Closed",    descLabel: "Closed \u2192 Open" },
  name:      { label: "Name",         shortLabel: "A → Z",     icon: "user",       defaultDir: "asc",  ascLabel: "A → Z",         descLabel: "Z → A" },
};

export const SORT_FIELDS: SortField[] = [
  "created",
  "tripStart",
  "pax",
  "priority",
  "status",
  "name",
];

// ── Ordinal maps for non-trivial sorts ───────────────────────
const PRIORITY_ORDER: Record<string, number> = {
  High: 3,
  Medium: 2,
  Low: 1,
};

const STATUS_ORDER: Record<string, number> = {
  'Open': 0,
  'Awaiting Details': 1,
  'Quoted - Not Contacted': 2,
  'Quoted - In Response': 3,
  'Negotiate/Review': 4,
  'Contracted/Invoiced': 5,
  'Won': 6,
  'Lost': 7,
  'Spam': 8,
};

// ── Parse flexible date strings to sortable epoch millis ─────
function parseDateStr(s: string): number {
  const parsed = parseLooseDateTime(s);
  return parsed ?? 0;
}

// ── Get sortable value from a lead ───────────────────────────
function getSortValue(lead: Lead, field: SortField): number | string {
  switch (field) {
    case "created":
      return parseDateStr(lead.created);
    case "tripStart":
      return parseDateStr(lead.tripStart);
    case "pax":
      return lead.pax;
    case "priority":
      return PRIORITY_ORDER[lead.priority ?? ""] ?? 0;
    case "status":
      return STATUS_ORDER[lead.status] ?? 99;
    case "name":
      return lead.name.toLowerCase();
    default:
      return 0;
  }
}

// ── Single-rule comparator ───────────────────────────────────
function compareByRule(a: Lead, b: Lead, rule: SortRule): number {
  const va = getSortValue(a, rule.field);
  const vb = getSortValue(b, rule.field);
  let cmp = 0;
  if (typeof va === "number" && typeof vb === "number") {
    cmp = va - vb;
  } else {
    cmp = String(va).localeCompare(String(vb));
  }
  return rule.direction === "desc" ? -cmp : cmp;
}

// ── Apply sort rules (supports multi-level) ──────────────────
export function applySortRules(leads: Lead[], rules: SortRule[]): Lead[] {
  if (rules.length === 0) return leads;
  return [...leads].sort((a, b) => {
    for (const rule of rules) {
      const cmp = compareByRule(a, b, rule);
      if (cmp !== 0) return cmp;
    }
    return 0;
  });
}
