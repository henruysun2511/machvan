import { useAuthStore } from '@/features/auth/store/use-auth-store';
import { authorizationProfileService } from '../services/authorization-profile.service';

let inflight: { revision: number; promise: Promise<void> } | undefined;
export function syncAuthorization(): Promise<void> {
  const { revision, status, accessToken } = useAuthStore.getState();
  if (status !== 'authenticated' || !accessToken) return Promise.resolve();
  if (inflight?.revision === revision) return inflight.promise;
  const promise = authorizationProfileService
    .me()
    .then((data) => {
      const current = useAuthStore.getState();
      if (
        current.revision === revision &&
        current.status === 'authenticated' &&
        current.user?.id === data.id &&
        current.accessToken
      )
        current.setSession(current.accessToken, data);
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
