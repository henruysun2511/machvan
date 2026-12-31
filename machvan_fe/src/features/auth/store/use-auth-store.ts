import { create } from 'zustand';
import { clearQuerySession } from '@/lib/query-client';
import type { AuthStatus, AuthUser } from '../types/auth.types';

interface AuthState {
  status: AuthStatus;
  accessToken: string | null;
  user: AuthUser | null;
  revision: number;
  setSession: (accessToken: string, user: AuthUser) => void;
  clearSession: (status?: AuthStatus) => void;
  setStatus: (status: AuthStatus) => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  status: 'loading',
  accessToken: null,
  user: null,
  revision: 0,
  setSession: (accessToken, user) => {
    const changed = get().user?.id !== user.id;
    if (changed) clearQuerySession();
    set((s) => ({
      status: 'authenticated',
      accessToken,
      user,
      revision: s.revision + Number(changed),
    }));
  },
  clearSession: (status = 'unauthenticated') => {
    clearQuerySession();
    set((s) => ({ status, accessToken: null, user: null, revision: s.revision + 1 }));
  },
  setStatus: (status) => set({ status }),
}));
