import { describe, expect, it } from "vitest";

import {
  INITIAL_FORM,
  combineDateAndTime,
  formatPhoneNumber,
  getTripDateLabels,
  needsReturnDate,
  needsReturnTime,
  validateAddLeadForm,
  type FormData,
} from "./form-schema";

function validForm(overrides: Partial<FormData> = {}): FormData {
  return {
    ...INITIAL_FORM,
    name: "Jane Smith",
    phone: "+1 (555) 777-8888",
    email: "jane@example.com",
    tripType: "same-day-round",
    fromLoc: "San Francisco",
    toLoc: "San Jose",
    travelDate: "2025-03-01",
    pickupTime: "08:00",
    returnDate: "",
    returnTime: "12:00",
    pax: "35",
    source: "Form",
    status: "Open",
    clientType: "Corporate",
    eventType: "Conferences",
    priority: "High",
    ...overrides,
  };
}

describe("form-schema contract", () => {
  it("enforces return date/time requirements by trip type", () => {
    expect(needsReturnDate("one-way")).toBe(false);
    expect(needsReturnDate("two-one-ways")).toBe(true);
    expect(needsReturnDate("multi-day")).toBe(true);

    expect(needsReturnTime("one-way")).toBe(false);
    expect(needsReturnTime("same-day-round")).toBe(true);
  });

  it("accepts a valid same-day-round payload", () => {
    expect(validateAddLeadForm(validForm())).toEqual([]);
  });

  it("rejects same-day-round return time at/before pickup", () => {
    const errors = validateAddLeadForm(
      validForm({ tripType: "same-day-round", pickupTime: "10:00", returnTime: "09:00" })
    );

    expect(errors).toContainEqual({
      field: "returnTime",
      message: "Return time must be after pickup",
    });
  });

  it("rejects multi-day end date not after start date", () => {
    const errors = validateAddLeadForm(
      validForm({
        tripType: "multi-day",
        travelDate: "2025-03-10",
        returnDate: "2025-03-10",
        returnTime: "08:00",
      })
    );

    expect(errors).toContainEqual({
      field: "returnDate",
      message: "End date must be after start date",
    });
  });

  it("accepts two-one-ways when return date equals travel date", () => {
    const errors = validateAddLeadForm(
      validForm({
        tripType: "two-one-ways",
        travelDate: "2025-03-10",
        returnDate: "2025-03-10",
        pickupTime: "08:00",
        returnTime: "09:00",
      })
    );

    expect(errors.find((error) => error.field === "returnDate")).toBeUndefined();
  });

  it("formats date/time and phone consistently", () => {
    expect(combineDateAndTime("2025-03-01", "14:30")).toBe("Mar 01, 02:30 PM");
    expect(formatPhoneNumber("4155551212")).toBe("+1 (415) 555-1212");
    expect(formatPhoneNumber("14155551212")).toBe("+1 (415) 555-1212");
    expect(formatPhoneNumber("+44 20 7946 0018")).toBe("+44 20 7946 0018");
  });

  it("returns trip date labels by trip type", () => {
    expect(getTripDateLabels("multi-day")).toEqual({
      dateLabel: "Start Date",
      timeLabel: "Start Time",
      returnDateLabel: "End Date",
      returnTimeLabel: "End Time",
    });
  });
});
