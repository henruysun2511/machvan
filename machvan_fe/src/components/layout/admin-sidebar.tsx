'use client';
import Link from 'next/link';
import { Settings, ChevronRight } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/cn';
import { ROUTES } from '@/constants/routes';
import type { NavigationItem } from '@/config/navigation';
import { NavigationIcon } from './navigation-icon';

const linkClass =
  'flex min-h-12 items-center gap-3 rounded-[14px] px-3 py-2 text-sm font-bold transition-colors hover:bg-primary-dark';
export function AdminSidebar({ items }: { items: readonly NavigationItem[] }) {
  const pathname = usePathname();
  const system = items.filter((item) => item.group === 'system');
  const inSystem = pathname === ROUTES.SYSTEM || system.some((item) => item.href === pathname);
  return (
    <aside className="mv-sidebar">
      <nav aria-label="Menu quản trị" className="flex flex-wrap gap-2 md:flex-col">
        {items
          .filter((item) => item.group === 'products')
          .map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? 'page' : undefined}
              className={cn(
                linkClass,
                pathname === item.href && 'bg-white text-primary-dark hover:bg-white',
              )}
            >
              <NavigationIcon icon={item.icon} className="size-5 shrink-0" />
              {item.label}
            </Link>
          ))}
        {system.length > 0 && (
          <div className="min-w-0 flex-1 md:flex-none">
            <Link
              href={ROUTES.SYSTEM}
              aria-current={pathname === ROUTES.SYSTEM ? 'page' : undefined}
              className={cn(linkClass, inSystem && 'bg-white text-primary-dark hover:bg-white')}
            >
              <Settings className="size-5 shrink-0" aria-hidden="true" />
              <span className="flex-1">Hệ thống</span>
              <ChevronRight className="size-4" aria-hidden="true" />
            </Link>
            {inSystem && pathname !== ROUTES.SYSTEM && (
              <div className="mt-2 flex flex-wrap gap-1 md:flex-col md:pl-3">
                {system.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={pathname === item.href ? 'page' : undefined}
                    className={cn(
                      'flex items-center gap-2 rounded-control px-3 py-2 text-xs font-semibold hover:bg-primary-dark',
                      pathname === item.href && 'bg-primary-dark',
                    )}
                  >
                    <NavigationIcon icon={item.icon} className="size-4 shrink-0" />
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}
      </nav>
    </aside>
  );
}
