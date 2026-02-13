import React, { useRef, useState } from "react";
import { AlertCircle, X } from "lucide-react";

export function FieldErrorMsg({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="flex items-center gap-1 text-[11px] text-destructive mt-1">
      <AlertCircle className="h-3 w-3 flex-shrink-0" />
      {message}
    </p>
  );
}

export function SectionLabel({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-2 text-[11px] text-muted-foreground uppercase tracking-wider font-medium pb-2 border-b border-border/50 mb-3">
      {icon}
      {children}
    </div>
  );
}

export function TagInput({
  tags,
  onAdd,
  onRemove,
}: {
  tags: string[];
  onAdd: (tag: string) => void;
  onRemove: (index: number) => void;
}) {
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const addTag = () => {
    const nextTag = input.trim();
    if (nextTag && !tags.includes(nextTag)) {
      onAdd(nextTag);
      setInput("");
    }
  };

  return (
    <label
      htmlFor="lead-tag-input"
      className="flex flex-wrap items-center gap-1.5 min-h-[36px] px-2.5 py-1.5 rounded-md border border-border bg-muted/20 focus-within:bg-background focus-within:ring-1 focus-within:ring-ring transition-colors cursor-text"
    >
      {tags.map((tag, i) => (
        <span
          key={tag}
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-primary/10 text-primary text-[11px]"
        >
          {tag}
          <button
            type="button"
            aria-label={`Remove tag ${tag}`}
            onClick={(e) => {
              e.stopPropagation();
              onRemove(i);
            }}
            className="hover:text-destructive transition-colors"
          >
            <X className="h-2.5 w-2.5" />
          </button>
        </span>
      ))}
      <input
        id="lead-tag-input"
        ref={inputRef}
        name="lead-tag-input"
        autoComplete="off"
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            addTag();
          }
          if (e.key === "Backspace" && !input && tags.length > 0) {
            onRemove(tags.length - 1);
          }
        }}
        placeholder={tags.length === 0 ? "Type and press Enter…" : ""}
        className="flex-1 min-w-[80px] bg-transparent text-xs outline-none placeholder:text-muted-foreground/50"
      />
    </label>
  );
}
