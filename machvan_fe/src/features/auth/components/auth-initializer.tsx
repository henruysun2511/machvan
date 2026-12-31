'use client';

import { useEffect, type ReactNode } from 'react';
import { subscribeAuthEvents } from '../utils/auth-channel';
import { registerRefreshHandler } from '@/lib/api-client';
import {
  initSession,
  endLocalSession,
  syncLoginSession,
  refreshSession,
} from '../utils/refresh-session';
import { useAuthStore } from '../store/use-auth-store';

export function AuthInitializer({ children }: { children: ReactNode }) {
  useEffect(() => {
    const unregisterRefreshHandler = registerRefreshHandler(refreshSession);
    if (useAuthStore.getState().status === 'loading') {
      void initSession();
    }

    const unsubscribe = subscribeAuthEvents((event) => {
      if (event.type === 'LOGOUT') {
        endLocalSession();
      } else if (event.type === 'LOGIN') {
        void syncLoginSession();
      }
    });
    return () => {
      unsubscribe();
      unregisterRefreshHandler();
    };
  }, []);

  return <>{children}</>;
}
