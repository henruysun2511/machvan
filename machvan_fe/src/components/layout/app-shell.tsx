'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { navigation } from '@/config/navigation';
import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui';
import { siteConfig } from '@/config/site';
import { ROUTES } from '@/constants/routes';
import { logoutSession, useAuthStore } from '@/features/auth';

export function AppShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);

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
    <div className="min-h-screen bg-slate-50">
      <nav className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
          <span className="text-base font-bold text-slate-900">{siteConfig.name}</span>
          <div className="flex items-center gap-3">
            {navigation
              .filter((item) => user?.permissions?.includes(item.permission))
              .map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-slate-600 hover:text-slate-900"
                >
                  {item.label}
                </Link>
              ))}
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
