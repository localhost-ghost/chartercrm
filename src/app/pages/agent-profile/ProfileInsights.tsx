import { Award, BarChart3, Clock, TrendingUp } from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
} from "recharts";

import { cn } from "@/lib/utils";

import { Button } from "../../components/ui/button";
import {
  KPIS,
  MONTHLY_LEADS,
  PERFORMANCE_HIGHLIGHTS,
  PIPELINE_BY_STATUS,
  RECENT_ACTIVITY,
} from "./data";

export function ProfileInsights() {
  return (
    <div className="lg:col-span-2 flex flex-col gap-5">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {KPIS.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="bg-card rounded-lg border border-border p-4 flex flex-col gap-2"
            >
              <div className="flex items-center justify-between">
                <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center", kpi.color)}>
                  <Icon className="h-4 w-4" />
                </div>
                <span className="text-[10px] font-medium text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-full">
                  {kpi.change}
                </span>
              </div>
              <div>
                <p className="text-2xl font-accent text-foreground">{kpi.value}</p>
                <p className="text-[11px] text-muted-foreground">{kpi.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-card rounded-lg border border-border p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-accent text-foreground flex items-center gap-2">
              <TrendingUp className="h-3.5 w-3.5 text-muted-foreground" />
              Leads Over Time
            </h3>
            <span className="text-[10px] text-muted-foreground">Last 6 months</span>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={MONTHLY_LEADS} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="leadsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#DAE5D0" stopOpacity={0.6} />
                  <stop offset="95%" stopColor="#DAE5D0" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="wonGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#D6E4E5" stopOpacity={0.6} />
                  <stop offset="95%" stopColor="#D6E4E5" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E2DF" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#595956" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "#595956" }} axisLine={false} tickLine={false} />
              <RechartsTooltip
                contentStyle={{
                  background: "#fff",
                  border: "1px solid #E2E2DF",
                  borderRadius: 8,
                  fontSize: 12,
                  boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                }}
              />
              <Area type="monotone" dataKey="leads" stroke="#7a9b6d" strokeWidth={2} fill="url(#leadsGradient)" name="Total Leads" />
              <Area type="monotone" dataKey="won" stroke="#5a8a82" strokeWidth={2} fill="url(#wonGradient)" name="Won" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card rounded-lg border border-border p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-accent text-foreground flex items-center gap-2">
              <BarChart3 className="h-3.5 w-3.5 text-muted-foreground" />
              Current Pipeline
            </h3>
            <span className="text-[10px] text-muted-foreground">
              {PIPELINE_BY_STATUS.reduce((sum, datum) => sum + datum.count, 0)} total
            </span>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={PIPELINE_BY_STATUS} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E2DF" vertical={false} />
              <XAxis dataKey="status" tick={{ fontSize: 10, fill: "#595956" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "#595956" }} axisLine={false} tickLine={false} />
              <RechartsTooltip
                contentStyle={{
                  background: "#fff",
                  border: "1px solid #E2E2DF",
                  borderRadius: 8,
                  fontSize: 12,
                  boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                }}
              />
              <Bar dataKey="count" radius={[4, 4, 0, 0]} name="Leads">
                {PIPELINE_BY_STATUS.map((entry) => (
                  <Cell key={entry.status} fill={entry.fill} stroke="#E2E2DF" strokeWidth={1} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-card rounded-lg border border-border p-5">
        <h3 className="text-sm font-accent text-foreground mb-3 flex items-center gap-2">
          <Award className="h-3.5 w-3.5 text-muted-foreground" />
          Performance Highlights
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {PERFORMANCE_HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-start gap-3 p-3 rounded-lg bg-muted/15 border border-border/40"
              >
                <div className={cn("w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0", item.bg)}>
                  <Icon className="h-4 w-4 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider">
                    {item.label}
                  </p>
                  <p className="text-sm font-medium text-foreground">{item.value}</p>
                  <p className="text-[11px] text-muted-foreground">{item.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-card rounded-lg border border-border p-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-accent text-foreground flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 text-muted-foreground" />
            Recent Activity
          </h3>
          <Button variant="ghost" size="sm" className="h-7 text-xs text-muted-foreground">
            View All
          </Button>
        </div>
        <div className="space-y-0">
          {RECENT_ACTIVITY.map((activity, idx) => {
            const Icon = activity.icon;
            return (
              <div
                key={idx}
                className={cn(
                  "flex items-center gap-3 py-2.5 group",
                  idx < RECENT_ACTIVITY.length - 1 && "border-b border-border/30"
                )}
              >
                <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0", activity.iconBg)}>
                  <Icon className="h-3.5 w-3.5 text-muted-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm text-foreground font-medium">{activity.action}</span>
                    <span className="text-muted-foreground/30">·</span>
                    <span className="text-sm text-foreground">{activity.lead}</span>
                  </div>
                  <p className="text-[11px] text-muted-foreground truncate">{activity.detail}</p>
                </div>
                <span className="text-[10px] text-muted-foreground flex-shrink-0">{activity.time}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
