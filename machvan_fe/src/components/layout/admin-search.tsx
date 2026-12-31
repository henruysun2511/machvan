'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Search } from 'lucide-react';
import type { NavigationItem } from '@/config/navigation';
import { Input } from '@/components/ui';
export function AdminSearch({ items }: { items: readonly NavigationItem[] }) {
  const [value, setValue] = useState('');
  const query = value.trim().toLocaleLowerCase('vi');
  const matches = query
    ? items.filter((item) =>
        (item.label + ' ' + item.description).toLocaleLowerCase('vi').includes(query),
      )
    : [];
  return (
    <div
      className="relative order-last w-full sm:order-none sm:max-w-[440px] sm:flex-1"
      onKeyDown={(event) => {
        if (event.key === 'Escape') setValue('');
      }}
    >
      <Search
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted"
        aria-hidden="true"
      />
      <Input
        type="search"
        aria-label="Tìm chức năng"
        placeholder="Tìm chức năng..."
        value={value}
        onChange={(event) => setValue(event.target.value)}
        className="rounded-full border-transparent bg-soft pl-9"
      />
      {query && (
        <div className="absolute top-full z-20 mt-2 w-full rounded-control border border-line bg-white p-2 shadow-lg">
          {matches.length ? (
            matches.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setValue('')}
                className="block rounded-lg px-3 py-2 text-sm font-semibold text-primary-dark hover:bg-soft"
              >
                {item.label}
              </Link>
            ))
          ) : (
            <p role="status" className="p-2 text-sm text-muted">
              Không tìm thấy chức năng phù hợp.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
