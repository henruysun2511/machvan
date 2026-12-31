import { apiClient } from '@/lib/api-client';
import type { ApiSuccessPayload } from '@/types/api.types';
import type { LoginInput } from '../schemas/auth.schema';
import type { AuthResponse } from '../types/auth.types';

const AUTH_BASE_URL = '/auth';

export const authService = {
  async login(input: LoginInput): Promise<AuthResponse> {
    const res = await apiClient.post<ApiSuccessPayload<AuthResponse>>(
      `${AUTH_BASE_URL}/login`,
      input,
      { skipAuthRefresh: true },
    );
    return res.data.data;
  },

  async refresh(): Promise<AuthResponse> {
    const res = await apiClient.post<ApiSuccessPayload<AuthResponse>>(
      `${AUTH_BASE_URL}/refresh`,
      undefined,
      { skipAuthRefresh: true },
    );
    return res.data.data;
  },

  async logout(): Promise<void> {
    await apiClient.post(`${AUTH_BASE_URL}/logout`, undefined, {
      skipAuthRefresh: true,
    });
  },
};
