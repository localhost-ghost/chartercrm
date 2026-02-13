import * as React from "react"
import { cn } from "@/lib/utils"
import {
  Users,
  Bus,
  Bell,
  ChevronDown,
  LogOut,
} from "lucide-react"
import { Button } from "./ui/button"
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "./ui/tooltip"

// ── Status types & config ───────────────────────────────────
type AgentStatus = "online" | "away" | "offline"

const STATUS_META: Record<AgentStatus, { label: string; dot: string; text: string }> = {
  online:  { label: "Online",  dot: "bg-emerald-500", text: "text-emerald-700" },
  away:    { label: "Away",    dot: "bg-amber-400",   text: "text-amber-700" },
  offline: { label: "Offline", dot: "bg-zinc-400",    text: "text-zinc-500" },
}

const ALL_STATUSES: AgentStatus[] = ["online", "away", "offline"]

// ── Segmented status bar (expanded only) ────────────────────
function StatusSegmentedBar({ status, onChange }: { status: AgentStatus; onChange: (s: AgentStatus) => void }) {
  return (
    <div className="flex items-center gap-0.5 mt-2 p-0.5 rounded-lg bg-sidebar-accent/40 border border-sidebar-border">
      {ALL_STATUSES.map((s) => {
        const meta = STATUS_META[s]
        const isActive = status === s
        return (
          <button
            key={s}
            type="button"
            onClick={() => onChange(s)}
            className={cn(
              "flex-1 flex items-center justify-center gap-1.5 py-1 rounded-md text-[10px] font-medium transition-colors",
              isActive
                ? cn("bg-background shadow-sm border border-border/60", meta.text)
                : "text-muted-foreground/60 hover:text-muted-foreground"
            )}
          >
            <span className={cn("w-1.5 h-1.5 rounded-full transition-colors", isActive ? meta.dot : "bg-muted-foreground/20")} />
            {meta.label}
          </button>
        )
      })}
    </div>
  )
}

// ── Main component ──────────────────────────────────────────
interface SidebarProps extends React.HTMLAttributes<HTMLDivElement> {
  collapsed?: boolean
  onProfileClick?: () => void
}

export function Sidebar({ className, style, collapsed = false, onProfileClick, ...props }: SidebarProps) {
  const [agentStatus, setAgentStatus] = React.useState<AgentStatus>("online")

  return (
    <div
      className={cn(
        "min-h-screen border-r bg-sidebar left-0 top-0 flex flex-col justify-between overflow-hidden",
        className
      )}
      style={style}
      {...props}
    >
      {/* ── Top section ── */}
      <div className={cn("py-4", collapsed ? "space-y-2" : "space-y-4")}>
        <div className={cn(collapsed ? "px-1.5 py-1" : "px-3 py-2")}>
          {/* Logo + notification */}
          {collapsed ? (
            <div className="flex flex-col items-center gap-2">
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="w-9 h-9 rounded-lg bg-sidebar-accent/50 border border-sidebar-border flex items-center justify-center">
                    <Bus className="h-5 w-5 text-sidebar-foreground" />
                  </div>
                </TooltipTrigger>
                <TooltipContent side="right"><p>CharterFlow</p></TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    aria-label="Open notifications"
                    className="w-8 h-8 rounded-md flex items-center justify-center text-sidebar-foreground/70 hover:bg-sidebar-accent/50 transition-colors"
                  >
                    <Bell className="h-4 w-4" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="right"><p>Notifications</p></TooltipContent>
              </Tooltip>
            </div>
          ) : (
            <div className="mb-2 px-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold tracking-tight text-sidebar-foreground flex items-center gap-2 whitespace-nowrap">
                <Bus className="h-5 w-5 flex-shrink-0" />
                CharterFlow
              </h2>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Open notifications"
                className="h-8 w-8 text-sidebar-foreground/70 flex-shrink-0"
              >
                <Bell className="h-4 w-4" />
              </Button>
            </div>
          )}

          {/* Leads nav item */}
          <div className={cn(collapsed ? "mt-4" : "space-y-1 mt-6")}>
            {collapsed ? (
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="flex justify-center">
                    <button
                      type="button"
                      aria-label="Open leads"
                      className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center shadow-sm border border-sidebar-border/50 text-sidebar-foreground"
                    >
                      <Users className="h-4 w-4" />
                    </button>
                  </div>
                </TooltipTrigger>
                <TooltipContent side="right"><p>Leads</p></TooltipContent>
              </Tooltip>
            ) : (
              <Button variant="secondary" className="w-full justify-start font-medium shadow-sm border-sidebar-border/50 whitespace-nowrap overflow-hidden">
                <Users className="mr-2 h-4 w-4 flex-shrink-0" />
                Leads
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* ── Bottom section ── */}
      <div className={cn(collapsed ? "px-1.5 pb-3" : "px-4 pb-4")}>
        {collapsed ? (
          /* ── Collapsed bottom ── */
          <div className="flex flex-col items-center gap-2">
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  aria-label="Open profile"
                  className="h-8 w-8 rounded-full bg-sidebar-primary flex items-center justify-center text-sidebar-primary-foreground text-xs font-bold cursor-pointer hover:ring-2 hover:ring-sidebar-ring transition-colors"
                  onClick={onProfileClick}
                >
                  JD
                </button>
              </TooltipTrigger>
              <TooltipContent side="right">
                <p className="font-medium">John Doe</p>
                <p className="text-muted-foreground text-xs">Broker Agent</p>
              </TooltipContent>
            </Tooltip>

            {/* Status dot */}
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="flex items-center justify-center py-1">
                  <div className={cn("w-2 h-2 rounded-full", STATUS_META[agentStatus].dot)} />
                </div>
              </TooltipTrigger>
              <TooltipContent side="right"><p>{STATUS_META[agentStatus].label}</p></TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  aria-label="Log out"
                  className="w-8 h-8 rounded-md flex items-center justify-center text-muted-foreground hover:text-destructive transition-colors"
                >
                  <LogOut className="h-3.5 w-3.5" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="right"><p>Log Out</p></TooltipContent>
            </Tooltip>
          </div>
        ) : (
          /* ── Expanded bottom ── */
          <>
            <button
              type="button"
              aria-label="Open profile"
              className="flex items-center gap-3 p-2 rounded-lg bg-sidebar-accent/50 border border-sidebar-border mb-1 cursor-pointer hover:bg-sidebar-accent/70 transition-colors"
              onClick={onProfileClick}
            >
              <div className="h-8 w-8 rounded-full bg-sidebar-primary flex items-center justify-center text-sidebar-primary-foreground text-xs font-bold flex-shrink-0">
                JD
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-medium leading-none truncate text-sidebar-foreground whitespace-nowrap">John Doe</p>
                <p className="text-xs text-muted-foreground truncate whitespace-nowrap">Broker Agent</p>
              </div>
              <ChevronDown className="h-4 w-4 text-muted-foreground flex-shrink-0" />
            </button>

            <StatusSegmentedBar status={agentStatus} onChange={setAgentStatus} />

            <Button variant="ghost" size="sm" className="w-full justify-start text-muted-foreground hover:text-destructive mt-3 whitespace-nowrap overflow-hidden">
              <LogOut className="mr-2 h-4 w-4 flex-shrink-0" />
              Log Out
            </Button>
          </>
        )}
      </div>
    </div>
  )
}
