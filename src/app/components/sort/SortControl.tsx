/**
 * Sort Control — 3 switchable UI variants for sorting leads.
 *
 * Variant A  "Dropdown"     – A compact button → popover with field list + direction toggles.
 * Variant B  "Quick Pills"  – Horizontal pill buttons for instant one-click sorting.
 * Variant C  "Sort Builder" – Notion-style stackable multi-level sort rules.
 */

import React, { useState } from "react";
import {
  SortRule,
  SortField,
  SortDirection,
  SORT_FIELD_META,
  SORT_FIELDS,
} from "./sort-types";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "../ui/tooltip";
import {
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  X,
  Plus,
  Clock,
  Calendar,
  Users,
  Flag,
  CircleDot,
  User,
  Trash2,
} from "lucide-react";
import { cn } from "@/lib/utils";

// ── Icon map ─────────────────────────────────────────────────
const SORT_ICONS: Record<SortField, React.ReactNode> = {
  created:   <Clock className="h-3.5 w-3.5" />,
  tripStart: <Calendar className="h-3.5 w-3.5" />,
  pax:       <Users className="h-3.5 w-3.5" />,
  priority:  <Flag className="h-3.5 w-3.5" />,
  status:    <CircleDot className="h-3.5 w-3.5" />,
  name:      <User className="h-3.5 w-3.5" />,
};

export type SortVariant = "dropdown" | "pills" | "builder";

interface SortControlProps {
  rules: SortRule[];
  onRulesChange: (rules: SortRule[]) => void;
  variant: SortVariant;
}

export function SortControl({ rules, onRulesChange, variant }: SortControlProps) {
  switch (variant) {
    case "dropdown":
      return <DropdownSort rules={rules} onRulesChange={onRulesChange} />;
    case "pills":
      return <PillsSort rules={rules} onRulesChange={onRulesChange} />;
    case "builder":
      return <BuilderSort rules={rules} onRulesChange={onRulesChange} />;
  }
}

// ═══════════════════════════════════════════════════════════════
// VARIANT A — Dropdown
// ═══════════════════════════════════════════════════════════════
function DropdownSort({
  rules,
  onRulesChange,
}: {
  rules: SortRule[];
  onRulesChange: (rules: SortRule[]) => void;
}) {
  const [open, setOpen] = useState(false);
  const activeRule = rules[0] ?? null;

  const handleSelect = (field: SortField) => {
    if (activeRule?.field === field) {
      // Toggle direction
      onRulesChange([{ field, direction: activeRule.direction === "asc" ? "desc" : "asc" }]);
    } else {
      onRulesChange([{ field, direction: SORT_FIELD_META[field].defaultDir }]);
    }
  };

  const clearSort = () => {
    onRulesChange([]);
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className={cn(
            "inline-flex items-center gap-2 h-8 px-3 rounded-lg border text-xs transition-colors cursor-pointer",
            activeRule
              ? "bg-primary/5 border-primary/25 text-primary hover:bg-primary/10"
              : "bg-background border-border text-muted-foreground hover:text-foreground hover:border-foreground/20 hover:bg-muted/30"
          )}
        >
          <ArrowUpDown className="h-3.5 w-3.5" />
          <span className="font-medium">
            {activeRule
              ? `${SORT_FIELD_META[activeRule.field].label}`
              : "Sort"}
          </span>
          {activeRule && (
            <span className="text-[10px] opacity-70">
              {activeRule.direction === "asc" ? "↑" : "↓"}
            </span>
          )}
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-[240px] p-0" align="start" sideOffset={8}>
        {/* Header */}
        <div className="flex items-center justify-between px-3 py-2.5 border-b border-border/60">
          <span className="text-xs font-semibold text-foreground">Sort by</span>
          {activeRule && (
            <button
              type="button"
              onClick={clearSort}
              className="inline-flex items-center gap-1 text-[11px] text-muted-foreground hover:text-destructive transition-colors"
            >
              <X className="h-3 w-3" />
              Clear
            </button>
          )}
        </div>

        {/* Field list */}
        <div className="py-1.5">
          {SORT_FIELDS.map((field) => {
            const meta = SORT_FIELD_META[field];
            const isActive = activeRule?.field === field;
            const dir = isActive ? activeRule.direction : null;

            return (
              <button
                type="button"
                key={field}
                onClick={() => handleSelect(field)}
                className={cn(
                  "flex items-center gap-2.5 w-full px-3 py-2 text-xs transition-colors text-left group/item",
                  isActive
                    ? "bg-primary/5 text-foreground"
                    : "text-muted-foreground hover:bg-muted/30 hover:text-foreground"
                )}
              >
                <span className={cn(
                  "transition-colors",
                  isActive ? "text-primary" : "text-muted-foreground/70 group-hover/item:text-muted-foreground"
                )}>
                  {SORT_ICONS[field]}
                </span>
                <span className="flex-1 font-medium">{meta.label}</span>
                {isActive && (
                  <span className="inline-flex items-center gap-1 text-[10px] text-primary">
                    {dir === "asc" ? (
                      <>
                        <ArrowUp className="h-3 w-3" />
                        {meta.ascLabel}
                      </>
                    ) : (
                      <>
                        <ArrowDown className="h-3 w-3" />
                        {meta.descLabel}
                      </>
                    )}
                  </span>
                )}
                {!isActive && (
                  <span className="text-[10px] text-muted-foreground/40 opacity-0 group-hover/item:opacity-100 transition-opacity">
                    {meta.defaultDir === "asc" ? meta.ascLabel : meta.descLabel}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </PopoverContent>
    </Popover>
  );
}

// ═══════════════════════════════════════════════════════════════
// VARIANT B — Quick Pills
// ═══════════════════════════════════════════════════════════════
function PillsSort({
  rules,
  onRulesChange,
}: {
  rules: SortRule[];
  onRulesChange: (rules: SortRule[]) => void;
}) {
  const activeRule = rules[0] ?? null;

  const handleClick = (field: SortField) => {
    if (activeRule?.field === field) {
      // Toggle direction, or deactivate on third click
      if (activeRule.direction === SORT_FIELD_META[field].defaultDir) {
        // Flip direction
        onRulesChange([{ field, direction: activeRule.direction === "asc" ? "desc" : "asc" }]);
      } else {
        // Third click — clear
        onRulesChange([]);
      }
    } else {
      onRulesChange([{ field, direction: SORT_FIELD_META[field].defaultDir }]);
    }
  };

  return (
    <div className="flex items-center gap-1">
      <span className="text-xs text-muted-foreground/60 mr-1 flex-shrink-0">
        <ArrowUpDown className="h-3.5 w-3.5" />
      </span>
      {SORT_FIELDS.map((field) => {
        const meta = SORT_FIELD_META[field];
        const isActive = activeRule?.field === field;
        const dir = isActive ? activeRule.direction : null;

        return (
          <Tooltip key={field}>
            <TooltipTrigger asChild>
              <button
                type="button"
                onClick={() => handleClick(field)}
                className={cn(
                  "inline-flex items-center gap-1.5 h-7 px-2.5 rounded-full border text-[11px] font-medium transition-colors cursor-pointer flex-shrink-0",
                  isActive
                    ? "bg-primary/8 border-primary/25 text-primary"
                    : "bg-background border-border/70 text-muted-foreground hover:text-foreground hover:border-foreground/20 hover:bg-muted/20"
                )}
              >
                {SORT_ICONS[field]}
                <span>{meta.shortLabel}</span>
                {isActive && (
                  dir === "asc"
                    ? <ArrowUp className="h-3 w-3 opacity-70" />
                    : <ArrowDown className="h-3 w-3 opacity-70" />
                )}
              </button>
            </TooltipTrigger>
            <TooltipContent side="bottom" className="text-xs">
              {isActive
                ? `Click to ${dir === SORT_FIELD_META[field].defaultDir ? "reverse" : "clear"}`
                : `Sort by ${meta.label} (${meta.defaultDir === "asc" ? meta.ascLabel : meta.descLabel})`
              }
            </TooltipContent>
          </Tooltip>
        );
      })}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// VARIANT C — Sort Builder (multi-level)
// ═══════════════════════════════════════════════════════════════
function BuilderSort({
  rules,
  onRulesChange,
}: {
  rules: SortRule[];
  onRulesChange: (rules: SortRule[]) => void;
}) {
  const [open, setOpen] = useState(false);
  const hasSort = rules.length > 0;

  const addRule = () => {
    // Find a field not already used
    const usedFields = new Set(rules.map((r) => r.field));
    const available = SORT_FIELDS.find((f) => !usedFields.has(f)) || SORT_FIELDS[0];
    onRulesChange([...rules, { field: available, direction: SORT_FIELD_META[available].defaultDir }]);
  };

  const updateRule = (index: number, updates: Partial<SortRule>) => {
    onRulesChange(
      rules.map((r, i) => (i === index ? { ...r, ...updates } : r))
    );
  };

  const removeRule = (index: number) => {
    const next = rules.filter((_, i) => i !== index);
    if (next.length === 0) {
      onRulesChange([]);
      setOpen(false);
    } else {
      onRulesChange(next);
    }
  };

  const clearAll = () => {
    onRulesChange([]);
    setOpen(false);
  };

  const handleOpenChange = (isOpen: boolean) => {
    if (isOpen && rules.length === 0) {
      const defaultField: SortField = "created";
      onRulesChange([{ field: defaultField, direction: SORT_FIELD_META[defaultField].defaultDir }]);
    }
    setOpen(isOpen);
  };

  const usedFields = new Set(rules.map((r) => r.field));
  const canAddMore = SORT_FIELDS.some((f) => !usedFields.has(f));

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className={cn(
            "inline-flex items-center gap-2 h-8 px-3 rounded-lg border text-xs transition-colors cursor-pointer",
            hasSort
              ? "bg-primary/5 border-primary/25 text-primary hover:bg-primary/10"
              : "bg-background border-border text-muted-foreground hover:text-foreground hover:border-foreground/20 hover:bg-muted/30"
          )}
        >
          <ArrowUpDown className="h-3.5 w-3.5" />
          <span className="font-medium">Sort</span>
          {hasSort && (
            <span className="inline-flex items-center justify-center h-[18px] min-w-[18px] px-1 rounded-full bg-primary text-primary-foreground text-[10px] font-semibold">
              {rules.length}
            </span>
          )}
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-[400px] p-0" align="start" sideOffset={8}>
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-border/60">
          <span className="text-xs font-semibold text-foreground">Sort rules</span>
          {rules.length > 0 && (
            <button
              type="button"
              onClick={clearAll}
              className="inline-flex items-center gap-1 text-[11px] text-muted-foreground hover:text-destructive transition-colors"
            >
              <Trash2 className="h-3 w-3" />
              Clear all
            </button>
          )}
        </div>

        {/* Sort rows */}
        <div className="py-2">
          {rules.map((rule, idx) => (
            <div
              key={`${rule.field}-${idx}`}
              className="flex items-center gap-1.5 px-3 py-1 group/row hover:bg-muted/20 transition-colors"
            >
              {/* Prefix */}
              <span className="w-[52px] flex-shrink-0 text-xs text-muted-foreground font-medium pl-1.5">
                {idx === 0 ? "Sort by" : "then"}
              </span>

              {/* Field */}
              <div className="flex-1 min-w-0">
                <Select
                  value={rule.field}
                  onValueChange={(val) => {
                    const newField = val as SortField;
                    updateRule(idx, {
                      field: newField,
                      direction: SORT_FIELD_META[newField].defaultDir,
                    });
                  }}
                >
                  <SelectTrigger className="h-7 text-[11px] border-border/60 bg-background shadow-none">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {SORT_FIELDS.filter(
                      (f) => !usedFields.has(f) || f === rule.field
                    ).map((f) => (
                      <SelectItem key={f} value={f} className="text-xs">
                        {SORT_FIELD_META[f].label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Direction toggle */}
              <button
                type="button"
                onClick={() =>
                  updateRule(idx, {
                    direction: rule.direction === "asc" ? "desc" : "asc",
                  })
                }
                className={cn(
                  "inline-flex items-center gap-1 h-7 px-2 rounded-md border text-[11px] font-medium transition-colors cursor-pointer flex-shrink-0",
                  "border-border/60 bg-background hover:bg-muted/30 text-muted-foreground hover:text-foreground"
                )}
              >
                {rule.direction === "asc" ? (
                  <>
                    <ArrowUp className="h-3 w-3" />
                    <span>{SORT_FIELD_META[rule.field].ascLabel}</span>
                  </>
                ) : (
                  <>
                    <ArrowDown className="h-3 w-3" />
                    <span>{SORT_FIELD_META[rule.field].descLabel}</span>
                  </>
                )}
              </button>

              {/* Remove */}
              <button
                type="button"
                onClick={() => removeRule(idx)}
                className="flex-shrink-0 p-1 rounded-md text-muted-foreground/40 hover:text-destructive hover:bg-destructive/5 opacity-0 group-hover/row:opacity-100 transition-colors"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* Add sort level */}
        {canAddMore && (
          <div className="px-3 pb-3">
            <button
              type="button"
              onClick={addRule}
              className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors px-1.5 py-1 rounded-md hover:bg-primary/5"
            >
              <Plus className="h-3 w-3" />
              Add sort level
            </button>
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}
