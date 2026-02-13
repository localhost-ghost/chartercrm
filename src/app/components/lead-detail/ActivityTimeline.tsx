import React, { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../ui/tabs";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import { ScrollArea } from "../ui/scroll-area";
import {
  StickyNote,
  Mail,
  MailOpen,
  MessageSquare,
  MessageSquareText,
  Phone as PhoneIcon,
  ArrowRightLeft,
  Plus as PlusIcon,
  Send,
  Clock,
  CircleDot,
  ExternalLink,
} from "lucide-react";
import type { Activity, ActivityType } from "./activity-data";
import { getModifierKeyLabel } from "../../lib/browser-utils";

// ── Icon + color config per activity type ──────────────────
const ACTIVITY_ICON_CONFIG: Record<ActivityType, { icon: React.ElementType; bg: string; iconColor: string }> = {
  note:           { icon: StickyNote,       bg: "bg-[#F5E6CA]/60", iconColor: "text-[#7A6330]" },
  email_sent:     { icon: Mail,             bg: "bg-[#D6E4E5]/60", iconColor: "text-[#4A6D70]" },
  email_received: { icon: MailOpen,         bg: "bg-[#DAE5D0]/60", iconColor: "text-[#3d5a44]" },
  sms_sent:       { icon: MessageSquare,    bg: "bg-[#D6E4E5]/60", iconColor: "text-[#4A6D70]" },
  sms_received:   { icon: MessageSquareText,bg: "bg-[#DAE5D0]/60", iconColor: "text-[#3d5a44]" },
  call:           { icon: PhoneIcon,        bg: "bg-[#F2D2BD]/60", iconColor: "text-[#8B4A2B]" },
  status_change:  { icon: ArrowRightLeft,   bg: "bg-[#D7CEC7]/60", iconColor: "text-[#6b4f3a]" },
  created:        { icon: CircleDot,        bg: "bg-muted/60",     iconColor: "text-muted-foreground" },
};

const ACTIVITY_LABELS: Record<ActivityType, string> = {
  note: "Note",
  email_sent: "Email Sent",
  email_received: "Email Received",
  sms_sent: "SMS Sent",
  sms_received: "SMS Received",
  call: "Call",
  status_change: "Status Change",
  created: "Lead Created",
};

const STATUS_DOT_COLORS: Record<string, string> = {
  'New':       'bg-blue-500',
  'Quoted':    'bg-amber-500',
  'Follow Up': 'bg-violet-500',
  'Booked':    'bg-emerald-500',
  'Lost':      'bg-gray-400',
};

// ── Tab filter categories ──────────────────────────────────
type TabFilter = 'all' | 'notes' | 'emails' | 'sms';

function matchesTab(type: ActivityType, tab: TabFilter): boolean {
  if (tab === 'all') return true;
  if (tab === 'notes') return type === 'note';
  if (tab === 'emails') return type === 'email_sent' || type === 'email_received';
  if (tab === 'sms') return type === 'sms_sent' || type === 'sms_received';
  return true;
}

// ── Single timeline entry ──────────────────────────────────
function ActivityEntry({ activity, isLast, onEmailClick }: { activity: Activity; isLast: boolean; onEmailClick?: (threadId: string) => void }) {
  const config = ACTIVITY_ICON_CONFIG[activity.type];
  const Icon = config.icon;
  const isEmail = activity.type === 'email_sent' || activity.type === 'email_received';
  const hasThread = isEmail && activity.threadId;

  // Generate email for agents (mock - in real app this would come from user data)
  const getAgentEmail = (name: string) => {
    const firstName = name.split(' ')[0].toLowerCase();
    return `${firstName}@charterflow.com`;
  };

  return (
    <div className="relative flex gap-3 pb-6 last:pb-0">
      {/* Timeline connector line */}
      {!isLast && (
        <div className="absolute left-[15px] top-9 bottom-0 w-px bg-border" />
      )}

      {/* Icon circle */}
      <div
        className={cn(
          "relative z-10 flex items-center justify-center w-[31px] h-[31px] rounded-full flex-shrink-0 border border-border/40",
          config.bg
        )}
      >
        <Icon className={cn("h-3.5 w-3.5", config.iconColor)} />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 pt-0.5">
        {/* Header line: type label + agent + timestamp */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-medium text-foreground">
            {ACTIVITY_LABELS[activity.type]}
          </span>
          {activity.agent && (
            <>
              <span className="text-muted-foreground/40">·</span>
              <span className="text-[11px] text-muted-foreground">{activity.agent}</span>
            </>
          )}
          <span className="text-muted-foreground/40 ml-auto flex-shrink-0">
            <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
              <Clock className="h-2.5 w-2.5" />
              {activity.timestamp}
            </span>
          </span>
        </div>

        {/* Email subject line */}
        {activity.subject && (
          <div className="flex items-center gap-1.5 mt-1">
            <span className="text-[10px] text-muted-foreground uppercase tracking-wide">
              {activity.type === 'email_received' ? 'From:' : 'To:'}
            </span>
            <span className="text-[11px] text-muted-foreground">
              {activity.type === 'email_received' ? activity.from : activity.to}
            </span>
          </div>
        )}
        {activity.subject && (
          <p className="text-xs font-medium text-foreground mt-0.5">
            {activity.subject}
          </p>
        )}

        {/* Status change special rendering */}
        {activity.type === 'status_change' && activity.fromStatus && activity.toStatus ? (
          <div className="flex items-center gap-2 mt-1.5">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-muted/50 text-muted-foreground border border-border/30">
              <span className={cn("w-1.5 h-1.5 rounded-full", STATUS_DOT_COLORS[activity.fromStatus] || 'bg-gray-400')} />
              {activity.fromStatus}
            </span>
            <ArrowRightLeft className="h-3 w-3 text-muted-foreground/50" />
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-muted/50 text-foreground border border-border/30">
              <span className={cn("w-1.5 h-1.5 rounded-full", STATUS_DOT_COLORS[activity.toStatus] || 'bg-gray-400')} />
              {activity.toStatus}
            </span>
          </div>
        ) : (
          /* Content body */
          <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
            {activity.content}
          </p>
        )}

        {/* View thread link for emails */}
        {hasThread && (
          <button
            type="button"
            onClick={() => onEmailClick?.(activity.threadId!)}
            className="inline-flex items-center gap-1 mt-2 px-2 py-1 rounded-md text-[11px] font-medium text-[#4A6D70] bg-[#D6E4E5]/30 hover:bg-[#D6E4E5]/50 border border-[#D6E4E5]/40 hover:border-[#D6E4E5]/60 transition-colors cursor-pointer"
          >
            <ExternalLink className="h-3 w-3" />
            View thread
          </button>
        )}
      </div>
    </div>
  );
}

// ── Main timeline component ────────────────────────────────
interface ActivityTimelineProps {
  activities: Activity[];
  onAddNote: (content: string) => void;
  onOpenThread?: (threadId: string) => void;
}

export function ActivityTimeline({ activities, onAddNote, onOpenThread }: ActivityTimelineProps) {
  const [activeTab, setActiveTab] = useState<TabFilter>('all');
  const [noteText, setNoteText] = useState("");
  const [isComposing, setIsComposing] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Tab counts
  const counts = {
    all: activities.length,
    notes: activities.filter(a => a.type === 'note').length,
    emails: activities.filter(a => a.type === 'email_sent' || a.type === 'email_received').length,
    sms: activities.filter(a => a.type === 'sms_sent' || a.type === 'sms_received').length,
  };

  const handleSubmitNote = () => {
    const trimmed = noteText.trim();
    if (!trimmed) return;
    onAddNote(trimmed);
    setNoteText("");
    setIsComposing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      handleSubmitNote();
    }
    if (e.key === 'Escape') {
      setIsComposing(false);
      setNoteText("");
    }
  };

  // Focus textarea when composing starts
  useEffect(() => {
    if (isComposing && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [isComposing]);

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-4 pb-2">
        <h3 className="text-sm font-accent font-medium text-foreground">Activity</h3>
        <Button
          variant="outline"
          size="sm"
          className="h-7 text-xs gap-1.5"
          onClick={() => setIsComposing(true)}
        >
          <PlusIcon className="h-3 w-3" />
          Add Note
        </Button>
      </div>

      {/* Compose area */}
      {isComposing && (
        <div className="mx-5 mb-3 p-3 rounded-lg border border-border bg-card">
          <Textarea
            ref={textareaRef}
            name="activity-note"
            aria-label="Add note"
            value={noteText}
            onChange={e => setNoteText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Write a note about this lead…"
            className="min-h-[72px] text-xs border-0 bg-transparent p-0 focus-visible:ring-0 resize-none"
          />
          <div className="flex items-center justify-between mt-2 pt-2 border-t border-border/40">
            <span className="text-[10px] text-muted-foreground">
              {getModifierKeyLabel()}+Enter to save · Esc to cancel
            </span>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                className="h-6 text-[11px] px-2"
                onClick={() => { setIsComposing(false); setNoteText(""); }}
              >
                Cancel
              </Button>
              <Button
                size="sm"
                className="h-6 text-[11px] px-3 gap-1"
                onClick={handleSubmitNote}
                disabled={!noteText.trim()}
              >
                <Send className="h-3 w-3" />
                Save
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as TabFilter)} className="flex-1 flex flex-col min-h-0">
        <div className="px-5">
          <TabsList className="h-8 w-full bg-muted/30 rounded-lg p-0.5">
            <TabsTrigger value="all" className="text-[11px] h-full rounded-md gap-1 data-[state=active]:shadow-sm">
              All
              <span className="text-[9px] opacity-60">{counts.all}</span>
            </TabsTrigger>
            <TabsTrigger value="notes" className="text-[11px] h-full rounded-md gap-1 data-[state=active]:shadow-sm">
              Notes
              <span className="text-[9px] opacity-60">{counts.notes}</span>
            </TabsTrigger>
            <TabsTrigger value="emails" className="text-[11px] h-full rounded-md gap-1 data-[state=active]:shadow-sm">
              Emails
              <span className="text-[9px] opacity-60">{counts.emails}</span>
            </TabsTrigger>
            <TabsTrigger value="sms" className="text-[11px] h-full rounded-md gap-1 data-[state=active]:shadow-sm">
              SMS
              <span className="text-[9px] opacity-60">{counts.sms}</span>
            </TabsTrigger>
          </TabsList>
        </div>

        {/* Timeline content - render for each tab value so Radix matches correctly */}
        {(['all', 'notes', 'emails', 'sms'] as TabFilter[]).map(tab => (
          <TabsContent key={tab} value={tab} className="flex-1 min-h-0 mt-0">
            <ScrollArea className="h-full">
              <div className="px-5 py-4">
                {activities.filter(a => matchesTab(a.type, tab)).length > 0 ? (
                  activities.filter(a => matchesTab(a.type, tab)).map((activity, idx, arr) => (
                    <ActivityEntry
                      key={activity.id}
                      activity={activity}
                      isLast={idx === arr.length - 1}
                      onEmailClick={onOpenThread}
                    />
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                    <StickyNote className="h-8 w-8 opacity-20 mb-2" />
                    <p className="text-xs">No {tab === 'all' ? 'activity' : tab} yet.</p>
                  </div>
                )}
              </div>
            </ScrollArea>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
