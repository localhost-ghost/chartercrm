import React, { useEffect, useMemo, useState } from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { 
  Search, 
  Plus, 
} from "lucide-react";

// Filter system imports
import {
  FilterGroup,
  applyFilters,
} from "../components/filters/filter-types";
import { FacetedFilter } from "../components/filters/FacetedFilter";

// Sort system imports
import type { SortRule } from "../components/sort/sort-types";
import { applySortRules } from "../components/sort/sort-types";
import { SortControl } from "../components/sort/SortControl";

// Table variants & detail view
import { GroupedRows } from "../components/table-variants/GroupedRows";
import { BalancedRows } from "../components/table-variants/BalancedRows";
import type { Lead } from "../components/table-variants/types";
import { STATUS_TO_PRIMARY } from "../components/table-variants/types";
import { LeadDetailPage } from "../components/lead-detail/LeadDetailPage";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "../components/ui/tooltip";
import { Rows3, Columns3 } from "lucide-react";

import { cn } from "@/lib/utils";

// ── Quick filter definitions ─────────────────────────────────────
type QuickFilterKey = 'new' | 'in_progress' | 'closed';

const QUICK_FILTERS: { key: QuickFilterKey; label: string }[] = [
  { key: 'new',         label: 'New' },
  { key: 'in_progress', label: 'In Progress' },
  { key: 'closed',      label: 'Closed' },
];

interface LeadsPageProps {
  onAddLeadClick?: () => void;
  leads: Lead[];
  onUpdateLead: (lead: Lead) => void;
}

function readQueryParam(key: string): string | null {
  if (typeof window === "undefined") return null;
  return new URLSearchParams(window.location.search).get(key);
}

function readJsonQueryParam<T>(key: string, fallback: T): T {
  const raw = readQueryParam(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function LeadsPage({ onAddLeadClick, leads, onUpdateLead }: LeadsPageProps) {
  const [searchQuery, setSearchQuery] = useState(() => readQueryParam("q") ?? "");
  const [viewMode, setViewMode] = useState<'standard' | 'balanced'>(() => {
    const view = readQueryParam("view");
    return view === "balanced" ? "balanced" : "standard";
  });
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(
    () => readQueryParam("lead") ?? null
  );
  
  // Universal structured filter state
  const [filterGroups, setFilterGroups] = useState<FilterGroup[]>(
    () => readJsonQueryParam<FilterGroup[]>("filters", [])
  );
  const [topLogic, setTopLogic] = useState<'and' | 'or'>(() => {
    const logic = readQueryParam("logic");
    return logic === "or" ? "or" : "and";
  });

  // Sort state
  const [sortRules, setSortRules] = useState<SortRule[]>(
    () => readJsonQueryParam<SortRule[]>("sort", [])
  );

  // Quick filter state
  const [quickFilter, setQuickFilter] = useState<QuickFilterKey | null>(() => {
    const raw = readQueryParam("quick");
    if (raw === "new" || raw === "in_progress" || raw === "closed") return raw;
    return null;
  });

  useEffect(() => {
    const url = new URL(window.location.href);
    if (searchQuery) url.searchParams.set("q", searchQuery);
    else url.searchParams.delete("q");

    if (viewMode !== "standard") url.searchParams.set("view", viewMode);
    else url.searchParams.delete("view");

    if (quickFilter) url.searchParams.set("quick", quickFilter);
    else url.searchParams.delete("quick");

    if (selectedLeadId) url.searchParams.set("lead", selectedLeadId);
    else url.searchParams.delete("lead");

    if (filterGroups.length > 0) {
      url.searchParams.set("filters", JSON.stringify(filterGroups));
      url.searchParams.set("logic", topLogic);
    } else {
      url.searchParams.delete("filters");
      url.searchParams.delete("logic");
    }

    if (sortRules.length > 0) {
      url.searchParams.set("sort", JSON.stringify(sortRules));
    } else {
      url.searchParams.delete("sort");
    }

    window.history.replaceState(null, "", `${url.pathname}?${url.searchParams.toString()}`);
  }, [
    filterGroups,
    quickFilter,
    searchQuery,
    selectedLeadId,
    sortRules,
    topLogic,
    viewMode,
  ]);

  // Count active conditions
  const activeFilterCount = useMemo(() => {
    return filterGroups.reduce((sum, g) => sum + g.conditions.length, 0);
  }, [filterGroups]);

  // Clear everything
  const clearAllFilters = () => {
    setFilterGroups([]);
    setSearchQuery("");
    setQuickFilter(null);
  };

  // Quick filter counts (computed from the full leads list, not filtered)
  const quickFilterCounts = useMemo(() => ({
    new: leads.filter(l => l.lastActivity?.type === 'created' && l.status === 'Open').length,
    in_progress: leads.filter(l => (STATUS_TO_PRIMARY[l.status] || 'Open') === 'In Progress').length,
    closed: leads.filter(l => (STATUS_TO_PRIMARY[l.status] || 'Open') === 'Closed').length,
  }), [leads]);

  // Filter leads using the universal filter engine + quick filter
  const filteredLeads = useMemo(() => {
    return leads.filter(lead => {
      // Quick filter gate
      if (quickFilter === 'new' && !(lead.lastActivity?.type === 'created' && lead.status === 'Open')) return false;
      if (quickFilter === 'in_progress' && (STATUS_TO_PRIMARY[lead.status] || 'Open') !== 'In Progress') return false;
      if (quickFilter === 'closed' && (STATUS_TO_PRIMARY[lead.status] || 'Open') !== 'Closed') return false;

      const searchLower = searchQuery.toLowerCase();
      const matchesSearch = !searchQuery ||
        lead.name.toLowerCase().includes(searchLower) ||
        lead.email.toLowerCase().includes(searchLower) ||
        lead.id.toLowerCase().includes(searchLower) ||
        lead.fromLoc.toLowerCase().includes(searchLower) ||
        lead.toLoc.toLowerCase().includes(searchLower);
      
      const matchesFilters = applyFilters(lead, filterGroups, topLogic);

      return matchesSearch && matchesFilters;
    });
  }, [leads, searchQuery, filterGroups, topLogic, quickFilter]);

  // Sort filtered leads
  const sortedLeads = useMemo(() => {
    return applySortRules(filteredLeads, sortRules);
  }, [filteredLeads, sortRules]);

  const handleUpdateLead = (updatedLead: Lead) => {
    onUpdateLead(updatedLead);
  };

  // If a lead is selected, show the detail view
  const selectedLead = selectedLeadId ? leads.find(l => l.id === selectedLeadId) : null;
  if (selectedLead) {
    return (
      <LeadDetailPage
        lead={selectedLead}
        onBack={() => setSelectedLeadId(null)}
        onUpdateLead={handleUpdateLead}
      />
    );
  }

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Header Toolbar */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-border bg-background sticky top-0 z-10">
        <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold font-accent">Leads</h1>
            <Badge variant="outline" className="text-xs text-muted-foreground font-normal border-border bg-muted/30">
                {filteredLeads.length} of {leads.length}
            </Badge>
            {/* View toggle */}
            <div className="flex items-center rounded-lg border border-border overflow-hidden">
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    aria-label="Switch to standard table view"
                    onClick={() => setViewMode('standard')}
                    className={`p-1.5 transition-colors ${
                      viewMode === 'standard'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted/20 text-muted-foreground hover:bg-muted/40'
                    }`}
                  >
                    <Rows3 className="h-3.5 w-3.5" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="bottom"><p>Standard view</p></TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    aria-label="Switch to balanced table view"
                    onClick={() => setViewMode('balanced')}
                    className={`p-1.5 transition-colors border-l border-border ${
                      viewMode === 'balanced'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted/20 text-muted-foreground hover:bg-muted/40'
                    }`}
                  >
                    <Columns3 className="h-3.5 w-3.5" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="bottom"><p>Balanced view</p></TooltipContent>
              </Tooltip>
            </div>
        </div>
        <div className="flex items-center gap-3">
            <div className="relative w-64">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input 
                    name="lead-search"
                    autoComplete="off"
                    aria-label="Search leads"
                    placeholder="Search leads…" 
                    className="pl-9 h-9 bg-muted/30 border-muted focus:bg-background transition-colors"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            <Button size="sm" className="h-9 bg-primary text-primary-foreground hover:bg-primary/90 shadow-none" onClick={onAddLeadClick}>
                <Plus className="mr-2 h-4 w-4" />
                Add Lead
            </Button>
        </div>
      </div>

      {/* Faceted Filter Bar */}
      <div className="px-6 py-2.5 border-b border-border/60 bg-muted/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            {/* Quick Filters */}
            <div className="flex items-center gap-1.5">
              {QUICK_FILTERS.map((qf) => {
                const isActive = quickFilter === qf.key;
                const count = quickFilterCounts[qf.key];
                return (
                  <button
                    key={qf.key}
                    type="button"
                    onClick={() => setQuickFilter(isActive ? null : qf.key)}
                    className={cn(
                      "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[12px] font-medium transition-colors whitespace-nowrap",
                      isActive
                        ? "bg-[#3a3a3a] text-white border-[#3a3a3a]"
                        : "bg-transparent text-muted-foreground border-border/50 hover:bg-muted/30 hover:border-border"
                    )}
                  >
                    <div className={cn(
                      "w-1.5 h-1.5 rounded-full flex-shrink-0",
                      isActive ? "bg-white/70" : "bg-muted-foreground/40"
                    )} />
                    {qf.label}
                    <span className={cn(
                      "text-[12px] tabular-nums",
                      isActive ? "text-white/70" : "text-muted-foreground/60"
                    )}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Divider */}
            <div className="w-px h-5 bg-border/60 flex-shrink-0" />

            <FacetedFilter
              groups={filterGroups}
              topLogic={topLogic}
              onGroupsChange={setFilterGroups}
              onTopLogicChange={setTopLogic}
              activeFilterCount={activeFilterCount}
            />

            {/* Divider */}
            <div className="w-px h-5 bg-border/60 flex-shrink-0" />

            <SortControl
              rules={sortRules}
              onRulesChange={setSortRules}
              variant="dropdown"
            />
          </div>
        </div>
      </div>

      {/* Table Content */}
      <div className="flex-1 overflow-auto">
        {viewMode === 'standard' ? (
          <GroupedRows leads={sortedLeads} onClearFilters={clearAllFilters} onLeadClick={setSelectedLeadId} />
        ) : (
          <BalancedRows leads={sortedLeads} onClearFilters={clearAllFilters} onLeadClick={setSelectedLeadId} />
        )}
      </div>
    </div>
  );
}
