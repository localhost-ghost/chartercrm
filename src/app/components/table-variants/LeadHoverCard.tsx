import React from "react";
import { cn } from "@/lib/utils";
import {
  HoverCard,
  HoverCardTrigger,
  HoverCardContent,
} from "../ui/hover-card";
import { Button } from "../ui/button";
import {
  MessageSquare,
  Mail,
  Phone,
} from "lucide-react";
import { Lead } from "./types";

// ── Avatar helpers ─────────────────────────────────────────
const AVATAR_COLORS = [
  { bg: "bg-[#D6E4E5]", text: "text-[#4A6D70]" },
  { bg: "bg-[#DAE5D0]", text: "text-[#3d5a44]" },
  { bg: "bg-[#F2D2BD]", text: "text-[#8B4A2B]" },
  { bg: "bg-[#ddd6e8]", text: "text-[#524068]" },
  { bg: "bg-[#F5E6CA]", text: "text-[#7A6330]" },
  { bg: "bg-[#D7CEC7]", text: "text-[#6b4f3a]" },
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

// ── Lead Hover Card Component for Table ───────────────────────────
interface LeadHoverCardProps {
  lead: Lead;
  children: React.ReactNode;
}

export function LeadHoverCard({ lead, children }: LeadHoverCardProps) {
  const initials = getInitials(lead.name);
  const colorIdx = hashStr(lead.email) % AVATAR_COLORS.length;
  const avatarColor = AVATAR_COLORS[colorIdx];

  return (
    <HoverCard openDelay={200} closeDelay={100}>
      <HoverCardTrigger asChild>
        {children}
      </HoverCardTrigger>
      <HoverCardContent
        side="right"
        align="start"
        className="w-80 p-0 overflow-hidden"
        sideOffset={8}
      >
        <div className="flex flex-col">
          {/* Header with avatar and name */}
          <div className="p-4 pb-3">
            <div className="flex items-start gap-3">
              {/* Avatar */}
              <div
                className={cn(
                  "relative w-14 h-14 rounded-full flex items-center justify-center text-base font-medium flex-shrink-0 border-2 border-border/40",
                  avatarColor.bg,
                  avatarColor.text
                )}
              >
                {initials}
              </div>

              {/* Name & Email */}
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium text-foreground truncate">
                  {lead.name}
                </h4>
                <p className="text-xs text-muted-foreground truncate mt-0.5">
                  {lead.email}
                </p>
                {lead.phone && (
                  <p className="text-xs text-muted-foreground truncate mt-0.5">
                    {lead.phone}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-3 gap-1.5 px-3 pb-3">
            <Button
              variant="outline"
              size="sm"
              className="flex flex-col items-center gap-1 h-auto py-2 px-2 bg-muted/30 hover:bg-muted border-border/40"
            >
              <MessageSquare className="h-4 w-4 text-muted-foreground" />
              <span className="text-[9px] text-muted-foreground font-medium">
                Message
              </span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="flex flex-col items-center gap-1 h-auto py-2 px-2 bg-muted/30 hover:bg-muted border-border/40"
            >
              <Mail className="h-4 w-4 text-muted-foreground" />
              <span className="text-[9px] text-muted-foreground font-medium">
                Email
              </span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="flex flex-col items-center gap-1 h-auto py-2 px-2 bg-muted/30 hover:bg-muted border-border/40"
              onClick={() => {
                if (lead.phone) {
                  window.location.href = `tel:${lead.phone}`;
                }
              }}
            >
              <Phone className="h-4 w-4 text-muted-foreground" />
              <span className="text-[9px] text-muted-foreground font-medium">
                Call
              </span>
            </Button>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
}