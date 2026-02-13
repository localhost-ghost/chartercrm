import { describe, expect, it } from "vitest";

import type { Lead } from "../table-variants/types";
import { applyFilters, type FilterCondition, type FilterGroup } from "./filter-types";

function makeLead(overrides: Partial<Lead> = {}): Lead {
  return {
    id: "lead-1",
    name: "Alice",
    phone: "+1 (555) 222-3333",
    email: "alice@example.com",
    created: "2025-01-01",
    tripType: "one-way",
    tripStart: "2025-02-01T09:30",
    tripEnd: "2025-02-01T17:30",
    fromLoc: "San Francisco",
    toLoc: "San Jose",
    pax: 42,
    source: "Form",
    status: "Open",
    ...overrides,
  };
}

function condition(partial: Partial<FilterCondition>): FilterCondition {
  return {
    id: partial.id ?? "c1",
    field: partial.field ?? "status",
    operator: partial.operator ?? "is",
    value: partial.value ?? "Open",
  };
}

function group(conditions: FilterCondition[], logic: "and" | "or" = "and"): FilterGroup {
  return {
    id: "g1",
    logic,
    conditions,
  };
}

describe("applyFilters", () => {
  it("returns true when no groups exist", () => {
    const lead = makeLead();
    expect(applyFilters(lead, [], "and")).toBe(true);
  });

  it("applies AND logic within a group", () => {
    const lead = makeLead();
    const groups = [
      group([
        condition({ id: "c1", field: "status", operator: "is", value: "Open" }),
        condition({ id: "c2", field: "fromLoc", operator: "contains", value: "fran" }),
      ]),
    ];

    expect(applyFilters(lead, groups, "and")).toBe(true);
  });

  it("applies top-level OR across groups", () => {
    const lead = makeLead();
    const groups = [
      group([
        condition({ id: "c1", field: "status", operator: "is", value: "Lost" }),
      ]),
      group([
        condition({ id: "c2", field: "source", operator: "is", value: "Form" }),
      ]),
    ];

    expect(applyFilters(lead, groups, "or")).toBe(true);
    expect(applyFilters(lead, groups, "and")).toBe(false);
  });

  it("handles date 'is' by calendar day", () => {
    const lead = makeLead({ tripStart: "2025-02-01T09:30" });
    const groups = [
      group([
        condition({
          id: "c1",
          field: "tripStart",
          operator: "is",
          value: "2025-02-01",
        }),
      ]),
    ];

    expect(applyFilters(lead, groups, "and")).toBe(true);
  });

  it("supports is_empty and is_not_empty operators", () => {
    const lead = makeLead({ clientType: "" });
    const emptyGroup = [
      group([
        condition({
          id: "c1",
          field: "clientType",
          operator: "is_empty",
          value: "",
        }),
      ]),
    ];
    const notEmptyGroup = [
      group([
        condition({
          id: "c2",
          field: "status",
          operator: "is_not_empty",
          value: "",
        }),
      ]),
    ];

    expect(applyFilters(lead, emptyGroup, "and")).toBe(true);
    expect(applyFilters(lead, notEmptyGroup, "and")).toBe(true);
  });
});
