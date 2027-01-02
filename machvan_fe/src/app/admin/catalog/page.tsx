'use client';
import { PageHeader } from '@/components/common';
import { AdminSubmenu } from '@/components/layout/admin-submenu';
import { ForbiddenView, useAuthorizedNavigation } from '@/features/authorization';

export default function CatalogPage() {
  const items = useAuthorizedNavigation().filter((item) => item.group === 'products');
  if (!items.length) return <ForbiddenView />;
  return (
    <section className="space-y-6">
      <PageHeader title="Sản phẩm" />
      <AdminSubmenu items={items} />
    </section>
  );
}
