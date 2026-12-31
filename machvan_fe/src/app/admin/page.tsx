'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ForbiddenView, useAuthorizedNavigation } from '@/features/authorization';
export default function AdminPage() {
  const router = useRouter();
  const first = useAuthorizedNavigation()[0]?.href;
  useEffect(() => {
    if (first) router.replace(first);
  }, [first, router]);
  return first ? (
    <p className="text-sm text-slate-500">Đang chuyển hướng...</p>
  ) : (
    <ForbiddenView link={false} />
  );
}
