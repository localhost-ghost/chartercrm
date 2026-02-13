import { X } from "lucide-react";

import { cn } from "@/lib/utils";

import {
  FIELD_META,
  FIELD_OPTIONS,
  getOperatorsForField,
  createEmptyCondition,
  type FilterCondition,
  type FilterField,
  type FilterOperator,
} from "../filter-types";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../ui/select";
import { ConditionValueInput } from "./ConditionValueInput";

interface ConditionRowProps {
  condition: FilterCondition;
  index: number;
  logic: "and" | "or";
  onToggleLogic: () => void;
  onUpdate: (updater: (c: FilterCondition) => FilterCondition) => void;
  onRemove: () => void;
}

export function ConditionRow({
  condition,
  index,
  logic,
  onToggleLogic,
  onUpdate,
  onRemove,
}: ConditionRowProps) {
  const operators = getOperatorsForField(condition.field);
  const isNoValue =
    condition.operator === "is_empty" ||
    condition.operator === "is_not_empty";

  return (
    <div className="flex items-start gap-1.5 px-3 py-1 group/row hover:bg-muted/20 transition-colors">
      <div className="w-[52px] flex-shrink-0 pt-1">
        {index === 0 ? (
          <span className="text-xs text-muted-foreground font-medium pl-1.5">
            Where
          </span>
        ) : (
          <button
            type="button"
            onClick={onToggleLogic}
            className={cn(
              "text-[11px] font-semibold px-2 py-0.5 rounded-md border cursor-pointer transition-colors",
              logic === "and"
                ? "bg-pastel-sage/50 text-[#4A6741] border-pastel-sage hover:bg-pastel-sage/80"
                : "bg-pastel-coral/50 text-[#8B5E3C] border-pastel-coral hover:bg-pastel-coral/80"
            )}
          >
            {logic === "and" ? "And" : "Or"}
          </button>
        )}
      </div>

      <div className="w-[120px] flex-shrink-0">
        <Select
          value={condition.field}
          onValueChange={(val) => {
            const newField = val as FilterField;
            const newOps = getOperatorsForField(newField);
            onUpdate(() => ({
              ...createEmptyCondition(newField),
              id: condition.id,
              operator: newOps[0].value,
            }));
          }}
        >
          <SelectTrigger style={{ height: "28px" }} className="text-[11px] border-border/60 bg-background shadow-none">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {FIELD_OPTIONS.map((field) => (
              <SelectItem key={field} value={field} className="text-xs">
                {FIELD_META[field].label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="w-[112px] flex-shrink-0">
        <Select
          value={condition.operator}
          onValueChange={(val) => {
            const newOp = val as FilterOperator;
            onUpdate((current) => ({
              ...current,
              operator: newOp,
              value:
                newOp === "is_empty" || newOp === "is_not_empty"
                  ? ""
                  : current.value,
            }));
          }}
        >
          <SelectTrigger style={{ height: "28px" }} className="text-[11px] border-border/60 bg-background shadow-none">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {operators.map((op) => (
              <SelectItem key={op.value} value={op.value} className="text-xs">
                {op.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex-1 min-w-0">
        {isNoValue ? (
          <div className="h-7" />
        ) : (
          <ConditionValueInput
            condition={condition}
            onUpdate={onUpdate}
          />
        )}
      </div>

      <button
        type="button"
        aria-label="Remove filter condition"
        onClick={onRemove}
        className="flex-shrink-0 p-1 mt-0.5 rounded-md text-muted-foreground/40 hover:text-destructive hover:bg-destructive/5 opacity-0 group-hover/row:opacity-100 transition-[opacity,color,background-color]"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
