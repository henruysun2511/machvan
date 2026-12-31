import type { ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
export function Accordion({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="group rounded-control border border-line bg-white">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-4 py-3 font-bold text-primary-dark">
        {title}
        <ChevronDown
          aria-hidden="true"
          className="size-4 transition-transform group-open:rotate-180"
        />
      </summary>
      <div className="border-t border-line px-4 py-3 text-sm">{children}</div>
    </details>
  );
}
