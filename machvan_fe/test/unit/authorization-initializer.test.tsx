import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AuthorizationInitializer } from '@/features/authorization/components/authorization-initializer';
import { AUTHORIZATION_SYNC_INTERVAL_MS } from '@/features/authorization/constants/authorization.constant';
import { registerPermissionDeniedHandler } from '@/lib/api-client';
import { syncAuthorization } from '@/features/authorization/utils/sync-authorization';

vi.mock('@/lib/api-client', () => ({
  registerPermissionDeniedHandler: vi.fn(),
}));
vi.mock('@/features/authorization/utils/sync-authorization', () => ({
  syncAuthorization: vi.fn().mockResolvedValue(undefined),
}));

describe('AuthorizationInitializer', () => {
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.clearAllMocks();
  });

  it('syncs on focus, interval and permission denial and cleans up on unmount', () => {
    vi.useFakeTimers();
    const unregister = vi.fn();
    vi.mocked(registerPermissionDeniedHandler).mockReturnValue(unregister);
    const { unmount } = render(
      <AuthorizationInitializer>
        <p>Child</p>
      </AuthorizationInitializer>,
    );

    expect(screen.getByText('Child')).toBeTruthy();
    expect(syncAuthorization).not.toHaveBeenCalled();
    window.dispatchEvent(new Event('focus'));
    vi.advanceTimersByTime(AUTHORIZATION_SYNC_INTERVAL_MS);
    const handler = vi.mocked(registerPermissionDeniedHandler).mock.calls[0][0];
    handler();
    expect(syncAuthorization).toHaveBeenCalledTimes(3);

    unmount();
    window.dispatchEvent(new Event('focus'));
    vi.advanceTimersByTime(AUTHORIZATION_SYNC_INTERVAL_MS);
    expect(syncAuthorization).toHaveBeenCalledTimes(3);
    expect(unregister).toHaveBeenCalledTimes(1);
  });
});
