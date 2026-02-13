/**
 * Notion-style Query Builder Filter
 *
 * A "Filter" button that opens a popover panel with stackable condition rows.
 * Each row: [Where/And/Or] [Field] [Operator] [Value] [X]
 * All connectors toggle together (all AND or all OR).
 * Supports enum, text, number, and date field types.
 */

import { useState } from "react";
import { ListFilter, Plus, Trash2 } from "lucide-react";

import { cn } from "@/lib/utils";

import type {
  FilterCondition,
  FilterGroup,
} from "./filter-types";
import { createEmptyCondition, generateId } from "./filter-types";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../ui/popover";
import { ConditionRow } from "./faceted-filter/ConditionRow";
import { SummaryChip } from "./faceted-filter/SummaryChip";

interface FacetedFilterProps {
  groups: FilterGroup[];
  topLogic: "and" | "or";
  onGroupsChange: (groups: FilterGroup[]) => void;
  onTopLogicChange: (logic: "and" | "or") => void;
  activeFilterCount: number;
}

export function FacetedFilter({
  groups,
  topLogic: _topLogic,
  onGroupsChange,
  onTopLogicChange,
  activeFilterCount,
}: FacetedFilterProps) {
  const [open, setOpen] = useState(false);

  const conditions = groups.length > 0 ? groups[0].conditions : [];
  const groupLogic = groups.length > 0 ? groups[0].logic : "and";

  const setConditions = (
    nextConditions: FilterCondition[],
    logic?: "and" | "or"
  ) => {
    if (nextConditions.length === 0) {
      onGroupsChange([]);
      return;
    }

    const groupId = groups.length > 0 ? groups[0].id : generateId();
    onGroupsChange([
      {
        id: groupId,
        logic: logic ?? groupLogic,
        conditions: nextConditions,
      },
    ]);
  };

  const updateCondition = (
    condId: string,
    updater: (condition: FilterCondition) => FilterCondition
  ) => {
    setConditions(
      conditions.map((condition) =>
        condition.id === condId ? updater(condition) : condition
      )
    );
  };

  const removeCondition = (condId: string) => {
    const remaining = conditions.filter((condition) => condition.id !== condId);
    if (remaining.length === 0) {
      onGroupsChange([]);
      setOpen(false);
      return;
    }
    setConditions(remaining);
  };

  const addCondition = () => {
    const newCondition = createEmptyCondition();
    setConditions([...conditions, newCondition]);
  };

  const clearAll = () => {
    onGroupsChange([]);
    setOpen(false);
  };

  const toggleLogic = () => {
    const newLogic = groupLogic === "and" ? "or" : "and";
    setConditions(conditions, newLogic);
    onTopLogicChange(newLogic);
  };

  const handleOpenChange = (isOpen: boolean) => {
    if (isOpen && conditions.length === 0) {
      addCondition();
    }
    setOpen(isOpen);
  };

  const hasFilters = activeFilterCount > 0;

  return (
    <div className="flex items-center gap-2">
      <Popover open={open} onOpenChange={handleOpenChange}>
        <PopoverTrigger asChild>
          <button
            type="button"
            className={cn(
              "inline-flex items-center gap-2 h-8 px-3 rounded-lg border text-xs transition-colors cursor-pointer",
              hasFilters
                ? "bg-primary/5 border-primary/25 text-primary hover:bg-primary/10"
                : "bg-background border-border text-muted-foreground hover:text-foreground hover:border-foreground/20 hover:bg-muted/30"
            )}
          >
            <ListFilter className="h-3.5 w-3.5" />
            <span className="font-medium">Filter</span>
            {hasFilters && (
              <span className="inline-flex items-center justify-center h-[18px] min-w-[18px] px-1 rounded-full bg-primary text-primary-foreground text-[10px] font-semibold">
                {activeFilterCount}
              </span>
            )}
          </button>
        </PopoverTrigger>
        <PopoverContent className="w-[520px] p-0" align="start" sideOffset={8}>
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-border/60">
            <span className="text-xs font-semibold text-foreground">
              Filter rules
            </span>
            {conditions.length > 0 && (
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

          <div className="py-2">
            {conditions.map((condition, index) => (
              <ConditionRow
                key={condition.id}
                condition={condition}
                index={index}
                logic={groupLogic}
                onToggleLogic={toggleLogic}
                onUpdate={(updater) => updateCondition(condition.id, updater)}
                onRemove={() => removeCondition(condition.id)}
              />
            ))}
          </div>

          <div className="px-3 pb-3">
            <button
              type="button"
              onClick={addCondition}
              className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors px-1.5 py-1 rounded-md hover:bg-primary/5"
            >
              <Plus className="h-3 w-3" />
              Add filter rule
            </button>
          </div>
        </PopoverContent>
      </Popover>

      {hasFilters && !open && (
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
          {conditions.map((condition, index) => (
            <span key={condition.id} className="contents">
              {index > 0 && (
                <span className="text-[10px] font-medium text-muted-foreground/60 flex-shrink-0 uppercase">
                  {groupLogic}
                </span>
              )}
              <SummaryChip
                condition={condition}
                onRemove={() => removeCondition(condition.id)}
              />
            </span>
          ))}
          <button
            type="button"
            onClick={clearAll}
            className="text-[11px] text-muted-foreground hover:text-destructive transition-colors flex-shrink-0 ml-0.5 px-1.5 py-0.5 rounded hover:bg-destructive/5"
          >
            Clear
          </button>
        </div>
      )}
    </div>
  );
}
