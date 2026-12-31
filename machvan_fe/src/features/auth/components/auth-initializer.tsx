'use client';

import { useEffect, type ReactNode } from 'react';
import { subscribeAuthEvents } from '../utils/auth-channel';
import { initSession, endLocalSession, syncLoginSession } from '../utils/refresh-session';
import { syncAuthorization } from '../utils/sync-authorization';
import { useAuthStore } from '../store/use-auth-store';

export function AuthInitializer({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (useAuthStore.getState().status === 'loading') {
      void initSession();
    }

    const timer = window.setInterval(() => {
      void syncAuthorization();
    }, 30000);
    const focus = () => {
      void syncAuthorization();
    };
    window.addEventListener('focus', focus);
    const unsubscribe = subscribeAuthEvents((event) => {
      if (event.type === 'LOGOUT') {
        endLocalSession();
      } else if (event.type === 'LOGIN') {
        void syncLoginSession();
      }
    });
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('focus', focus);
      unsubscribe();
    };
  }, []);

  return <>{children}</>;
}
