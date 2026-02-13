import React, { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import {
  AlertTriangle,
  Check,
  ChevronDown,
  Copy,
} from "lucide-react";
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../ui/popover";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "../ui/tooltip";
import {
  LOST_REASONS,
  PRIMARY_STATUS_CONFIG,
  PRIORITY_CONFIG,
  STATUS_CONFIG,
  STATUS_HIERARCHY,
  type PrimaryStatus,
} from "../table-variants/types";
import { copyTextToClipboard } from "../../lib/browser-utils";

export const AVATAR_COLORS = [
  { bg: "bg-[#dce8df]", text: "text-[#3d5a44]" },
  { bg: "bg-[#d6e4ed]", text: "text-[#3a5268]" },
  { bg: "bg-[#e5dbd2]", text: "text-[#6b4f3a]" },
  { bg: "bg-[#ddd6e8]", text: "text-[#524068]" },
  { bg: "bg-[#e8ddd6]", text: "text-[#685640]" },
  { bg: "bg-[#d6e8e5]", text: "text-[#3a6860]" },
] as const;

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

export function hashName(name: string): number {
  let hash = 0;
  for (let idx = 0; idx < name.length; idx += 1) {
    hash = name.charCodeAt(idx) + ((hash << 5) - hash);
  }
  return Math.abs(hash);
}

export function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const didCopy = await copyTextToClipboard(text);
    if (!didCopy) {
      toast.error("Clipboard is unavailable in this context.");
      return;
    }

    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          aria-label={`Copy ${label}`}
          onClick={handleCopy}
          className="p-1 rounded hover:bg-muted/60 text-muted-foreground/50 hover:text-muted-foreground transition-colors"
        >
          {copied ? (
            <Check className="h-3 w-3 text-emerald-500" />
          ) : (
            <Copy className="h-3 w-3" />
          )}
        </button>
      </TooltipTrigger>
      <TooltipContent side="top">
        <p>Copy {label}</p>
      </TooltipContent>
    </Tooltip>
  );
}

export function DetailCard({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon: React.ElementType;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <div className="flex items-center gap-2 mb-3">
        <Icon className="h-3.5 w-3.5 text-muted-foreground" />
        <h4 className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider">
          {title}
        </h4>
      </div>
      {children}
    </div>
  );
}

export function DetailRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start justify-between py-1.5">
      <span className="text-xs text-muted-foreground flex-shrink-0">{label}</span>
      <div className="text-xs text-foreground text-right">{children}</div>
    </div>
  );
}

function LostReasonSelector({
  onSelect,
  onCancel,
}: {
  onSelect: (reason: string) => void;
  onCancel: () => void;
}) {
  const [selectedReason, setSelectedReason] = useState<string | null>(null);
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    dialogRef.current?.focus();
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm">
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="bg-card border border-border rounded-xl shadow-xl w-[380px] overflow-hidden"
      >
        <div className="px-5 py-4 border-b border-border/60">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center">
              <AlertTriangle className="h-3.5 w-3.5 text-gray-500" />
            </div>
            <div>
              <h3 id={titleId} className="text-sm font-medium text-foreground">Mark as Lost</h3>
              <p className="text-[11px] text-muted-foreground mt-0.5">
                Select a reason for losing this lead
              </p>
            </div>
          </div>
        </div>

        <div className="p-2 max-h-[280px] overflow-y-auto">
          {LOST_REASONS.map((reason) => (
            <button
              key={reason}
              type="button"
              onClick={() => setSelectedReason(reason)}
              className={cn(
                "w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-left text-xs transition-colors",
                selectedReason === reason
                  ? "bg-primary/8 text-foreground ring-1 ring-primary/20"
                  : "text-muted-foreground hover:bg-muted/40 hover:text-foreground"
              )}
            >
              <div
                className={cn(
                  "w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors",
                  selectedReason === reason ? "border-primary bg-primary" : "border-border"
                )}
              >
                {selectedReason === reason && (
                  <div className="w-1.5 h-1.5 rounded-full bg-white" />
                )}
              </div>
              {reason}
            </button>
          ))}
        </div>

        <div className="px-4 py-3 border-t border-border/60 flex items-center justify-end gap-2">
          <Button variant="ghost" size="sm" className="h-8 text-xs" onClick={onCancel}>
            Cancel
          </Button>
          <Button
            size="sm"
            className="h-8 text-xs bg-gray-600 hover:bg-gray-700 text-white"
            disabled={!selectedReason}
            onClick={() => selectedReason && onSelect(selectedReason)}
          >
            Mark as Lost
          </Button>
        </div>
      </div>
    </div>
  );
}

export function StatusSelector({
  currentStatus,
  onStatusChange,
  onLostWithReason,
}: {
  currentStatus: string;
  onStatusChange: (status: string) => void;
  onLostWithReason: (reason: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [showLostModal, setShowLostModal] = useState(false);
  const status = STATUS_CONFIG[currentStatus] || STATUS_CONFIG["Open"];

  const handleStatusClick = (newStatus: string) => {
    if (newStatus === "Lost") {
      setOpen(false);
      setShowLostModal(true);
      return;
    }

    onStatusChange(newStatus);
    setOpen(false);
  };

  return (
    <>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button
            type="button"
            className={cn(
              "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium cursor-pointer transition-[color,background-color,box-shadow] hover:ring-2 hover:ring-ring/20",
              status.bg,
              status.text
            )}
          >
            <div className={cn("w-1.5 h-1.5 rounded-full", status.dot)} />
            {status.shortLabel || currentStatus}
            <ChevronDown className="h-3 w-3 ml-0.5 opacity-60" />
          </button>
        </PopoverTrigger>

        <PopoverContent align="start" className="w-56 p-1.5" sideOffset={6}>
          <div className="flex flex-col gap-0.5">
            {(Object.entries(STATUS_HIERARCHY) as [PrimaryStatus, string[]][]).map(
              ([primary, subStatuses]) => {
                const primaryConfig = PRIMARY_STATUS_CONFIG[primary];
                return (
                  <div key={primary}>
                    <div className="flex items-center gap-1.5 px-2.5 py-1.5 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
                      <div className={cn("w-1.5 h-1.5 rounded-full", primaryConfig.dot)} />
                      {primary}
                    </div>

                    {subStatuses.map((subStatus) => {
                      const subConfig = STATUS_CONFIG[subStatus] || STATUS_CONFIG["Open"];
                      return (
                        <button
                          key={subStatus}
                          type="button"
                          onClick={() => handleStatusClick(subStatus)}
                          className={cn(
                            "flex items-center gap-2 px-2.5 py-1.5 rounded-md text-xs transition-colors text-left w-full ml-1",
                            subStatus === currentStatus
                              ? "bg-muted font-medium"
                              : "hover:bg-muted/50"
                          )}
                        >
                          <div className={cn("w-2 h-2 rounded-full flex-shrink-0", subConfig.dot)} />
                          <span className="truncate">{subConfig.shortLabel || subStatus}</span>
                        </button>
                      );
                    })}

                    {primary !== "Closed" && <Separator className="my-1" />}
                  </div>
                );
              }
            )}
          </div>
        </PopoverContent>
      </Popover>

      {showLostModal && (
        <LostReasonSelector
          onSelect={(reason) => {
            onLostWithReason(reason);
            setShowLostModal(false);
          }}
          onCancel={() => setShowLostModal(false)}
        />
      )}
    </>
  );
}

type LeadPriority = "Low" | "Medium" | "High";

export function PrioritySelector({
  currentPriority,
  onPriorityChange,
}: {
  currentPriority?: LeadPriority;
  onPriorityChange: (priority: LeadPriority) => void;
}) {
  const [open, setOpen] = useState(false);
  const priorityCfg = currentPriority ? PRIORITY_CONFIG[currentPriority] : null;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className={cn(
            "inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium cursor-pointer transition-[color,background-color,box-shadow] hover:ring-2 hover:ring-ring/20",
            priorityCfg
              ? cn(priorityCfg.bg, priorityCfg.text)
              : "bg-muted/50 text-muted-foreground"
          )}
        >
          {priorityCfg && <div className={cn("w-1 h-1 rounded-full", priorityCfg.dot)} />}
          {currentPriority || "Set Priority"}
          <ChevronDown className="h-2.5 w-2.5 ml-0.5 opacity-60" />
        </button>
      </PopoverTrigger>

      <PopoverContent align="start" className="w-36 p-1.5">
        <div className="flex flex-col gap-0.5">
          {(["High", "Medium", "Low"] as const).map((priority) => {
            const config = PRIORITY_CONFIG[priority];
            return (
              <button
                key={priority}
                type="button"
                onClick={() => {
                  onPriorityChange(priority);
                  setOpen(false);
                }}
                className={cn(
                  "flex items-center gap-2 px-2.5 py-1.5 rounded-md text-xs transition-colors text-left",
                  priority === currentPriority ? "bg-muted font-medium" : "hover:bg-muted/50"
                )}
              >
                <div className={cn("w-2 h-2 rounded-full", config.dot)} />
                {priority}
              </button>
            );
          })}
        </div>
      </PopoverContent>
    </Popover>
  );
}
