'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { cn } from '@/lib/cn';
import { fieldBase } from './field-styles';

export interface DropdownOption {
  value: string;
  label: string;
}

interface BaseDropdownSelectProps {
  label?: string;
  ariaLabel?: string;
  options: readonly DropdownOption[];
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  searchable?: boolean;
  disabled?: boolean;
  className?: string;
}

type SingleDropdownSelectProps = BaseDropdownSelectProps & {
  multiple?: false;
  value: string;
  onChange: (value: string) => void;
};

type MultiDropdownSelectProps = BaseDropdownSelectProps & {
  multiple: true;
  value: readonly string[];
  onChange: (value: string[]) => void;
};

export type DropdownSelectProps = SingleDropdownSelectProps | MultiDropdownSelectProps;

export function DropdownSelect(props: DropdownSelectProps) {
  const {
    label,
    ariaLabel,
    options,
    placeholder = 'Chọn…',
    searchPlaceholder = 'Tìm trong danh sách…',
    emptyText = 'Không có kết quả',
    searchable = false,
    disabled = false,
    className,
  } = props;

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const labelId = useId();
  const menuId = useId();

  const selectedSet = useMemo(() => {
    if (props.multiple) return new Set(props.value);
    return options.some((opt) => opt.value === props.value)
      ? new Set([props.value])
      : new Set<string>();
  }, [options, props.multiple, props.value]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!searchable || !q) return options;
    return options.filter((opt) => opt.label.toLowerCase().includes(q));
  }, [options, query, searchable]);

  useEffect(() => {
    if (!open) return;
    if (searchable) {
      searchRef.current?.focus();
    } else {
      optionRefs.current[0]?.focus();
    }
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open, searchable]);

  const selectedLabels = useMemo(
    () => options.filter((opt) => selectedSet.has(opt.value)),
    [options, selectedSet],
  );

  const summary = useMemo(() => {
    if (selectedLabels.length === 0) return placeholder;
    if (props.multiple) return `Đã chọn ${selectedLabels.length}`;
    return selectedLabels[0]?.label ?? placeholder;
  }, [placeholder, props.multiple, selectedLabels]);

  const toggleOption = (val: string) => {
    if (props.multiple) {
      const next = selectedSet.has(val)
        ? props.value.filter((item) => item !== val)
        : [...props.value, val];
      props.onChange(next);
      return;
    }
    props.onChange(val);
    setOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <div
      ref={rootRef}
      className={cn('relative grid min-w-0 gap-1.5', className)}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          event.stopPropagation();
          setOpen(false);
          triggerRef.current?.focus();
        }
        if ((event.key === 'ArrowDown' || event.key === 'ArrowUp') && open) {
          event.preventDefault();
          const buttons = optionRefs.current.filter((el): el is HTMLButtonElement => Boolean(el));
          if (!buttons.length) return;
          const idx = buttons.indexOf(document.activeElement as HTMLButtonElement);
          const nextIdx =
            event.key === 'ArrowDown'
              ? (idx + 1) % buttons.length
              : (idx <= 0 ? buttons.length : idx) - 1;
          buttons[nextIdx]?.focus();
        }
      }}
    >
      {label && (
        <span id={labelId} className="text-sm font-semibold text-ink">
          {label}
        </span>
      )}
      <button
        ref={triggerRef}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={menuId}
        aria-labelledby={label ? labelId : undefined}
        aria-label={!label ? (ariaLabel ?? placeholder) : undefined}
        onClick={() => {
          setQuery('');
          setOpen((prev) => !prev);
        }}
        className={cn(
          fieldBase,
          'flex items-center justify-between gap-2 text-left focus:border-line',
        )}
      >
        <span className={cn('truncate', selectedLabels.length === 0 && 'text-muted')}>{summary}</span>
        <span aria-hidden="true" className="shrink-0 text-muted">
          ▾
        </span>
      </button>

      {open && (
        <div
          id={menuId}
          className="absolute top-[calc(100%+6px)] right-0 left-0 z-20 max-h-[260px] overflow-auto rounded-[14px] border border-line bg-white p-1.5 shadow-xl"
        >
          {searchable && (
            <input
              ref={searchRef}
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
              className={cn(fieldBase, 'mb-1.5 min-h-10')}
            />
          )}
          <div
            role="listbox"
            aria-labelledby={label ? labelId : undefined}
            aria-label={!label ? (ariaLabel ?? placeholder) : undefined}
            aria-multiselectable={props.multiple || undefined}
          >
            {filtered.map((opt, index) => {
              const selected = selectedSet.has(opt.value);
              return (
                <button
                  key={opt.value}
                  ref={(el) => {
                    optionRefs.current[index] = el;
                  }}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => toggleOption(opt.value)}
                  className={cn(
                    'flex min-h-[38px] w-full items-center gap-2 rounded-[9px] px-2.5 text-left text-sm transition-colors hover:bg-soft',
                    selected && 'bg-folder-pale font-bold text-primary-dark',
                  )}
                >
                  <span className="min-w-0 flex-1 truncate">{opt.label}</span>
                  {selected && <span aria-hidden="true">✓</span>}
                </button>
              );
            })}
          </div>
          {filtered.length === 0 && (
            <p className="px-2.5 py-2 text-xs text-muted">{emptyText}</p>
          )}
        </div>
      )}

      {props.multiple && selectedLabels.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {selectedLabels.map((opt) => (
            <button
              key={opt.value}
              type="button"
              disabled={disabled}
              aria-label={`Bỏ ${opt.label}`}
              onClick={() => toggleOption(opt.value)}
              className="rounded-full bg-folder-pale px-2.5 py-1 text-xs font-bold text-primary-dark transition-colors hover:bg-soft disabled:opacity-50"
            >
              {opt.label} ×
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
