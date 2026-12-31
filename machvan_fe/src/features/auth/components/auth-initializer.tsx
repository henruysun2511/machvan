'use client';

import { useEffect, type ReactNode } from 'react';
import { subscribeAuthEvents } from '../utils/auth-channel';
import { initSession, endLocalSession, syncLoginSession } from '../utils/refresh-session';
import { useAuthStore } from '../store/use-auth-store';

export function AuthInitializer({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (useAuthStore.getState().status === 'loading') {
      void initSession();
    }

    return subscribeAuthEvents((event) => {
      if (event.type === 'LOGOUT') {
        endLocalSession();
      } else if (event.type === 'LOGIN') {
        void syncLoginSession();
      }
    });
  }, []);

  return <>{children}</>;
}
