const LEAD_ID_RE = /^LEAD-(\d+)$/i;

export function createNextLeadId(existingLeadIds: string[]): string {
  let max = 0;

  for (const id of existingLeadIds) {
    const match = id.match(LEAD_ID_RE);
    if (!match) continue;
    const value = Number.parseInt(match[1], 10);
    if (!Number.isNaN(value)) {
      max = Math.max(max, value);
    }
  }

  return `LEAD-${String(max + 1).padStart(3, "0")}`;
}

export function cleanOptionalString(value: string): string | undefined {
  const trimmed = value.trim();
  return trimmed ? trimmed : undefined;
}
