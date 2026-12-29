import { create } from 'zustand';
import type { AuthStatus, AuthUser } from '../types/auth.types';

interface AuthState {
  status: AuthStatus;
  accessToken: string | null;
  user: AuthUser | null;
  setSession: (accessToken: string, user: AuthUser) => void;
  clearSession: () => void;
  setStatus: (status: AuthStatus) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  status: 'loading',
  accessToken: null,
  user: null,
  setSession: (accessToken, user) =>
    set({ status: 'authenticated', accessToken, user }),
  clearSession: () =>
    set({ status: 'unauthenticated', accessToken: null, user: null }),
  setStatus: (status) => set({ status }),
}));
