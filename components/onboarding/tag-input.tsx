"use client";

import * as React from "react";
import { Plus, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";

interface TagInputProps {
  values: string[];
  onChange: (next: string[]) => void;
  placeholder?: string;
  suggestions?: string[];
  maxSuggestions?: number;
  maxItems?: number;
  disabled?: boolean;
  className?: string;
}

export function TagInput({
  values,
  onChange,
  placeholder = "Type and press Enter...",
  suggestions = [],
  maxSuggestions = 8,
  maxItems = 30,
  disabled = false,
  className,
}: TagInputProps) {
  const [draft, setDraft] = React.useState("");

  function addItem(raw: string) {
    const cleaned = raw.trim();
    if (!cleaned || values.length >= maxItems) return;
    const exists = values.some(
      (item) => item.toLowerCase() === cleaned.toLowerCase()
    );
    if (exists) {
      setDraft("");
      return;
    }
    onChange([...values, cleaned]);
    setDraft("");
  }

  function removeItem(target: string) {
    onChange(values.filter((item) => item !== target));
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addItem(draft);
    } else if (e.key === "Backspace" && draft.length === 0 && values.length > 0) {
      onChange(values.slice(0, -1));
    }
  }

  const unusedSuggestions = suggestions.filter(
    (sug) => !values.some((v) => v.toLowerCase() === sug.toLowerCase())
  );

  return (
    <div className={cn("space-y-2.5", className)}>
      {values.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {values.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-1.5 rounded-lg border border-black/15 bg-neutral-100 px-2.5 py-1 text-xs font-medium text-black"
            >
              <span>{item}</span>
              <button
                type="button"
                disabled={disabled}
                onClick={() => removeItem(item)}
                aria-label={`Remove ${item}`}
                className="rounded-sm text-neutral-500 transition-colors hover:text-[#C1121F] cursor-pointer"
              >
                <X className="size-3" />
              </button>
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center gap-2">
        <Input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled || values.length >= maxItems}
          className="h-10 rounded-xl bg-neutral-50 border-neutral-200 focus-visible:bg-white focus-visible:border-black focus-visible:ring-black/10"
        />
        <button
          type="button"
          disabled={disabled || !draft.trim() || values.length >= maxItems}
          onClick={() => addItem(draft)}
          className="inline-flex h-10 shrink-0 items-center gap-1 rounded-xl border border-neutral-200 bg-white px-3 text-xs font-semibold text-black transition-colors hover:bg-neutral-100 disabled:opacity-40 cursor-pointer"
        >
          <Plus className="size-3.5" />
          Add
        </button>
      </div>

      {unusedSuggestions.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] text-neutral-500 mr-0.5">Quick add:</span>
          {unusedSuggestions.slice(0, maxSuggestions).map((sug) => (
            <button
              key={sug}
              type="button"
              disabled={disabled || values.length >= maxItems}
              onClick={() => addItem(sug)}
              className="rounded-full border border-dashed border-neutral-300 px-2.5 py-0.5 text-[11px] font-medium text-neutral-700 transition-colors hover:border-[#003049] hover:bg-[#003049]/5 hover:text-[#003049] cursor-pointer"
            >
              + {sug}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
