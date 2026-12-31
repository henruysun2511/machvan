import { registerRefreshHandler } from '@/lib/api-client';
import { ApiError, toApiError } from '@/lib/api-error';
import { authService } from '../services/auth.service';
import { useAuthStore } from '../store/use-auth-store';
import { broadcastAuthEvent } from './auth-channel';
import type { LoginInput } from '../schemas/auth.schema';

const LOGOUT_MARKER = 'machvan_signed_out';
function setSignedOut(value: boolean) {
  try {
    if (typeof window !== 'undefined') {
      if (value) sessionStorage.setItem(LOGOUT_MARKER, '1');
      else sessionStorage.removeItem(LOGOUT_MARKER);
    }
  } catch {
    /* storage may be unavailable */
  }
}
function isSignedOut() {
  try {
    return typeof window !== 'undefined' && sessionStorage.getItem(LOGOUT_MARKER) === '1';
  } catch {
    return false;
  }
}
let queue: Promise<unknown> = Promise.resolve();
function withAuthLock<T>(run: () => Promise<T>): Promise<T> {
  const next = queue
    .catch(() => undefined)
    .then(async () =>
      typeof navigator !== 'undefined' && navigator.locks
        ? navigator.locks.request('machvan-auth-session', run)
        : run(),
    );
  queue = next;
  return next;
}
export function isAuthFailure(error: unknown): boolean {
  return [401, 403].includes(toApiError(error).status ?? 0);
}
let inflight: { revision: number; promise: Promise<string | null> } | undefined;
export function refreshSession(): Promise<string | null> {
  const revision = useAuthStore.getState().revision;
  if (isSignedOut()) return Promise.resolve(null);
  if (inflight?.revision === revision) return inflight.promise;
  const promise = withAuthLock(async () => {
    if (useAuthStore.getState().revision !== revision || isSignedOut()) return null;
    try {
      const data = await authService.refresh();
      if (useAuthStore.getState().revision !== revision) return null;
      useAuthStore.getState().setSession(data.access_token, data.user);
      return data.access_token;
    } catch (error) {
      if (useAuthStore.getState().revision === revision) {
        if (isAuthFailure(error)) useAuthStore.getState().clearSession();
        else useAuthStore.getState().clearSession('error');
      }
      return null;
    }
  }).finally(() => {
    if (inflight?.promise === promise) inflight = undefined;
  });
  inflight = { revision, promise };
  return promise;
}
export function initSession(): Promise<string | null> {
  if (isSignedOut()) {
    useAuthStore.getState().clearSession();
    return Promise.resolve(null);
  }
  useAuthStore.getState().setStatus('loading');
  return refreshSession();
}
export async function loginSession(values: LoginInput) {
  useAuthStore.getState().clearSession();
  const revision = useAuthStore.getState().revision;
  await withAuthLock(async () => {
    if (useAuthStore.getState().revision !== revision) throw new ApiError('Phiên đã thay đổi', 401);
    try {
      const data = await authService.login(values);
      if (useAuthStore.getState().revision !== revision)
        throw new ApiError('Phiên đã thay đổi', 401);
      setSignedOut(false);
      useAuthStore.getState().setSession(data.access_token, data.user);
      broadcastAuthEvent({ type: 'LOGIN' });
    } catch (error) {
      if (useAuthStore.getState().revision === revision) useAuthStore.getState().clearSession();
      throw error;
    }
  });
}
export async function logoutSession() {
  const accessToken = useAuthStore.getState().accessToken;
  endLocalSession();
  broadcastAuthEvent({ type: 'LOGOUT' });
  await withAuthLock(() => authService.logout(accessToken));
}
export function endLocalSession() {
  setSignedOut(true);
  useAuthStore.getState().clearSession();
}
export function syncLoginSession() {
  setSignedOut(false);
  useAuthStore.getState().clearSession('loading');
  return refreshSession();
}
registerRefreshHandler(refreshSession);
