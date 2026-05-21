"use client";

import {
  KeyboardEvent,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import type { Option } from "@/lib/options";
import { classNames } from "@/lib/utils";
import { CheckIcon, ChevronDownIcon, CloseIcon, SearchIcon } from "./icons";

interface MultiSelectProps {
  label: string;
  description?: string;
  options: Option[];
  selected: string[];
  max: number;
  onChange: (next: string[]) => void;
  placeholder?: string;
  disabled?: boolean;
  hint?: React.ReactNode;
}

export function MultiSelect({
  label,
  description,
  options,
  selected,
  max,
  onChange,
  placeholder = "Select...",
  disabled = false,
  hint,
}: MultiSelectProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [limitFlash, setLimitFlash] = useState(false);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const popoverRef = useRef<HTMLDivElement | null>(null);
  const listboxId = useId();

  useEffect(() => {
    if (!open) return;
    const handleClick = (event: MouseEvent) => {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(event.target as Node) &&
        !buttonRef.current?.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("mousedown", handleClick);
    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("mousedown", handleClick);
      window.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return options;
    return options.filter(
      (opt) =>
        opt.label.toLowerCase().includes(term) ||
        opt.value.toLowerCase().includes(term)
    );
  }, [options, search]);

  const selectedSet = useMemo(() => new Set(selected), [selected]);
  const atLimit = selected.length >= max;

  const toggle = (value: string) => {
    if (selectedSet.has(value)) {
      onChange(selected.filter((v) => v !== value));
      return;
    }
    if (atLimit) {
      setLimitFlash(true);
      window.setTimeout(() => setLimitFlash(false), 1500);
      return;
    }
    onChange([...selected, value]);
  };

  const remove = (value: string) => {
    onChange(selected.filter((v) => v !== value));
  };

  const selectedOptions = selected
    .map((value) => options.find((opt) => opt.value === value))
    .filter((opt): opt is Option => Boolean(opt));

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "Enter" || event.key === " " || event.key === "ArrowDown") {
      event.preventDefault();
      setOpen(true);
    }
  };

  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <label className="text-xs font-medium uppercase tracking-wider text-ink-500">
          {label}
        </label>
        <span
          className={classNames(
            "text-[11px] tabular-nums transition-colors",
            atLimit ? "text-brand-700 font-medium" : "text-ink-400"
          )}
        >
          {selected.length}/{max}
        </span>
      </div>

      <div className="relative">
        <button
          ref={buttonRef}
          type="button"
          disabled={disabled}
          onClick={() => setOpen((value) => !value)}
          onKeyDown={handleKeyDown}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listboxId}
          className={classNames(
            "group flex w-full items-center justify-between gap-2 rounded-xl border bg-white px-3 py-2.5 text-left text-sm shadow-sm transition",
            "hover:border-ink-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-1",
            open ? "border-brand-500 ring-2 ring-brand-200" : "border-ink-200",
            disabled && "cursor-not-allowed opacity-60"
          )}
        >
          <span
            className={classNames(
              "truncate",
              selected.length === 0 ? "text-ink-400" : "text-ink-900"
            )}
          >
            {selected.length === 0
              ? placeholder
              : selectedOptions.length === 1
              ? selectedOptions[0].label
              : `${selectedOptions.length} selected`}
          </span>
          <ChevronDownIcon
            className={classNames(
              "h-4 w-4 shrink-0 text-ink-400 transition-transform",
              open && "rotate-180 text-ink-600"
            )}
          />
        </button>

        {open && (
          <div
            ref={popoverRef}
            className="absolute left-0 right-0 z-30 mt-2 origin-top overflow-hidden rounded-xl border border-ink-200 bg-white shadow-card-hover animate-fade-in"
          >
            <div className="border-b border-ink-100 p-2">
              <div className="flex items-center gap-2 rounded-lg bg-ink-50 px-2.5 py-1.5">
                <SearchIcon className="h-3.5 w-3.5 text-ink-400" />
                <input
                  autoFocus
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder={`Search ${label.toLowerCase()}...`}
                  className="w-full bg-transparent text-sm outline-none placeholder:text-ink-400"
                />
              </div>
            </div>

            <div
              id={listboxId}
              role="listbox"
              aria-multiselectable
              className="scrollbar-thin max-h-64 overflow-y-auto py-1"
            >
              {filtered.length === 0 && (
                <p className="px-3 py-6 text-center text-sm text-ink-400">
                  No matches.
                </p>
              )}
              {filtered.map((option) => {
                const isSelected = selectedSet.has(option.value);
                const isDisabled = !isSelected && atLimit;
                return (
                  <button
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    key={option.value}
                    onClick={() => toggle(option.value)}
                    disabled={isDisabled}
                    className={classNames(
                      "flex w-full items-center gap-2 px-3 py-2 text-left text-sm transition",
                      isSelected
                        ? "bg-brand-50 text-brand-900"
                        : "hover:bg-ink-50",
                      isDisabled && "cursor-not-allowed opacity-40 hover:bg-transparent"
                    )}
                  >
                    <span
                      className={classNames(
                        "flex h-4 w-4 items-center justify-center rounded border transition",
                        isSelected
                          ? "border-brand-600 bg-brand-600 text-white"
                          : "border-ink-300 bg-white"
                      )}
                    >
                      {isSelected && <CheckIcon className="h-3 w-3" />}
                    </span>
                    {option.flag && (
                      <span className="text-base leading-none">{option.flag}</span>
                    )}
                    <span className="flex-1 truncate">{option.label}</span>
                  </button>
                );
              })}
            </div>

            <div
              className={classNames(
                "border-t border-ink-100 px-3 py-2 text-[11px] transition-colors",
                limitFlash ? "bg-brand-50 text-brand-700" : "text-ink-400"
              )}
            >
              {atLimit
                ? `You've hit the ${max}-item limit. Remove one to add another.`
                : `Choose up to ${max} ${label.toLowerCase()}.`}
            </div>
          </div>
        )}
      </div>

      {selectedOptions.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-1">
          {selectedOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => remove(option.value)}
              className="group inline-flex items-center gap-1 rounded-full border border-brand-100 bg-brand-50 px-2 py-0.5 text-xs text-brand-800 transition hover:border-brand-200 hover:bg-brand-100"
            >
              {option.flag && <span className="leading-none">{option.flag}</span>}
              <span className="truncate max-w-[140px]">{option.label}</span>
              <CloseIcon className="h-3 w-3 text-brand-500 transition group-hover:text-brand-700" />
            </button>
          ))}
        </div>
      )}

      {hint && (
        <p className="pt-1 text-[11px] leading-relaxed text-ink-400">{hint}</p>
      )}
      {description && (
        <p className="text-[11px] leading-relaxed text-ink-400">{description}</p>
      )}
    </div>
  );
}
