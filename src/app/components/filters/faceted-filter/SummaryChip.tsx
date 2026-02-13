import { X } from "lucide-react";

import type { FilterCondition } from "../filter-types";
import { FIELD_META, getOperatorsForField } from "../filter-types";

interface SummaryChipProps {
  condition: FilterCondition;
  onRemove: () => void;
}

export function SummaryChip({ condition, onRemove }: SummaryChipProps) {
  const meta = FIELD_META[condition.field];
  const operators = getOperatorsForField(condition.field);
  const opLabel =
    operators.find((o) => o.value === condition.operator)?.label ||
    condition.operator;
  const isNoValue =
    condition.operator === "is_empty" ||
    condition.operator === "is_not_empty";

  const getDisplayValue = () => {
    if (isNoValue) return "";
    if (
      condition.value === "" ||
      (Array.isArray(condition.value) && condition.value.length === 0)
    ) {
      return "…";
    }
    if (Array.isArray(condition.value)) {
      return condition.value.length <= 2
        ? condition.value.join(", ")
        : `${condition.value[0]} +${condition.value.length - 1}`;
    }
    return String(condition.value);
  };

  const displayVal = getDisplayValue();

  return (
    <div className="inline-flex items-center h-6 rounded-md border border-border/80 bg-muted/30 text-[11px] text-foreground flex-shrink-0 overflow-hidden">
      <span className="px-2 font-medium text-muted-foreground">
        {meta.label}
      </span>
      <span className="px-1.5 text-muted-foreground/70 border-l border-border/60 bg-muted/20">
        {opLabel}
      </span>
      {!isNoValue && displayVal && (
        <span className="px-1.5 font-medium border-l border-border/60">
          {displayVal}
        </span>
      )}
      <button
        type="button"
        aria-label="Remove filter summary"
        onClick={(event) => {
          event.stopPropagation();
          onRemove();
        }}
        className="px-1 border-l border-border/60 h-full flex items-center text-muted-foreground/50 hover:text-destructive hover:bg-destructive/5 transition-colors"
      >
        <X className="h-3 w-3" />
      </button>
    </div>
  );
}
