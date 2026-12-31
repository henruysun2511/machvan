'use client';

import { navigation } from '@/config/navigation';
import { useAuthStore } from '@/features/auth/store/use-auth-store';

export function useAuthorizedNavigation() {
  const permissions = useAuthStore((state) =>
    state.status === 'authenticated' ? state.user?.permissions : undefined,
  );
  return navigation.filter((item) => permissions?.includes(item.permission) === true);
}
