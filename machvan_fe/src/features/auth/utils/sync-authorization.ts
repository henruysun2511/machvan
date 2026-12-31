import { apiClient, registerPermissionDeniedHandler } from '@/lib/api-client';
import type { ApiSuccessPayload } from '@/types/api.types';
import { useAuthStore } from '../store/use-auth-store';
import type { AuthUser } from '../types/auth.types';

let inflight: { revision: number; promise: Promise<void> } | undefined;
export function syncAuthorization(): Promise<void> {
  const { revision, status, accessToken } = useAuthStore.getState();
  if (status !== 'authenticated' || !accessToken) return Promise.resolve();
  if (inflight?.revision === revision) return inflight.promise;
  const promise = apiClient
    .get<ApiSuccessPayload<AuthUser>>('/auth/me')
    .then(({ data }) => {
      const current = useAuthStore.getState();
      if (
        current.revision === revision &&
        current.status === 'authenticated' &&
        current.user?.id === data.data.id &&
        current.accessToken
      )
        current.setSession(current.accessToken, data.data);
    })
    .catch(() => {
      /* A failed sync never grants access; backend still enforces current grants. */
    })
    .finally(() => {
      if (inflight?.promise === promise) inflight = undefined;
    });
  inflight = { revision, promise };
  return promise;
}
registerPermissionDeniedHandler(() => {
  void syncAuthorization();
});
