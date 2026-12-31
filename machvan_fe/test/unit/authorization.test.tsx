import { act, cleanup, render, renderHook, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { Permission } from '@/constants/permissions';
import { PermissionGuard } from '@/features/authorization/components/permission-guard';
import { Can } from '@/features/authorization/components/can';
import { useAuthorizedNavigation } from '@/features/authorization/hooks/use-authorized-navigation';
import { ROUTES } from '@/constants/routes';
import { useAuthStore } from '@/features/auth/store/use-auth-store';
import type { AuthUser } from '@/features/auth/types/auth.types';

const user: AuthUser = {
  id: 'test',
  email: 'test@example.com',
  role: 'admin',
  roles: [],
  permissions: [],
  authorization_version: 1,
};
describe('Dynamic authorization UI', () => {
  beforeEach(() => useAuthStore.getState().clearSession());
  afterEach(cleanup);
  it('denies by capability even if a user has the admin role name', () => {
    useAuthStore.getState().setSession('token', user);
    render(
      <PermissionGuard permission={Permission.PRODUCT_READ}>
        <p>Protected content</p>
      </PermissionGuard>,
    );
    expect(screen.queryByText('Protected content')).toBeNull();
    expect(screen.getByText('Không có quyền truy cập (403)')).toBeTruthy();
  });
  it('allows custom role grants and hides ungranted actions', () => {
    useAuthStore
      .getState()
      .setSession('token', { ...user, role: 'custom', permissions: [Permission.PRODUCT_READ] });
    render(
      <PermissionGuard permission={Permission.PRODUCT_READ}>
        <p>Protected content</p>
        <Can permission={Permission.PRODUCT_WRITE}>
          <button>Write</button>
        </Can>
      </PermissionGuard>,
    );
    expect(screen.getByText('Protected content')).toBeTruthy();
    expect(screen.queryByText('Write')).toBeNull();
  });
  it('filters navigation from current grants and reacts to revocation', () => {
    const { result } = renderHook(useAuthorizedNavigation);
    expect(result.current).toEqual([]);
    act(() =>
      useAuthStore.getState().setSession('token', {
        ...user,
        permissions: [Permission.PRODUCT_READ, Permission.ROLE_READ],
      }),
    );
    expect(result.current.map(({ href }) => href)).toEqual([ROUTES.PRODUCTS, ROUTES.ROLES]);
    act(() =>
      useAuthStore.getState().setSession('token', {
        ...user,
        authorization_version: 2,
        permissions: [Permission.ROLE_READ],
      }),
    );
    expect(result.current.map(({ href }) => href)).toEqual([ROUTES.ROLES]);
  });

  it('invalidates revision on grant changes and rejects an older profile', () => {
    const store = useAuthStore.getState();
    store.setSession('token', { ...user, permissions: [Permission.PRODUCT_READ] });
    const old = useAuthStore.getState().revision;
    store.setSession('token', { ...user, authorization_version: 2 });
    expect(useAuthStore.getState().revision).toBe(old + 1);
    store.setSession('new-token', { ...user, permissions: [Permission.PRODUCT_READ] });
    expect(useAuthStore.getState().user?.permissions).toEqual([]);
    expect(useAuthStore.getState().user?.authorization_version).toBe(2);
  });
});
