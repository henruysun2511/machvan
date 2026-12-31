import type { Role } from '@/constants/roles';

export interface AuthUser {
  id: string;
  email: string;
  role?: Role;
}

export interface AuthResponse {
  access_token: string;
  token_type: 'Bearer';
  expires_in: number;
  session_expires_at: string;
  user: AuthUser;
}

export type AuthStatus = 'loading' | 'authenticated' | 'unauthenticated' | 'error';
