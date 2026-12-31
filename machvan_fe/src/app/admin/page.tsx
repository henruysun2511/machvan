'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { navigation } from '@/config/navigation';
import { useAuthStore } from '@/features/auth/store/use-auth-store';
import { ForbiddenView } from '@/features/authorization/components/forbidden-view';
export default function AdminPage() {
  const router = useRouter();
  const first = useAuthStore(
    (s) => navigation.find((item) => s.user?.permissions?.includes(item.permission))?.href,
  );
  useEffect(() => {
    if (first) router.replace(first);
  }, [first, router]);
  return first ? (
    <p className="text-sm text-slate-500">Đang chuyển hướng...</p>
  ) : (
    <ForbiddenView link={false} />
  );
}
