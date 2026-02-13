import React, { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import { ScrollArea } from "../ui/scroll-area";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "../ui/tooltip";
import {
  ArrowLeft,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  Send,
  Mail,
  MailOpen,
  Reply,
  Clock,
  Users,
  Clipboard,
} from "lucide-react";
import type { EmailThread, ThreadEmail } from "./activity-data";
import { toast } from "sonner";
import { parseLooseDateTime } from "../../lib/date-utils";
import { copyTextToClipboard, getModifierKeyLabel } from "../../lib/browser-utils";

// ── Avatar helpers ─────────────────────────────────────────
const AVATAR_COLORS = [
  { bg: "bg-[#D6E4E5]/70", text: "text-[#4A6D70]" },
  { bg: "bg-[#DAE5D0]/70", text: "text-[#3d5a44]" },
  { bg: "bg-[#F2D2BD]/70", text: "text-[#8B4A2B]" },
  { bg: "bg-[#ddd6e8]/70", text: "text-[#524068]" },
  { bg: "bg-[#F5E6CA]/70", text: "text-[#7A6330]" },
  { bg: "bg-[#D7CEC7]/70", text: "text-[#6b4f3a]" },
];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

function hashStr(s: string): number {
  let hash = 0;
  for (let i = 0; i < s.length; i++) {
    hash = s.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash);
}

// ── Copy button ────────────────────────────────────────────
function CopyBtn({ text, label, size = "sm" }: { text: string; label: string; size?: "sm" | "xs" }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const didCopy = await copyTextToClipboard(text);
    if (!didCopy) {
      toast.error("Clipboard is unavailable in this context.");
      return;
    }
    setCopied(true);
    toast.success(`${label} copied`);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          aria-label={`Copy ${label}`}
          onClick={handleCopy}
          className={cn(
            "rounded transition-colors flex-shrink-0",
            size === "sm"
              ? "p-1.5 hover:bg-muted/60 text-muted-foreground/50 hover:text-muted-foreground"
              : "p-1 hover:bg-muted/60 text-muted-foreground/40 hover:text-muted-foreground"
          )}
        >
          {copied ? (
            <Check className={cn(size === "sm" ? "h-3.5 w-3.5" : "h-3 w-3", "text-emerald-500")} />
          ) : (
            <Copy className={cn(size === "sm" ? "h-3.5 w-3.5" : "h-3 w-3")} />
          )}
        </button>
      </TooltipTrigger>
      <TooltipContent side="top"><p>Copy {label}</p></TooltipContent>
    </Tooltip>
  );
}

// ── Format thread content for clipboard ────────────────────
function formatThreadForCopy(thread: EmailThread): string {
  const lines: string[] = [];
  lines.push(`Subject: ${thread.subject}`);
  lines.push(`Participants: ${thread.participants.map(p => `${p.name} <${p.email}>`).join(', ')}`);
  lines.push('─'.repeat(50));
  lines.push('');

  thread.emails.forEach((email, idx) => {
    lines.push(`From: ${email.from} <${email.fromEmail}>`);
    lines.push(`To: ${email.to} <${email.toEmail}>`);
    lines.push(`Date: ${email.timestamp}`);
    lines.push('');
    lines.push(email.content);
    if (idx < thread.emails.length - 1) {
      lines.push('');
      lines.push('─'.repeat(50));
      lines.push('');
    }
  });

  return lines.join('\n');
}

function formatEmailForCopy(email: ThreadEmail, subject: string): string {
  const lines: string[] = [];
  lines.push(`Subject: ${subject}`);
  lines.push(`From: ${email.from} <${email.fromEmail}>`);
  lines.push(`To: ${email.to} <${email.toEmail}>`);
  lines.push(`Date: ${email.timestamp}`);
  lines.push('');
  lines.push(email.content);
  return lines.join('\n');
}

function formatEmailTimestamp(timestamp: string): string {
  const parsed = parseLooseDateTime(timestamp);
  if (parsed === null) return timestamp;
  return format(new Date(parsed), "MMM dd, h:mm a");
}

// ── Single email in thread ─────────────────────────────────
function ThreadEmailCard({
  email,
  subject,
  isLatest,
  defaultExpanded,
  onSendReply,
}: {
  email: ThreadEmail;
  subject: string;
  isLatest: boolean;
  defaultExpanded: boolean;
  onSendReply: (content: string, replyToEmail: ThreadEmail) => void;
}) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const [isReplying, setIsReplying] = useState(false);
  const [replyText, setReplyText] = useState("");
  const replyTextareaRef = useRef<HTMLTextAreaElement>(null);
  const colorIdx = hashStr(email.fromEmail) % AVATAR_COLORS.length;
  const avatarColor = AVATAR_COLORS[colorIdx];
  const initials = getInitials(email.from);
  const isSent = email.direction === 'sent';

  const replyTo = isSent
    ? { name: email.to, email: email.toEmail }
    : { name: email.from, email: email.fromEmail };

  useEffect(() => {
    if (isReplying && replyTextareaRef.current) {
      replyTextareaRef.current.focus();
    }
  }, [isReplying]);

  const handleSend = () => {
    const trimmed = replyText.trim();
    if (!trimmed) return;
    onSendReply(trimmed, email);
    setReplyText("");
    setIsReplying(false);
  };

  const handleReplyKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      handleSend();
    }
    if (e.key === 'Escape') {
      setIsReplying(false);
      setReplyText("");
    }
  };

  return (
    <div
      className={cn(
        "group rounded-lg border border-border bg-card transition-shadow",
        expanded && "shadow-sm"
      )}
    >
      {/* Email header — always visible, clickable */}
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-3 p-3.5 text-left hover:bg-muted/20 transition-colors rounded-lg"
      >
        {/* Avatar */}
        <div
          className={cn(
            "w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-medium flex-shrink-0 border border-border/30",
            avatarColor.bg, avatarColor.text
          )}
        >
          {initials}
        </div>

        {/* Sender + preview */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-foreground">{email.from}</span>
            {isSent && (
              <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#D6E4E5]/40 text-[#4A6D70] border border-[#D6E4E5]/60">
                Sent
              </span>
            )}
            {!isSent && (
              <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#DAE5D0]/40 text-[#3d5a44] border border-[#DAE5D0]/60">
                Received
              </span>
            )}
            {isLatest && (
              <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#F5E6CA]/50 text-[#7A6330] border border-[#F5E6CA]/60">
                Latest
              </span>
            )}
          </div>
          {!expanded && (
            <p className="text-[11px] text-muted-foreground mt-0.5 truncate">
              {email.content.split('\n')[0]}
            </p>
          )}
        </div>

        {/* Timestamp + expand indicator */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
            <Clock className="h-2.5 w-2.5" />
            {formatEmailTimestamp(email.timestamp)}
          </span>
          {expanded ? (
            <ChevronUp className="h-3 w-3 text-muted-foreground/40" />
          ) : (
            <ChevronDown className="h-3 w-3 text-muted-foreground/40" />
          )}
        </div>
      </button>

      {/* Expanded email body */}
      {expanded && (
        <div className="border-t border-border/50">
          {/* To/From line */}
          <div className="px-4 pt-3 pb-2 flex items-center gap-4 text-[11px] text-muted-foreground">
            <span>
              <span className="uppercase tracking-wider text-[10px] text-muted-foreground/60">From: </span>
              <span className="text-foreground">{email.from}</span>
              {' '}&lt;{email.fromEmail}&gt;
            </span>
          </div>
          <div className="px-4 pb-2 flex items-center gap-4 text-[11px] text-muted-foreground">
            <span>
              <span className="uppercase tracking-wider text-[10px] text-muted-foreground/60">To: </span>
              <span className="text-foreground">{email.to}</span>
              {' '}&lt;{email.toEmail}&gt;
            </span>
          </div>

          {/* Body */}
          <div className="px-4 pb-3 pt-1">
            <div className="text-xs text-foreground leading-relaxed whitespace-pre-wrap">
              {email.content}
            </div>
          </div>

          {/* Actions row */}
          <div className="flex items-center justify-between px-3 pb-3">
            <button
              type="button"
              onClick={() => { setIsReplying(true); }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[11px] font-medium text-[#4A6D70] hover:bg-[#D6E4E5]/30 border border-transparent hover:border-[#D6E4E5]/50 transition-colors cursor-pointer"
            >
              <Reply className="h-3 w-3" />
              Reply
            </button>
            <CopyBtn
              text={formatEmailForCopy(email, subject)}
              label="email"
              size="xs"
            />
          </div>

          {/* Inline reply composer */}
          {isReplying && (
            <div className="mx-3 mb-3 rounded-lg border border-border bg-background">
              {/* Compose header */}
              <div className="flex items-center gap-2 px-3.5 py-2 border-b border-border/40 bg-muted/10 rounded-t-lg">
                <Reply className="h-3 w-3 text-muted-foreground" />
                <span className="text-[11px] text-muted-foreground">
                  Replying to <span className="text-foreground font-medium">{replyTo.name}</span>
                  <span className="text-muted-foreground/60"> &lt;{replyTo.email}&gt;</span>
                </span>
              </div>

              {/* Compose body */}
              <div className="p-3.5">
                <Textarea
                  ref={replyTextareaRef}
                  name="thread-reply"
                  aria-label="Reply message"
                  value={replyText}
                  onChange={e => setReplyText(e.target.value)}
                  onKeyDown={handleReplyKeyDown}
                  placeholder="Write your reply…"
                  className="min-h-[88px] text-xs border-0 bg-transparent p-0 focus-visible:ring-0 resize-none"
                />
              </div>

              {/* Compose footer */}
              <div className="flex items-center justify-between px-3.5 py-2 border-t border-border/40 bg-muted/10 rounded-b-lg">
                <span className="text-[10px] text-muted-foreground">
                  {getModifierKeyLabel()}+Enter to send · Esc to cancel
                </span>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-6 text-[11px] px-2"
                    onClick={() => { setIsReplying(false); setReplyText(""); }}
                  >
                    Discard
                  </Button>
                  <Button
                    size="sm"
                    className="h-7 text-[11px] px-3 gap-1.5"
                    onClick={handleSend}
                    disabled={!replyText.trim()}
                  >
                    <Send className="h-3 w-3" />
                    Send
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ── Main EmailThreadView ───────────────────────────────────
interface EmailThreadViewProps {
  thread: EmailThread;
  onBack: () => void;
  onSendReply: (content: string, replyToEmail: ThreadEmail) => void;
}

export function EmailThreadView({ thread, onBack, onSendReply }: EmailThreadViewProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const emailCount = thread.emails.length;

  // Scroll to bottom when opening thread
  useEffect(() => {
    if (scrollRef.current) {
      const scrollElement = scrollRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollElement) {
        setTimeout(() => {
          scrollElement.scrollTop = scrollElement.scrollHeight;
        }, 50);
      }
    }
  }, []);

  return (
    <div className="flex flex-col h-full">
      {/* ─── Thread Header ─── */}
      <div className="flex items-start justify-between px-5 pt-4 pb-3 border-b border-border bg-card/50">
        <div className="flex items-start gap-3 min-w-0">
          {/* Back button */}
          <button
            type="button"
            aria-label="Back to activity timeline"
            onClick={onBack}
            className="mt-0.5 p-1.5 rounded-md hover:bg-muted/60 text-muted-foreground hover:text-foreground transition-colors flex-shrink-0"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <div className="min-w-0">
            <h3 className="text-sm font-accent font-medium text-foreground leading-snug">
              {thread.subject}
            </h3>
            <div className="flex items-center gap-3 mt-1.5">
              <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                <Mail className="h-3 w-3" />
                {emailCount} {emailCount === 1 ? 'email' : 'emails'}
              </span>
              <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                <Users className="h-3 w-3" />
                {thread.participants.map(p => p.name).join(', ')}
              </span>
            </div>
          </div>
        </div>

        {/* Copy entire thread */}
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className="h-7 text-xs gap-1.5 flex-shrink-0"
              onClick={async () => {
                const didCopy = await copyTextToClipboard(formatThreadForCopy(thread));
                if (!didCopy) {
                  toast.error("Clipboard is unavailable in this context.");
                  return;
                }
                toast.success("Entire thread copied");
              }}
            >
              <Clipboard className="h-3 w-3" />
              Copy Thread
            </Button>
          </TooltipTrigger>
          <TooltipContent><p>Copy entire thread to clipboard</p></TooltipContent>
        </Tooltip>
      </div>

      {/* ─── Email List ─── */}
      <ScrollArea className="flex-1 min-h-0" ref={scrollRef}>
        <div className="px-5 py-4 space-y-2">
          {thread.emails.map((email, idx) => (
            <ThreadEmailCard
              key={email.id}
              email={email}
              subject={thread.subject}
              isLatest={idx === emailCount - 1}
              defaultExpanded={idx === emailCount - 1 || emailCount <= 3}
              onSendReply={onSendReply}
            />
          ))}
        </div>
        {/* Bottom padding */}
        <div className="h-4" />
      </ScrollArea>
    </div>
  );
}
