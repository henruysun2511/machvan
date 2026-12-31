'use client';

import { useEffect, type ReactNode } from 'react';
import { registerPermissionDeniedHandler } from '@/lib/api-client';
import { AUTHORIZATION_SYNC_INTERVAL_MS } from '../constants/authorization.constant';
import { syncAuthorization } from '../utils/sync-authorization';

export function AuthorizationInitializer({ children }: { children: ReactNode }) {
  useEffect(() => {
    const synchronize = () => {
      void syncAuthorization();
    };
    const unregister = registerPermissionDeniedHandler(synchronize);
    const timer = window.setInterval(synchronize, AUTHORIZATION_SYNC_INTERVAL_MS);
    window.addEventListener('focus', synchronize);

    return () => {
      window.clearInterval(timer);
      window.removeEventListener('focus', synchronize);
      unregister();
    };
  }, []);

  return <>{children}</>;
}
