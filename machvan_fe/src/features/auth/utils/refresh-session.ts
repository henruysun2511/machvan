import axios from 'axios';
import { registerRefreshHandler } from '@/lib/api-client';
import { authService } from '../services/auth.service';
import { useAuthStore } from '../store/use-auth-store';

export function isAuthFailure(error: unknown): boolean {
  return (
    axios.isAxiosError(error) &&
    (error.response?.status === 401 || error.response?.status === 403)
  );
}

let inflightRefresh: Promise<string | null> | null = null;

export function refreshSession(): Promise<string | null> {
  if (!inflightRefresh) {
    const run = () => authService.refresh();
    const request =
      typeof navigator !== 'undefined' && navigator.locks
        ? navigator.locks.request('machvan-auth-refresh', run)
        : run();

    inflightRefresh = Promise.resolve(request)
      .then((data) => {
        useAuthStore.getState().setSession(data.access_token, data.user);
        return data.access_token;
      })
      .catch((error) => {
        if (isAuthFailure(error)) {
          useAuthStore.getState().clearSession();
        } else {
          useAuthStore.getState().setStatus('error');
        }
        return null;
      })
      .finally(() => {
        inflightRefresh = null;
      });
  }
  return inflightRefresh;
}

export function initSession(): Promise<string | null> {
  useAuthStore.getState().setStatus('loading');
  return refreshSession();
}

registerRefreshHandler(refreshSession);
