'use client';

import { useState, type ReactNode } from 'react';
import { useAuthorizedNavigation } from '@/features/authorization';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { ROUTES } from '@/constants/routes';
import { logoutSession, useAuthStore } from '@/features/auth';

import { AdminHeader } from './admin-header';
import { AdminSidebar } from './admin-sidebar';

export function AppShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const authorizedNavigation = useAuthorizedNavigation();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleLogout = async () => {
    try {
      await logoutSession();
      toast.success('Đã đăng xuất');
    } catch {
      toast.error('Đã thoát trên trình duyệt, chưa xác nhận thu hồi phiên trên máy chủ');
    } finally {
      if (useAuthStore.getState().status !== 'authenticated') router.replace(ROUTES.LOGIN);
    }
  };

  return (
    <div className="mv-admin">
      <div className="mv-shell">
        <AdminHeader
          items={authorizedNavigation}
          email={user?.email}
          roleName={user?.roles?.map((r) => r.name).join(', ')}
          sidebarCollapsed={sidebarCollapsed}
          onToggleSidebar={() => setSidebarCollapsed((prev) => !prev)}
        />
        <div className="mv-shell-body">
          <AdminSidebar
            items={authorizedNavigation}
            collapsed={sidebarCollapsed}
            onLogout={() => void handleLogout()}
          />
          <main className="mv-main">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
