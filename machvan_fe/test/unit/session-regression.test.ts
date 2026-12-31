import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  authService,
  refreshSession,
  logoutSession,
  initSession,
  useAuthStore,
} from '@/features/auth';
import { getQueryClient } from '@/lib/query-client';
import { parseApiUrl } from '@/config/api.config';
import { ApiError } from '@/lib/api-error';
import { apiClient } from '@/lib/api-client';
import { productsKeys } from '@/features/products/queries/use-products-query';
import type { AuthResponse } from '@/features/auth';

const userA = {
  id: 'a',
  email: 'a@example.test',
  role: null,
  roles: [],
  permissions: [],
  authorization_version: 1,
};
const userB = {
  id: 'b',
  email: 'b@example.test',
  role: null,
  roles: [],
  permissions: [],
  authorization_version: 1,
};
const response: AuthResponse = {
  access_token: 'new',
  token_type: 'Bearer',
  expires_in: 900,
  session_expires_at: '2027-01-01T00:00:00Z',
  user: userA,
};
function deferred<T>() {
  let resolve!: (v: T) => void;
  const promise = new Promise<T>((r) => {
    resolve = r;
  });
  return { promise, resolve };
}
describe('session isolation', () => {
  beforeEach(() => {
    sessionStorage.clear();
    useAuthStore.getState().clearSession();
    vi.restoreAllMocks();
  });
  it('clears cache and changes keys across identities', () => {
    const state = useAuthStore.getState();
    state.setSession('A', userA);
    const key = productsKeys.list();
    getQueryClient().setQueryData(key, ['A-only']);
    state.setSession('B', userB);
    expect(getQueryClient().getQueryData(key)).toBeUndefined();
    expect(productsKeys.list()).not.toEqual(key);
  });
  it('discards late refresh when logout starts and prevents bootstrap after failed logout', async () => {
    useAuthStore.getState().setSession('old', userA);
    const result = deferred<AuthResponse>();
    const started = deferred<void>();
    const refresh = vi.spyOn(authService, 'refresh').mockImplementation(() => {
      started.resolve();
      return result.promise;
    });
    vi.spyOn(authService, 'logout').mockRejectedValueOnce(new Error('offline'));
    const pending = refreshSession();
    await started.promise;
    const logout = logoutSession();
    const failed = expect(logout).rejects.toThrow('offline');
    result.resolve(response);
    expect(await pending).toBeNull();
    await failed;
    expect(useAuthStore.getState().user).toBeNull();
    expect(await initSession()).toBeNull();
    expect(refresh).toHaveBeenCalledTimes(1);
  });
  it('ignores an old refresh error after a new identity is set', async () => {
    useAuthStore.getState().setSession('old', userA);
    const result = deferred<AuthResponse>();
    const started = deferred<void>();
    vi.spyOn(authService, 'refresh').mockImplementation(() => {
      started.resolve();
      return result.promise;
    });
    const pending = refreshSession();
    await started.promise;
    useAuthStore.getState().setSession('B', userB);
    result.resolve(response);
    expect(await pending).toBeNull();
    expect(useAuthStore.getState().user).toEqual(userB);
  });
  it('rejects a late API response after identity change', async () => {
    useAuthStore.getState().setSession('A', userA);
    const response = deferred<void>();
    const request = apiClient.get('/products', {
      adapter: async (config) => {
        await response.promise;
        return { data: { private: true }, status: 200, statusText: 'OK', headers: {}, config };
      },
    });
    useAuthStore.getState().setSession('B', userB);
    response.resolve();
    await expect(request).rejects.toMatchObject({ code: 'SESSION_CHANGED' });
  });
  it('does not retry client errors or mutate automatically', () => {
    const options = getQueryClient().getDefaultOptions();
    const retry = options.queries?.retry as (count: number, error: unknown) => boolean;
    expect(retry(0, new ApiError('forbidden', 403))).toBe(false);
    expect(retry(0, new ApiError('server', 503))).toBe(true);
    expect(options.mutations?.retry).toBe(false);
  });
  it('validates and normalizes public URLs', () => {
    expect(parseApiUrl(' https://api.example.test/v1/ ')).toBe('https://api.example.test/v1');
    expect(() => parseApiUrl('ftp://example.test')).toThrow();
  });
});
