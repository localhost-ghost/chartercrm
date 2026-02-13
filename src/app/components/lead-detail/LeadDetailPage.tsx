import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";
import { ScrollArea } from "../ui/scroll-area";
import { Separator } from "../ui/separator";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "../ui/tooltip";
import {
  ArrowLeft,
  Phone,
  Mail,
  MessageSquare,
  MapPin,
  ArrowRight,
  Users,
  Clock,
  Tag,
  Building2,
  PartyPopper,
} from "lucide-react";
import type { Lead } from "../table-variants/types";
import {
  TRIP_TYPE_LABELS,
  SOURCE_CONFIG,
} from "../table-variants/types";
import { ActivityTimeline } from "./ActivityTimeline";
import { EmailThreadView } from "./EmailThreadView";
import type { Activity, EmailThread, ThreadEmail } from "./activity-data";
import { toast } from "sonner";
import {
  AVATAR_COLORS,
  CopyButton,
  DetailCard,
  DetailRow,
  StatusSelector,
  PrioritySelector,
  getInitials,
  hashName,
} from "./detail-controls";

interface LeadDetailPageProps {
  lead: Lead;
  onBack: () => void;
  onUpdateLead: (updatedLead: Lead) => void;
}

export function LeadDetailPage({
  lead,
  onBack,
  onUpdateLead,
}: LeadDetailPageProps) {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [activeThreadId, setActiveThreadId] = useState<string | null>(null);
  const [threads, setThreads] = useState<Record<string, EmailThread>>({});

  useEffect(() => {
    let cancelled = false;

    import("./activity-data")
      .then(({ MOCK_ACTIVITIES, MOCK_EMAIL_THREADS }) => {
        if (cancelled) return;
        setActivities(MOCK_ACTIVITIES[lead.id] || []);
        setThreads({ ...MOCK_EMAIL_THREADS });
      })
      .catch(() => {
        if (cancelled) return;
        setActivities([]);
        setThreads({});
      });

    return () => {
      cancelled = true;
    };
  }, [lead.id]);

  useEffect(() => {
    setActiveThreadId(null);
  }, [lead.id]);

  const initials = getInitials(lead.name);
  const colorIdx = hashName(lead.name) % AVATAR_COLORS.length;
  const avatarColor = AVATAR_COLORS[colorIdx];
  const tripLabel = TRIP_TYPE_LABELS[lead.tripType] || "One-Way";
  const sourceConfig = SOURCE_CONFIG[lead.source];

  const handleStatusChange = (newStatus: string) => {
    const oldStatus = lead.status;
    const updatedLead = {
      ...lead,
      status: newStatus,
      lastActivity: { type: "agent_responded" as const, minutesAgo: 0 },
    };

    if (newStatus !== "Lost") {
      delete updatedLead.lostReason;
    }

    onUpdateLead(updatedLead);

    const newActivity: Activity = {
      id: `a-${Date.now()}`,
      type: "status_change",
      timestamp: new Date().toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      }),
      agent: "John Doe",
      content: "Status updated",
      fromStatus: oldStatus,
      toStatus: newStatus,
    };

    setActivities((prev) => [newActivity, ...prev]);
    toast.success("Status updated", { description: `${oldStatus} \u2192 ${newStatus}` });
  };

  const handleLostWithReason = (reason: string) => {
    const oldStatus = lead.status;

    onUpdateLead({
      ...lead,
      status: "Lost",
      lostReason: reason,
      lastActivity: { type: "agent_responded" as const, minutesAgo: 0 },
    });

    const newActivity: Activity = {
      id: `a-${Date.now()}`,
      type: "status_change",
      timestamp: new Date().toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      }),
      agent: "John Doe",
      content: `Marked as Lost: ${reason}`,
      fromStatus: oldStatus,
      toStatus: "Lost",
    };

    setActivities((prev) => [newActivity, ...prev]);
    toast.success("Lead marked as Lost", { description: reason });
  };

  const handlePriorityChange = (newPriority: "Low" | "Medium" | "High") => {
    onUpdateLead({
      ...lead,
      priority: newPriority,
      lastActivity: { type: "agent_responded" as const, minutesAgo: 0 },
    });

    toast.success("Priority updated", { description: `Set to ${newPriority}` });
  };

  const handleAddNote = (content: string) => {
    if (lead.lastActivity?.type === "created") {
      onUpdateLead({
        ...lead,
        lastActivity: { type: "agent_responded" as const, minutesAgo: 0 },
      });
    }

    const newActivity: Activity = {
      id: `a-${Date.now()}`,
      type: "note",
      timestamp: new Date().toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      }),
      agent: "John Doe",
      content,
    };

    setActivities((prev) => [newActivity, ...prev]);
    toast.success("Note added");
  };

  const handleOpenThread = (threadId: string) => {
    setActiveThreadId(threadId);
  };

  const handleCloseThread = () => {
    setActiveThreadId(null);
  };

  const handleSendReply = (content: string, replyToEmail: ThreadEmail) => {
    if (!activeThreadId || !threads[activeThreadId]) return;

    const thread = threads[activeThreadId];
    const replyTo =
      replyToEmail.direction === "sent"
        ? { name: replyToEmail.to, email: replyToEmail.toEmail }
        : { name: replyToEmail.from, email: replyToEmail.fromEmail };

    const newThreadEmail: ThreadEmail = {
      id: `te-${Date.now()}`,
      direction: "sent",
      from: "John Doe",
      fromEmail: "john@charterflow.com",
      to: replyTo.name,
      toEmail: replyTo.email,
      timestamp: new Date().toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      }),
      content,
    };

    setThreads((prev) => ({
      ...prev,
      [activeThreadId]: {
        ...prev[activeThreadId],
        emails: [...prev[activeThreadId].emails, newThreadEmail],
      },
    }));

    const newActivity: Activity = {
      id: `a-${Date.now()}`,
      type: "email_sent",
      timestamp: newThreadEmail.timestamp,
      agent: "John Doe",
      subject: `Re: ${thread.subject}`,
      to: replyTo.email,
      content,
      threadId: activeThreadId,
    };

    setActivities((prev) => [newActivity, ...prev]);
  };

  const activeThread = activeThreadId ? threads[activeThreadId] : null;

  return (
    <div className="h-full flex flex-col bg-background">
      <div className="flex items-center justify-between px-5 py-2.5 border-b border-border bg-background sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            className="h-7 px-2 text-muted-foreground hover:text-foreground gap-1"
            onClick={onBack}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="text-xs">Leads</span>
          </Button>
          <Separator orientation="vertical" className="h-4" />
          <span className="text-[11px] font-mono text-muted-foreground">{lead.id}</span>
        </div>

        <div className="flex items-center gap-1">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline" size="sm" className="h-7 w-7 p-0">
                <Phone className="h-3.5 w-3.5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Call {lead.phone}</p>
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline" size="sm" className="h-7 w-7 p-0">
                <Mail className="h-3.5 w-3.5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Email {lead.email}</p>
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline" size="sm" className="h-7 w-7 p-0">
                <MessageSquare className="h-3.5 w-3.5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>SMS {lead.phone}</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </div>

      <div className="flex-1 flex min-h-0">
        <ScrollArea className="w-[380px] flex-shrink-0 border-r border-border">
          <div className="p-5 space-y-4">
            <div className="flex items-start gap-3">
              <div
                className={cn(
                  "w-11 h-11 rounded-full flex items-center justify-center text-sm font-medium select-none flex-shrink-0",
                  avatarColor.bg,
                  avatarColor.text
                )}
              >
                {initials}
              </div>

              <div className="flex-1 min-w-0">
                <h2 className="text-lg font-accent font-medium text-foreground leading-tight truncate">
                  {lead.name}
                </h2>
                <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                  <StatusSelector
                    currentStatus={lead.status}
                    onStatusChange={handleStatusChange}
                    onLostWithReason={handleLostWithReason}
                  />
                  <PrioritySelector
                    currentPriority={lead.priority}
                    onPriorityChange={handlePriorityChange}
                  />
                </div>

                {lead.status === "Lost" && lead.lostReason && (
                  <div className="mt-1.5 flex items-center gap-1.5">
                    <span className="text-[10px] text-muted-foreground/60">Reason:</span>
                    <span className="text-[10px] text-muted-foreground font-medium">
                      {lead.lostReason}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {lead.tags && lead.tags.length > 0 && (
              <div className="flex items-center gap-1.5 flex-wrap">
                <Tag className="h-3 w-3 text-muted-foreground/50" />
                {lead.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-full bg-primary/8 text-primary text-[10px] font-medium border border-primary/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <Separator />

            <DetailCard title="Trip Details" icon={MapPin}>
              <div className="mb-3">
                <span className="text-[10px] font-medium text-muted-foreground bg-muted/60 px-2 py-0.5 rounded border border-border/40">
                  {tripLabel}
                </span>
              </div>

              <div className="flex items-center gap-2 mb-3 p-2.5 rounded-md bg-muted/20 border border-border/30">
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wide mb-0.5">
                    From
                  </p>
                  <p className="text-xs text-foreground truncate" title={lead.fromLoc}>
                    {lead.fromLoc}
                  </p>
                </div>

                <ArrowRight className="h-3.5 w-3.5 text-muted-foreground/40 flex-shrink-0" />

                <div className="flex-1 min-w-0 text-right">
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wide mb-0.5">
                    To
                  </p>
                  <p className="text-xs text-foreground truncate" title={lead.toLoc}>
                    {lead.toLoc}
                  </p>
                </div>
              </div>

              <DetailRow label="Departure">
                <span>{lead.tripStart}</span>
              </DetailRow>
              {lead.tripType !== "one-way" && (
                <DetailRow label="Return">
                  <span>{lead.tripEnd}</span>
                </DetailRow>
              )}
              <DetailRow label="Passengers">
                <span className="inline-flex items-center gap-1">
                  <Users className="h-3 w-3 text-muted-foreground" />
                  <span className="font-mono">{lead.pax}</span>
                </span>
              </DetailRow>
            </DetailCard>

            <DetailCard title="Contact" icon={Phone}>
              <div className="space-y-2">
                <div className="flex items-center justify-between group">
                  <div className="flex items-center gap-2">
                    <Phone className="h-3 w-3 text-muted-foreground" />
                    <span className="text-xs text-foreground">{lead.phone}</span>
                  </div>
                  <CopyButton text={lead.phone} label="phone" />
                </div>

                <div className="flex items-center justify-between group">
                  <div className="flex items-center gap-2 min-w-0">
                    <Mail className="h-3 w-3 text-muted-foreground flex-shrink-0" />
                    <span className="text-xs text-foreground truncate">{lead.email}</span>
                  </div>
                  <CopyButton text={lead.email} label="email" />
                </div>

                <Separator className="my-1" />

                <DetailRow label="Source">
                  <span className="inline-flex items-center gap-1">
                    {sourceConfig && <span className="text-xs">{sourceConfig.icon}</span>}
                    {lead.source}
                  </span>
                </DetailRow>
                <DetailRow label="Created">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3 text-muted-foreground" />
                    {lead.created}
                  </span>
                </DetailRow>
              </div>
            </DetailCard>

            {lead.clientType || lead.eventType ? (
              <DetailCard title="Classification" icon={Building2}>
                {lead.clientType && (
                  <DetailRow label="Client Type">
                    <span className="inline-flex items-center gap-1">
                      <Building2 className="h-3 w-3 text-muted-foreground" />
                      {lead.clientType}
                    </span>
                  </DetailRow>
                )}
                {lead.eventType && (
                  <DetailRow label="Event Type">
                    <span className="inline-flex items-center gap-1">
                      <PartyPopper className="h-3 w-3 text-muted-foreground" />
                      {lead.eventType}
                    </span>
                  </DetailRow>
                )}
              </DetailCard>
            ) : (
              <div className="rounded-lg border border-dashed border-border/60 p-4 text-center">
                <Building2 className="h-5 w-5 mx-auto text-muted-foreground/30 mb-1.5" />
                <p className="text-[11px] text-muted-foreground">No classification yet</p>
                <p className="text-[10px] text-muted-foreground/60 mt-0.5">
                  Add client & event type after first contact
                </p>
              </div>
            )}

            <div className="h-4" />
          </div>
        </ScrollArea>

        <div className="flex-1 min-w-0 flex flex-col bg-muted/5">
          {activeThread ? (
            <EmailThreadView
              thread={activeThread}
              onBack={handleCloseThread}
              onSendReply={handleSendReply}
            />
          ) : (
            <ActivityTimeline
              activities={activities}
              onAddNote={handleAddNote}
              onOpenThread={handleOpenThread}
            />
          )}
        </div>
      </div>
    </div>
  );
}
