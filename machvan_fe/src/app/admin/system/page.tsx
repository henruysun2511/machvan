'use client';
import { PageHeader } from '@/components/common';
import { AdminSubmenu } from '@/components/layout/admin-submenu';
import { ForbiddenView, useAuthorizedNavigation } from '@/features/authorization';
export default function SystemPage() {
  const items = useAuthorizedNavigation().filter((item) => item.group === 'system');
  if (!items.length) return <ForbiddenView />;
  return (
    <section className="space-y-6">
      <PageHeader title="Hệ thống" description="Người dùng, vai trò và phân quyền" />
      <AdminSubmenu items={items} />
    </section>
  );
}
