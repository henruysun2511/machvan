'use client';
import { useId, useRef, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
interface TabsProps {
  label: string;
  tabs: readonly { id: string; label: string; content: ReactNode }[];
  value: string;
  onChange: (value: string) => void;
}
export function Tabs({ label, tabs, value, onChange }: TabsProps) {
  const id = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  return (
    <div>
      <div role="tablist" aria-label={label} className="flex flex-wrap gap-2 border-b border-line">
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            ref={(element) => {
              refs.current[index] = element;
            }}
            type="button"
            role="tab"
            id={id + '-tab-' + index}
            aria-selected={tab.id === value}
            aria-controls={id + '-panel-' + index}
            tabIndex={tab.id === value ? 0 : -1}
            className={cn(
              'border-b-2 border-transparent px-3 py-3 text-sm font-bold text-muted',
              tab.id === value && 'border-primary text-primary-dark',
            )}
            onClick={() => onChange(tab.id)}
            onKeyDown={(event) => {
              let next = index;
              if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
              else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
              else if (event.key === 'Home') next = 0;
              else if (event.key === 'End') next = tabs.length - 1;
              else return;
              event.preventDefault();
              onChange(tabs[next].id);
              refs.current[next]?.focus();
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab, index) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={id + '-panel-' + index}
          aria-labelledby={id + '-tab-' + index}
          hidden={tab.id !== value}
          className="py-4"
        >
          {tab.id === value ? tab.content : null}
        </div>
      ))}
    </div>
  );
}
