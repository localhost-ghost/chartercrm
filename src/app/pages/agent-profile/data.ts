import {
  Building2,
  CheckCircle2,
  Globe,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Star,
  Target,
  TrendingUp,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";

export interface AgentStatusMeta {
  label: string;
  dot: string;
  ring: string;
}

export interface ContactField {
  icon: LucideIcon;
  label: string;
  value: string;
  field: string;
}

export interface NotificationSetting {
  label: string;
  desc: string;
  key: "notifNewLead" | "notifStatusChange" | "notifReminders";
}

export const AGENT = {
  name: "John Doe",
  role: "Senior Broker Agent",
  email: "john.doe@charterflow.com",
  phone: "+1 (555) 890-1234",
  extension: "x204",
  location: "San Francisco, CA",
  timezone: "Pacific (PT)",
  joinDate: "Mar 15, 2023",
  status: "online" as const,
  bio: "Specialized in corporate and event charters across the West Coast. 8+ years in the motorcoach industry with a focus on high-volume group transportation.",
  avatar:
    "https://images.unsplash.com/photo-1769636929261-e913ed023c83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBoZWFkc2hvdCUyMGJ1c2luZXNzJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzcwNzEzNTU5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  specialties: ["Corporate", "Weddings", "University", "Multi-Day Tours"],
  certifications: ["Certified Transportation Broker", "ABA Member"],
};

export const STATUS_META: Record<string, AgentStatusMeta> = {
  online: { label: "Online", dot: "bg-emerald-500", ring: "ring-emerald-500/20" },
  away: { label: "Away", dot: "bg-amber-400", ring: "ring-amber-400/20" },
  offline: { label: "Offline", dot: "bg-zinc-400", ring: "ring-zinc-400/20" },
};

export const CONTACT_FIELDS: ContactField[] = [
  { icon: Mail, label: "Email", value: AGENT.email, field: "email" },
  {
    icon: Phone,
    label: "Phone",
    value: `${AGENT.phone} ${AGENT.extension}`,
    field: "phone",
  },
  { icon: MapPin, label: "Office", value: AGENT.location, field: "location" },
  { icon: Globe, label: "Timezone", value: AGENT.timezone, field: "timezone" },
];

export const NOTIFICATION_SETTINGS: NotificationSetting[] = [
  {
    key: "notifNewLead",
    label: "New lead assigned",
    desc: "Get notified when a new lead is routed to you",
  },
  {
    key: "notifStatusChange",
    label: "Status changes",
    desc: "Alerts when leads change status",
  },
  {
    key: "notifReminders",
    label: "Follow-up reminders",
    desc: "Daily digest of upcoming follow-ups",
  },
];

export const KPIS = [
  {
    label: "Active Leads",
    value: "24",
    change: "+3",
    trend: "up",
    icon: Users,
    color: "bg-[#dce8df] text-[#3d5a44]",
    dotColor: "bg-[#3d5a44]",
  },
  {
    label: "Won This Month",
    value: "12",
    change: "+2",
    trend: "up",
    icon: CheckCircle2,
    color: "bg-[#D6E4E5]/50 text-[#3a6860]",
    dotColor: "bg-[#3a6860]",
  },
  {
    label: "Conversion Rate",
    value: "38%",
    change: "+4%",
    trend: "up",
    icon: Target,
    color: "bg-[#F5E6CA]/50 text-[#6b5a30]",
    dotColor: "bg-[#6b5a30]",
  },
  {
    label: "Avg Response",
    value: "12m",
    change: "-3m",
    trend: "up",
    icon: Zap,
    color: "bg-[#F2D2BD]/40 text-[#8B4A2B]",
    dotColor: "bg-[#8B4A2B]",
  },
];

export const MONTHLY_LEADS = [
  { month: "Jul", leads: 18, won: 6 },
  { month: "Aug", leads: 22, won: 9 },
  { month: "Sep", leads: 28, won: 11 },
  { month: "Oct", leads: 35, won: 14 },
  { month: "Nov", leads: 30, won: 12 },
  { month: "Dec", leads: 24, won: 12 },
];

export const PIPELINE_BY_STATUS = [
  { status: "Open", count: 8, fill: "#d6e4ed" },
  { status: "Quoted", count: 6, fill: "#F5E6CA" },
  { status: "Negotiate", count: 5, fill: "#F2D2BD" },
  { status: "Contracted", count: 12, fill: "#dce8df" },
  { status: "Won", count: 4, fill: "#dce8df" },
  { status: "Lost", count: 3, fill: "#EBEBE8" },
];

export const PERFORMANCE_HIGHLIGHTS = [
  {
    label: "Top Category",
    value: "Corporate Events",
    detail: "42% of bookings",
    icon: Building2,
    bg: "bg-[#dce8df]/50",
  },
  {
    label: "Highest Revenue Month",
    value: "October 2025",
    detail: "$127,400 won",
    icon: Star,
    bg: "bg-[#F5E6CA]/40",
  },
  {
    label: "Avg Deal Size",
    value: "$8,250",
    detail: "+12% vs team avg",
    icon: TrendingUp,
    bg: "bg-[#D6E4E5]/50",
  },
];

export const RECENT_ACTIVITY = [
  {
    action: "Quoted",
    lead: "Sarah Miller",
    detail: "SFO → Moscone Center",
    time: "2h ago",
    icon: MessageSquare,
    iconBg: "bg-[#D6E4E5]/50",
  },
  {
    action: "Contracted",
    lead: "Michael Ross",
    detail: "Campus → Away Game",
    time: "5h ago",
    icon: CheckCircle2,
    iconBg: "bg-[#dce8df]",
  },
  {
    action: "New Lead",
    lead: "Robert Williams",
    detail: "Chicago → O'Hare",
    time: "1d ago",
    icon: Users,
    iconBg: "bg-[#d6e4ed]/50",
  },
  {
    action: "Awaiting Details",
    lead: "Amanda Torres",
    detail: "Lincoln HS → Austin",
    time: "1d ago",
    icon: Phone,
    iconBg: "bg-[#F2D2BD]/40",
  },
  {
    action: "Negotiate",
    lead: "Chris Nakamura",
    detail: "Seattle → Redmond",
    time: "2d ago",
    icon: MessageSquare,
    iconBg: "bg-[#D6E4E5]/50",
  },
];
