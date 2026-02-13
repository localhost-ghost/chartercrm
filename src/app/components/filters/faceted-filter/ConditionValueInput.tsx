import { Input } from "../../ui/input";
import {
  ENUM_VALUES,
  FIELD_META,
  type FilterCondition,
} from "../filter-types";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../ui/select";
import { EnumMultiSelect } from "./EnumMultiSelect";

interface ConditionValueInputProps {
  condition: FilterCondition;
  onUpdate: (updater: (c: FilterCondition) => FilterCondition) => void;
}

export function ConditionValueInput({
  condition,
  onUpdate,
}: ConditionValueInputProps) {
  const meta = FIELD_META[condition.field];
  const isMulti =
    condition.operator === "is_any_of" ||
    condition.operator === "is_none_of";

  if (meta.type === "enum" && isMulti) {
    return (
      <EnumMultiSelect
        field={condition.field}
        selected={
          Array.isArray(condition.value) ? condition.value : []
        }
        onChange={(val) => onUpdate((current) => ({ ...current, value: val }))}
      />
    );
  }

  if (meta.type === "enum") {
    const options = ENUM_VALUES[condition.field] || [];
    return (
      <Select
        value={String(condition.value)}
        onValueChange={(val) =>
          onUpdate((current) => ({ ...current, value: val }))
        }
      >
        <SelectTrigger style={{ height: "28px" }} className="text-[11px] border-border/60 bg-background shadow-none">
          <SelectValue placeholder="Select option…" />
        </SelectTrigger>
        <SelectContent>
          {options.map((opt) => (
            <SelectItem key={opt} value={opt} className="text-xs">
              {opt}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    );
  }

  if (meta.type === "number") {
    return (
      <Input
        name="filter-number-value"
        autoComplete="off"
        type="number"
        value={condition.value === "" ? "" : String(condition.value)}
        onChange={(event) =>
          onUpdate((current) => ({
            ...current,
            value:
              event.target.value === "" ? "" : Number(event.target.value),
          }))
        }
        placeholder="e.g. 120…"
        style={{ height: "28px" }}
        className="text-[11px] border-border/60 bg-background shadow-none"
      />
    );
  }

  return (
    <Input
      name="filter-text-value"
      autoComplete="off"
      type="text"
      value={String(condition.value)}
      onChange={(event) =>
        onUpdate((current) => ({ ...current, value: event.target.value }))
      }
      placeholder={
        meta.type === "date" ? "e.g. Nov 05…" : "Value…"
      }
      style={{ height: "28px" }}
      className="text-[11px] border-border/60 bg-background shadow-none"
    />
  );
}
