export interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  created: string;
  tripType: 'one-way' | 'same-day-round' | 'two-one-ways' | 'multi-day';
  tripStart: string;
  tripEnd: string;
  fromLoc: string;
  toLoc: string;
  pax: number;
  source: string;
  status: string;
  lostReason?: string;
  // Classification (optional — filled after first contact)
  clientType?: string;
  eventType?: string;
  priority?: 'Low' | 'Medium' | 'High';
  tags?: string[];
  // Activity tracking
  lastActivity?: LeadActivity;
}

export const TRIP_TYPE_LABELS: Record<string, string> = {
  'one-way': 'One-Way',
  'same-day-round': 'Same-Day RT',
  'two-one-ways': 'Two One-Ways',
  'multi-day': 'Multi-Day',
};

export const PRIORITY_CONFIG: Record<string, { dot: string; bg: string; text: string }> = {
  'High':   { dot: 'bg-[#C47A5A]', bg: 'bg-[#F2D2BD]/40', text: 'text-[#8B4A2B]' },   // Coral
  'Medium': { dot: 'bg-[#BFA46A]', bg: 'bg-[#F5E6CA]/40', text: 'text-[#7A6330]' },   // Sand
  'Low':    { dot: 'bg-[#7FA3A6]', bg: 'bg-[#D6E4E5]/40', text: 'text-[#4A6D70]' },   // Blue
};

export const CLIENT_TYPES = [
  'Personal', 'University', 'K-12', 'NPO', 'Church',
  'Corporate', 'Travel Agent', 'Wedding', 'Airport', 'Others',
] as const;

export const EVENT_TYPES = [
  'Conferences', 'Vacation/Cruise', 'Party/Winery', 'Camp',
  'Field Trip', 'Concert', 'Sports', 'Religious', 'Political/Unknown',
] as const;

// ── New Status Hierarchy ────────────────────────────────────
export type PrimaryStatus = 'Open' | 'In Progress' | 'Closed';

// Primary → Sub-statuses mapping
export const STATUS_HIERARCHY: Record<PrimaryStatus, string[]> = {
  'Open': ['Open'],
  'In Progress': [
    'Quoted - In Response',
    'Quoted - Not Contacted',
    'Negotiate/Review',
    'Contracted/Invoiced',
    'Awaiting Details',
  ],
  'Closed': ['Won', 'Lost', 'Spam'],
};

// Reverse lookup: sub-status → primary status
export const STATUS_TO_PRIMARY: Record<string, PrimaryStatus> = {};
for (const [primary, subs] of Object.entries(STATUS_HIERARCHY)) {
  for (const sub of subs) {
    STATUS_TO_PRIMARY[sub] = primary as PrimaryStatus;
  }
}

// All possible sub-status values (flat list)
export const ALL_STATUSES: string[] = Object.values(STATUS_HIERARCHY).flat();

// Helper: get primary status from any sub-status
export function getPrimaryStatus(subStatus: string): PrimaryStatus {
  return STATUS_TO_PRIMARY[subStatus] || 'Open';
}

// Primary status color config — using defined pastel palette
export const PRIMARY_STATUS_CONFIG: Record<PrimaryStatus, { dot: string; bg: string; text: string }> = {
  'Open':        { dot: 'bg-[#9BA5A6]', bg: 'bg-[#d6e4e5]', text: 'text-[#4A6D70]' },   // Custom Mist
  'In Progress': { dot: 'bg-[#7B9B7D]', bg: 'bg-[#dae5d0]', text: 'text-[#3D5A44]' },   // Custom Sage Green
  'Closed':      { dot: 'bg-[#8A7D73]', bg: 'bg-[#d7cec7]', text: 'text-[#5C4F45]' },   // Clay
};

// Sub-status color config — using defined pastel palette
// Open uses Mist (#d6e4e5), In Progress uses Sage (#dae5d0), Won uses Sage, Lost & Spam use Clay
export const STATUS_CONFIG: Record<string, { dot: string; bg: string; text: string; label: string; shortLabel?: string }> = {
  // Open → Mist (#d6e4e5)
  'Open':                    { dot: 'bg-[#9BA5A6]', bg: 'bg-[#d6e4e5]', text: 'text-[#4A6D70]', label: 'Open' },
  // In Progress → Sage Green (#dae5d0) (all sub-statuses unified)
  'Quoted - In Response':    { dot: 'bg-[#7B9B7D]', bg: 'bg-[#dae5d0]', text: 'text-[#3D5A44]', label: 'Quoted - In Response',    shortLabel: 'Quoted (IR)' },
  'Quoted - Not Contacted':  { dot: 'bg-[#7B9B7D]', bg: 'bg-[#dae5d0]', text: 'text-[#3D5A44]', label: 'Quoted - Not Contacted',  shortLabel: 'Quoted (NC)' },
  'Negotiate/Review':        { dot: 'bg-[#7B9B7D]', bg: 'bg-[#dae5d0]', text: 'text-[#3D5A44]', label: 'Negotiate/Review',        shortLabel: 'Negotiate' },
  'Contracted/Invoiced':     { dot: 'bg-[#7B9B7D]', bg: 'bg-[#dae5d0]', text: 'text-[#3D5A44]', label: 'Contracted/Invoiced',     shortLabel: 'Contracted' },
  'Awaiting Details':        { dot: 'bg-[#7B9B7D]', bg: 'bg-[#dae5d0]', text: 'text-[#3D5A44]', label: 'Awaiting Details' },
  // Closed → Clay for Won, Lost & Spam
  'Won':                     { dot: 'bg-[#8A7D73]', bg: 'bg-[#d7cec7]', text: 'text-[#5C4F45]', label: 'Won' },
  'Lost':                    { dot: 'bg-[#8A7D73]', bg: 'bg-[#d7cec7]', text: 'text-[#5C4F45]', label: 'Lost' },
  'Spam':                    { dot: 'bg-[#8A7D73]', bg: 'bg-[#d7cec7]', text: 'text-[#5C4F45]', label: 'Spam' },
};

// ── Lost Reasons ────────────────────────────────────────────
export const LOST_REASONS = [
  'Customer Indecision',
  'Low on Budget',
  'Loss to Competitor',
  'No Longer Needed',
  'Unable to Establish Contact',
  'Unserviceable Area',
  'Rental',
  'Unable to Procure',
] as const;

export const SOURCE_CONFIG: Record<string, { icon: string; label: string }> = {
  'Form':     { icon: '\u{1F4DD}', label: 'Form' },
  'Referral': { icon: '\u{1F91D}', label: 'Referral' },
  'Phone':    { icon: '\u{1F4DE}', label: 'Phone' },
  'Chat':     { icon: '\u{1F4AC}', label: 'Chat' },
};

// Extract just the date portion from strings like "Nov 12, 08:00 AM"
export function shortDate(dateStr: string): string {
  return dateStr.split(',')[0].trim();
}

// Extract a short location (city/venue name without state)
export function shortLoc(loc: string): string {
  // If it has a comma, take the first part
  const parts = loc.split(',');
  return parts[0].trim();
}

// ── Activity Tracking ──────────────────────────────────────────
export interface LeadActivity {
  type: 'client_responded' | 'agent_responded' | 'created';
  minutesAgo: number;
}

export function formatTimeAgo(minutes: number): string {
  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export function getActivityLabel(type: LeadActivity['type']): string {
  switch (type) {
    case 'client_responded': return 'Client replied';
    case 'agent_responded': return 'Agent replied';
    case 'created': return 'Created';
  }
}

export function getActivityShortLabel(type: LeadActivity['type']): string {
  switch (type) {
    case 'client_responded': return 'Client';
    case 'agent_responded': return 'Agent';
    case 'created': return 'Created';
  }
}