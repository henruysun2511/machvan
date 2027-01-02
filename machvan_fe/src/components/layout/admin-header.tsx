import { PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import type { NavigationItem } from '@/config/navigation';
import { Button } from '@/components/ui';
import { Brand } from './brand';
import { AdminSearch } from './admin-search';

export function AdminHeader({
  email,
  roleName,
  items,
  sidebarCollapsed = false,
  onToggleSidebar,
}: {
  email?: string;
  roleName?: string;
  items: readonly NavigationItem[];
  sidebarCollapsed?: boolean;
  onToggleSidebar?: () => void;
}) {
  return (
    <header className="flex flex-wrap items-center gap-3.5 px-4 py-3.5 sm:px-6">
      <div className="sm:w-[206px] sm:shrink-0">
        <Brand />
      </div>
      {onToggleSidebar && (
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleSidebar}
          aria-label={sidebarCollapsed ? 'Mở rộng menu' : 'Thu gọn menu'}
          aria-expanded={!sidebarCollapsed}
          title={sidebarCollapsed ? 'Mở rộng menu' : 'Thu gọn menu'}
        >
          {sidebarCollapsed ? (
            <PanelLeftOpen className="size-5" aria-hidden="true" />
          ) : (
            <PanelLeftClose className="size-5" aria-hidden="true" />
          )}
        </Button>
      )}
      <AdminSearch items={items} />
      <div className="ml-auto flex min-w-0 items-center gap-2.5">
        <div className="hidden min-w-0 max-w-56 text-right sm:block">
          <p className="truncate text-xs font-medium text-muted" title={email}>
            {email ?? '—'}
          </p>
          {roleName && (
            <p className="truncate text-xs font-bold text-primary-dark" title={roleName}>
              {roleName}
            </p>
          )}
        </div>
        <span
          className="grid size-[38px] shrink-0 place-items-center rounded-full bg-primary text-sm font-extrabold text-white"
          aria-hidden="true"
        >
          {email?.[0]?.toUpperCase() ?? '—'}
        </span>
      </div>
    </header>
  );
}
