import { format } from "date-fns";
import { ALL_STATUSES } from "../table-variants/types";

export const TRIP_TYPES = [
  { value: "one-way", label: "One-Way" },
  { value: "same-day-round", label: "Same-Day RT" },
  { value: "two-one-ways", label: "Two One-Ways" },
  { value: "multi-day", label: "Multi-Day" },
] as const;

export const SOURCES = ["Form", "Referral", "Phone", "Chat"] as const;
export const STATUSES = [...ALL_STATUSES];
export const NONE_OPTION_VALUE = "__none__";

export type TripType = (typeof TRIP_TYPES)[number]["value"];

export interface FormData {
  name: string;
  phone: string;
  email: string;
  tripType: TripType;
  fromLoc: string;
  toLoc: string;
  travelDate: string;
  pickupTime: string;
  returnDate: string;
  returnTime: string;
  pax: string;
  source: string;
  status: string;
  clientType: string;
  eventType: string;
  priority: string;
  tags: string[];
}

export type FormField = keyof Omit<FormData, "tags">;

export interface FieldError {
  field: FormField | "tags";
  message: string;
}

export const INITIAL_FORM: FormData = {
  name: "",
  phone: "",
  email: "",
  tripType: "one-way",
  fromLoc: "",
  toLoc: "",
  travelDate: "",
  pickupTime: "",
  returnDate: "",
  returnTime: "",
  pax: "",
  source: "",
  status: "Open",
  clientType: "",
  eventType: "",
  priority: "",
  tags: [],
};

function validatePhone(phone: string): boolean {
  const stripped = phone.replace(/[\s()\-+.]/g, "");
  return /^\d{7,15}$/.test(stripped);
}

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function needsReturnDate(tripType: TripType): boolean {
  return tripType === "two-one-ways" || tripType === "multi-day";
}

export function needsReturnTime(tripType: TripType): boolean {
  return tripType !== "one-way";
}

export function validateAddLeadForm(data: FormData): FieldError[] {
  const errors: FieldError[] = [];

  if (!data.name.trim()) {
    errors.push({ field: "name", message: "Contact name is required" });
  } else if (data.name.trim().length < 2) {
    errors.push({ field: "name", message: "Name must be at least 2 characters" });
  }

  if (!data.phone.trim()) {
    errors.push({ field: "phone", message: "Phone number is required" });
  } else if (!validatePhone(data.phone)) {
    errors.push({ field: "phone", message: "Enter a valid phone number" });
  }

  if (!data.email.trim()) {
    errors.push({ field: "email", message: "Email address is required" });
  } else if (!validateEmail(data.email)) {
    errors.push({ field: "email", message: "Enter a valid email address" });
  }

  if (!data.fromLoc.trim()) {
    errors.push({ field: "fromLoc", message: "Pickup location is required" });
  }
  if (!data.toLoc.trim()) {
    errors.push({ field: "toLoc", message: "Dropoff location is required" });
  }

  if (!data.travelDate) {
    errors.push({ field: "travelDate", message: "Travel date is required" });
  }
  if (!data.pickupTime) {
    errors.push({ field: "pickupTime", message: "Pickup time is required" });
  }

  if (needsReturnDate(data.tripType) && !data.returnDate) {
    errors.push({ field: "returnDate", message: "Return date is required" });
  }
  if (needsReturnTime(data.tripType) && !data.returnTime) {
    errors.push({ field: "returnTime", message: "Return time is required" });
  }

  if (data.tripType === "same-day-round" && data.pickupTime && data.returnTime) {
    if (data.returnTime <= data.pickupTime) {
      errors.push({ field: "returnTime", message: "Return time must be after pickup" });
    }
  }

  if (needsReturnDate(data.tripType) && data.travelDate && data.returnDate) {
    if (data.tripType === "multi-day" && data.returnDate <= data.travelDate) {
      errors.push({ field: "returnDate", message: "End date must be after start date" });
    }
    if (data.tripType === "two-one-ways" && data.returnDate < data.travelDate) {
      errors.push({ field: "returnDate", message: "Return date can't be before travel date" });
    }
  }

  if (!data.pax.trim()) {
    errors.push({ field: "pax", message: "Passenger count is required" });
  } else {
    const paxNum = Number(data.pax);
    if (Number.isNaN(paxNum) || !Number.isInteger(paxNum) || paxNum < 1) {
      errors.push({ field: "pax", message: "Enter a whole number of at least 1" });
    } else if (paxNum > 500) {
      errors.push({ field: "pax", message: "Maximum 500 passengers per lead" });
    }
  }

  if (!data.source) {
    errors.push({ field: "source", message: "Lead source is required" });
  }

  return errors;
}

export function combineDateAndTime(date: string, time: string): string {
  if (!date || !time) return "";
  const parsed = new Date(`${date}T${time}`);
  return format(parsed, "MMM dd, hh:mm a");
}

export function formatPhoneNumber(raw: string): string {
  const stripped = raw.replace(/\D/g, "");
  if (stripped.length === 10) {
    return `+1 (${stripped.slice(0, 3)}) ${stripped.slice(3, 6)}-${stripped.slice(6)}`;
  }
  if (stripped.length === 11 && stripped.startsWith("1")) {
    return `+1 (${stripped.slice(1, 4)}) ${stripped.slice(4, 7)}-${stripped.slice(7)}`;
  }
  return raw;
}

export interface TripDateLabels {
  dateLabel: string;
  timeLabel: string;
  returnDateLabel: string;
  returnTimeLabel: string;
}

const DATE_LABEL_MAP: Record<TripType, TripDateLabels> = {
  "one-way": {
    dateLabel: "Travel Date",
    timeLabel: "Pickup Time",
    returnDateLabel: "",
    returnTimeLabel: "",
  },
  "same-day-round": {
    dateLabel: "Travel Date",
    timeLabel: "Pickup Time",
    returnDateLabel: "",
    returnTimeLabel: "Return Time",
  },
  "two-one-ways": {
    dateLabel: "Outbound Date",
    timeLabel: "Pickup Time",
    returnDateLabel: "Return Date",
    returnTimeLabel: "Return Time",
  },
  "multi-day": {
    dateLabel: "Start Date",
    timeLabel: "Start Time",
    returnDateLabel: "End Date",
    returnTimeLabel: "End Time",
  },
};

export function getTripDateLabels(tripType: TripType): TripDateLabels {
  return DATE_LABEL_MAP[tripType] ?? DATE_LABEL_MAP["one-way"];
}
