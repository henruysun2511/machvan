'use client';
import Link from 'next/link';
import { LogOut } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/cn';
import { ROUTES } from '@/constants/routes';
import { navigationGroups, type NavigationItem } from '@/config/navigation';
import { NavigationIcon } from './navigation-icon';

const linkClass =
  'flex min-h-12 items-center gap-3 rounded-[14px] px-3 py-2 text-sm font-bold transition-colors hover:bg-primary-dark';

export function AdminSidebar({
  items,
  collapsed = false,
  onLogout,
}: {
  items: readonly NavigationItem[];
  collapsed?: boolean;
  onLogout: () => void;
}) {
  const pathname = usePathname();
  const visibleGroups = navigationGroups.filter((group) =>
    items.some((item) => item.group === group.id),
  );

  return (
    <aside className={cn('mv-sidebar', collapsed && 'mv-sidebar-collapsed')}>
      <nav aria-label="Menu quản trị" className="flex flex-wrap gap-2 md:flex-col">
        <Link
          href={ROUTES.ADMIN}
          title={collapsed ? 'Tổng quan' : undefined}
          aria-current={pathname === ROUTES.ADMIN ? 'page' : undefined}
          className={cn(
            linkClass,
            collapsed && 'md:justify-center md:px-0',
            pathname === ROUTES.ADMIN && 'bg-white text-primary-dark hover:bg-white',
          )}
        >
          <NavigationIcon icon="home" className="size-5 shrink-0" />
          <span className={cn(collapsed && 'md:sr-only')}>Tổng quan</span>
        </Link>

        {visibleGroups.map((group) => {
          const active =
            pathname === group.href ||
            items.some((item) => item.group === group.id && item.href === pathname);
          return (
            <Link
              key={group.id}
              href={group.href}
              title={collapsed ? group.label : undefined}
              aria-current={active ? 'page' : undefined}
              className={cn(
                linkClass,
                collapsed && 'md:justify-center md:px-0',
                active && 'bg-white text-primary-dark hover:bg-white',
              )}
            >
              <NavigationIcon icon={group.icon} className="size-5 shrink-0" />
              <span className={cn(collapsed && 'md:sr-only')}>{group.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="md:mt-auto md:border-t md:border-white/25 md:pt-4">
        <button
          type="button"
          onClick={onLogout}
          title={collapsed ? 'Đăng xuất' : undefined}
          className={cn(linkClass, 'w-full', collapsed && 'md:justify-center md:px-0')}
        >
          <LogOut className="size-5 shrink-0" aria-hidden="true" />
          <span className={cn(collapsed && 'md:sr-only')}>Đăng xuất</span>
        </button>
      </div>
    </aside>
  );
}
