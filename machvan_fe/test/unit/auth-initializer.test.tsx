import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AuthInitializer } from '@/features/auth/components/auth-initializer';
import { useAuthStore } from '@/features/auth/store/use-auth-store';
import { registerRefreshHandler } from '@/lib/api-client';
import { subscribeAuthEvents } from '@/features/auth/utils/auth-channel';
import {
  initSession,
  refreshSession,
  endLocalSession,
  syncLoginSession,
} from '@/features/auth/utils/refresh-session';

vi.mock('@/lib/api-client', () => ({ registerRefreshHandler: vi.fn() }));
vi.mock('@/features/auth/utils/refresh-session', () => ({
  initSession: vi.fn().mockResolvedValue(null),
  refreshSession: vi.fn().mockResolvedValue(null),
  endLocalSession: vi.fn(),
  syncLoginSession: vi.fn().mockResolvedValue(null),
}));
vi.mock('@/features/auth/utils/auth-channel', () => ({ subscribeAuthEvents: vi.fn() }));

describe('AuthInitializer', () => {
  afterEach(() => {
    cleanup();
    useAuthStore.getState().clearSession();
    vi.clearAllMocks();
  });

  it('registers session renewal and cross-tab events and cleans up on unmount', () => {
    useAuthStore.getState().setStatus('loading');
    const unregister = vi.fn();
    const unsubscribe = vi.fn();
    vi.mocked(registerRefreshHandler).mockReturnValue(unregister);
    vi.mocked(subscribeAuthEvents).mockReturnValue(unsubscribe);
    const { unmount } = render(
      <AuthInitializer>
        <p>Session child</p>
      </AuthInitializer>,
    );

    expect(screen.getByText('Session child')).toBeTruthy();
    expect(registerRefreshHandler).toHaveBeenCalledWith(refreshSession);
    expect(initSession).toHaveBeenCalledTimes(1);

    const callback = vi.mocked(subscribeAuthEvents).mock.calls[0][0];
    callback({ type: 'LOGIN' });
    callback({ type: 'LOGOUT' });
    expect(syncLoginSession).toHaveBeenCalledTimes(1);
    expect(endLocalSession).toHaveBeenCalledTimes(1);

    unmount();
    expect(unregister).toHaveBeenCalledTimes(1);
    expect(unsubscribe).toHaveBeenCalledTimes(1);
  });
});
