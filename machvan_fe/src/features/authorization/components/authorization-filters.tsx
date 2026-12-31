'use client';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui';
interface AuthorizationFiltersProps {
  searchInput: string;
  onSearchChange: (value: string) => void;
}
export function AuthorizationFilters({ searchInput, onSearchChange }: AuthorizationFiltersProps) {
  return (
    <section className="rounded-xl border border-line bg-white p-4">
      <div className="relative max-w-md">
        <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
        <Input
          aria-label="Tìm kiếm"
          value={searchInput}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Tìm kiếm..."
          className="pl-9"
        />
      </div>
    </section>
  );
}
