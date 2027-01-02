'use client';
import { PageHeader } from '@/components/common';
import { AdminSubmenu } from '@/components/layout/admin-submenu';
import { ForbiddenView, useAuthorizedNavigation } from '@/features/authorization';

export default function AdminPage() {
  const items = useAuthorizedNavigation();
  if (!items.length) return <ForbiddenView link={false} />;
  return (
    <section className="space-y-6">
      <PageHeader title="Tổng quan" />
      <AdminSubmenu items={items} />
    </section>
  );
}
