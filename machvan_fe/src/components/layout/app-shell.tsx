'use client';

import type { ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui';
import { siteConfig } from '@/config/site';
import { ROUTES } from '@/constants/routes';
import { authService, broadcastAuthEvent, useAuthStore } from '@/features/auth';

export function AppShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const clearSession = useAuthStore((s) => s.clearSession);

  const handleLogout = async () => {
    try {
      await authService.logout();
    } finally {
      clearSession();
      broadcastAuthEvent({ type: 'LOGOUT' });
      toast.success('Đã đăng xuất');
      router.replace(ROUTES.LOGIN);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
          <span className="text-base font-bold text-slate-900">
            {siteConfig.name}
          </span>
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-500">{user?.email ?? '—'}</span>
            <Button variant="secondary" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4" />
              Đăng xuất
            </Button>
          </div>
        </div>
      </nav>
      <main className="mx-auto max-w-6xl p-6">{children}</main>
    </div>
  );
}
