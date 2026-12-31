import type { ReactNode } from 'react';
export function Timeline({
  items,
}: {
  items: readonly { id: string; title: string; description?: ReactNode; time?: string }[];
}) {
  return (
    <ol className="ml-2 space-y-4 border-l-2 border-line pl-5">
      {items.map((item) => (
        <li key={item.id} className="relative">
          <span
            className="absolute top-1.5 -left-[27px] size-3 rounded-full border-2 border-white bg-primary"
            aria-hidden="true"
          />
          <p className="font-bold text-ink">{item.title}</p>
          {item.time && <p className="text-xs text-muted">{item.time}</p>}
          {item.description && <div className="mt-1 text-sm text-muted">{item.description}</div>}
        </li>
      ))}
    </ol>
  );
}
