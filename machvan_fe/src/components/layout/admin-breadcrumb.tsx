'use client';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { navigationGroups, type NavigationItem } from '@/config/navigation';
import { ROUTES } from '@/constants/routes';
import { useAuthorizedNavigation } from '@/features/authorization';

export function AdminBreadcrumb({ items }: { items?: readonly NavigationItem[] }) {
  const path = usePathname();
  const authorizedItems = useAuthorizedNavigation();
  const navItems = items ?? authorizedItems;
  const item = navItems.find((entry) => entry.href === path);
  const group =
    navigationGroups.find((entry) => entry.href === path) ??
    (item ? navigationGroups.find((entry) => entry.id === item.group) : undefined);

  return (
    <nav
      aria-label="Đường dẫn"
      className="mt-2.5 flex flex-wrap items-center gap-2 text-[13px] text-muted"
    >
      {path === ROUTES.ADMIN ? (
        <span aria-current="page">Trang chủ</span>
      ) : (
        <Link href={ROUTES.ADMIN} className="text-primary-dark hover:underline">
          Trang chủ
        </Link>
      )}

      {group && (
        <>
          <span aria-hidden="true">/</span>
          {path === group.href ? (
            <span aria-current="page">{group.label}</span>
          ) : (
            <Link href={group.href} className="text-primary-dark hover:underline">
              {group.label}
            </Link>
          )}
        </>
      )}

      {item && (
        <>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{item.label}</span>
        </>
      )}
    </nav>
  );
}
