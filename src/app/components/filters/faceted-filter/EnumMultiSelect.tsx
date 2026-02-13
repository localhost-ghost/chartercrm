import { useState } from "react";

import { cn } from "@/lib/utils";

import { Checkbox } from "../../ui/checkbox";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../../ui/popover";
import { ENUM_VALUES, type FilterField } from "../filter-types";

interface EnumMultiSelectProps {
  field: FilterField;
  selected: string[];
  onChange: (val: string[]) => void;
}

export function EnumMultiSelect({
  field,
  selected,
  onChange,
}: EnumMultiSelectProps) {
  const [open, setOpen] = useState(false);
  const options = ENUM_VALUES[field] || [];

  const displayLabel =
    selected.length === 0
      ? "Select…"
      : selected.length <= 2
        ? selected.join(", ")
        : `${selected[0]} +${selected.length - 1}`;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label={`Select ${field} values`}
          className={cn(
            "flex items-center justify-between w-full h-7 px-2 rounded-md border text-[11px] text-left transition-colors",
            "border-border/60 bg-background hover:bg-muted/20",
            selected.length === 0
              ? "text-muted-foreground"
              : "text-foreground"
          )}
        >
          <span className="truncate">{displayLabel}</span>
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-[200px] p-1.5" align="start" sideOffset={4}>
        <div className="space-y-0.5 max-h-[200px] overflow-y-auto">
          {options.map((opt) => (
            <label
              key={opt}
              className={cn(
                "flex items-center gap-2 px-2 py-1.5 text-xs rounded-md cursor-pointer transition-colors",
                selected.includes(opt)
                  ? "bg-primary/5"
                  : "hover:bg-muted/50"
              )}
            >
              <Checkbox
                checked={selected.includes(opt)}
                onCheckedChange={() => {
                  const newVal = selected.includes(opt)
                    ? selected.filter((selectedOpt) => selectedOpt !== opt)
                    : [...selected, opt];
                  onChange(newVal);
                }}
                className="h-3.5 w-3.5"
              />
              <span
                className={
                  selected.includes(opt)
                    ? "text-foreground"
                    : "text-muted-foreground"
                }
              >
                {opt}
              </span>
            </label>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}
