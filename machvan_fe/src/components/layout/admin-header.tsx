import { LogOut } from 'lucide-react';
import { Button } from '@/components/ui';
import type { NavigationItem } from '@/config/navigation';
import { Brand } from './brand';
import { AdminSearch } from './admin-search';
export function AdminHeader({
  email,
  items,
  onLogout,
}: {
  email?: string;
  items: readonly NavigationItem[];
  onLogout: () => void;
}) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
      <Brand />
      <AdminSearch items={items} />
      <div className="flex min-w-0 flex-wrap items-center gap-3">
        <span
          className="grid size-9 shrink-0 place-items-center rounded-full bg-primary font-bold text-white"
          aria-hidden="true"
        >
          {email?.[0]?.toUpperCase() ?? '—'}
        </span>
        <span className="min-w-0 max-w-52 truncate text-sm font-semibold text-ink" title={email}>
          {email ?? '—'}
        </span>
        <Button variant="secondary" size="sm" onClick={onLogout}>
          <LogOut className="size-4" aria-hidden="true" />
          Đăng xuất
        </Button>
      </div>
    </header>
  );
}
