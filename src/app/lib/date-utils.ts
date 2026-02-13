import { isValid, parse } from "date-fns";

const DATE_FORMATS = [
  "MMM dd, yyyy hh:mm a",
  "MMM d, yyyy hh:mm a",
  "MMM dd, hh:mm a",
  "MMM d, hh:mm a",
  "MMM dd, yyyy",
  "MMM d, yyyy",
  "MMM dd",
  "MMM d",
  "yyyy-MM-dd'T'HH:mm",
  "yyyy-MM-dd HH:mm",
  "yyyy-MM-dd",
] as const;

export function parseLooseDateTime(input: string): number | null {
  const value = input.trim();
  if (!value) return null;

  for (const fmt of DATE_FORMATS) {
    const parsed = parse(value, fmt, new Date());
    if (isValid(parsed)) {
      return parsed.getTime();
    }
  }

  const fallback = new Date(value);
  return Number.isNaN(fallback.getTime()) ? null : fallback.getTime();
}
