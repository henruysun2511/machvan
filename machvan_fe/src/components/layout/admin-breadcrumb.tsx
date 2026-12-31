'use client';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import type { NavigationItem } from '@/config/navigation';
import { ROUTES } from '@/constants/routes';
export function AdminBreadcrumb({ items }: { items: readonly NavigationItem[] }) {
  const path = usePathname();
  const item = items.find((entry) => entry.href === path);
  return (
    <nav
      aria-label="Đường dẫn"
      className="mb-5 flex flex-wrap items-center gap-2 text-xs font-semibold text-muted"
    >
      <Link href={ROUTES.ADMIN} className="hover:text-primary-dark">
        Quản trị
      </Link>
      {(item?.group === 'system' || path === ROUTES.SYSTEM) && (
        <>
          <ChevronRight className="size-3" aria-hidden="true" />
          {path === ROUTES.SYSTEM ? (
            <span aria-current="page">Hệ thống</span>
          ) : (
            <Link href={ROUTES.SYSTEM} className="hover:text-primary-dark">
              Hệ thống
            </Link>
          )}
        </>
      )}
      {item && (
        <>
          <ChevronRight className="size-3" aria-hidden="true" />
          <span aria-current="page">{item.label}</span>
        </>
      )}
    </nav>
  );
}
