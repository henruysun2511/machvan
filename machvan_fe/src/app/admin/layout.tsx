import type { ReactNode } from 'react';
import { AppShell } from '@/components/layout';
import { AuthGuard } from '@/features/auth';

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <AuthGuard>
      <AppShell>{children}</AppShell>
    </AuthGuard>
  );
}
