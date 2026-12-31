import { AxiosError, AxiosHeaders } from 'axios';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  authService,
  initSession,
  loginSchema,
  refreshSession,
  useAuthStore,
} from '@/features/auth';

function axiosStatusError(status: number) {
  return new AxiosError('Request failed', 'ERR_BAD_REQUEST', undefined, undefined, {
    status,
    statusText: 'Error',
    headers: {},
    config: { headers: new AxiosHeaders() },
    data: {},
  });
}

describe('auth module', () => {
  beforeEach(() => {
    useAuthStore.setState({
      status: 'loading',
      accessToken: null,
      user: null,
    });
  });

  it('normalizes email to lowercase in loginSchema', () => {
    const parsed = loginSchema.parse({
      email: '  Admin@MachVan.VN ',
      password: 'Secret@123',
    });
    expect(parsed.email).toBe('admin@machvan.vn');
  });

  it('deduplicates concurrent refreshSession calls (single-flight)', async () => {
    const refreshSpy = vi.spyOn(authService, 'refresh').mockResolvedValueOnce({
      access_token: 'token-1',
      token_type: 'Bearer',
      expires_in: 900,
      session_expires_at: '2026-12-30T00:00:00Z',
      user: {
        id: 'u1',
        email: 'admin@machvan.vn',
        role: null,
        roles: [],
        permissions: [],
        authorization_version: 1,
      },
    });

    const [t1, t2] = await Promise.all([refreshSession(), refreshSession()]);

    expect(refreshSpy).toHaveBeenCalledTimes(1);
    expect(t1).toBe('token-1');
    expect(t2).toBe('token-1');
    expect(useAuthStore.getState().status).toBe('authenticated');
  });

  it('sets unauthenticated on 401 and error on 500/network failure', async () => {
    vi.spyOn(authService, 'refresh').mockRejectedValueOnce(axiosStatusError(401));
    await initSession();
    expect(useAuthStore.getState().status).toBe('unauthenticated');

    vi.spyOn(authService, 'refresh').mockRejectedValueOnce(axiosStatusError(500));
    await initSession();
    expect(useAuthStore.getState().status).toBe('error');
  });
});
