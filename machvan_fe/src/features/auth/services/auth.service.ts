import { http } from '@/lib/http';
import type { ApiSuccessPayload } from '@/types/api.types';
import type { LoginInput } from '../schemas/auth.schema';
import type { AuthResponse } from '../types/auth.types';

const AUTH_BASE_URL = '/auth';
export const authService = {
  async login(input: LoginInput): Promise<AuthResponse> {
    const res = await http.post<ApiSuccessPayload<AuthResponse>>(`${AUTH_BASE_URL}/login`, input);
    return res.data.data;
  },
  async refresh(): Promise<AuthResponse> {
    const res = await http.post<ApiSuccessPayload<AuthResponse>>(`${AUTH_BASE_URL}/refresh`);
    return res.data.data;
  },
  async logout(accessToken?: string | null): Promise<void> {
    await http.post(`${AUTH_BASE_URL}/logout`, undefined, {
      headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : {},
    });
  },
};
