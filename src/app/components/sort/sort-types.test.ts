import { describe, expect, it } from "vitest";

import type { Lead } from "../table-variants/types";
import { applySortRules, type SortRule } from "./sort-types";

function makeLead(overrides: Partial<Lead> = {}): Lead {
  return {
    id: "lead-default",
    name: "Alpha",
    phone: "+1 (555) 100-0000",
    email: "lead@example.com",
    created: "2025-01-01T10:00",
    tripType: "one-way",
    tripStart: "2025-03-10T08:00",
    tripEnd: "2025-03-10T12:00",
    fromLoc: "A",
    toLoc: "B",
    pax: 20,
    source: "Form",
    status: "Open",
    priority: "Medium",
    ...overrides,
  };
}

function ids(leads: Lead[]): string[] {
  return leads.map((lead) => lead.id);
}

describe("applySortRules", () => {
  it("returns original array reference when no rules are provided", () => {
    const leads = [makeLead({ id: "a" }), makeLead({ id: "b" })];
    const sorted = applySortRules(leads, []);

    expect(sorted).toBe(leads);
  });

  it("sorts by created desc (newest first)", () => {
    const leads = [
      makeLead({ id: "old", created: "2025-01-01T10:00" }),
      makeLead({ id: "new", created: "2025-03-01T10:00" }),
      makeLead({ id: "mid", created: "2025-02-01T10:00" }),
    ];

    const rules: SortRule[] = [{ field: "created", direction: "desc" }];
    expect(ids(applySortRules(leads, rules))).toEqual(["new", "mid", "old"]);
  });

  it("sorts by priority desc using ordinal map", () => {
    const leads = [
      makeLead({ id: "low", priority: "Low" }),
      makeLead({ id: "high", priority: "High" }),
      makeLead({ id: "med", priority: "Medium" }),
    ];

    const rules: SortRule[] = [{ field: "priority", direction: "desc" }];
    expect(ids(applySortRules(leads, rules))).toEqual(["high", "med", "low"]);
  });

  it("supports multi-level sort rules", () => {
    const leads = [
      makeLead({ id: "b", status: "Open", name: "Bravo" }),
      makeLead({ id: "a", status: "Open", name: "Alpha" }),
      makeLead({ id: "c", status: "Won", name: "Charlie" }),
    ];

    const rules: SortRule[] = [
      { field: "status", direction: "asc" },
      { field: "name", direction: "asc" },
    ];

    expect(ids(applySortRules(leads, rules))).toEqual(["a", "b", "c"]);
  });
});
