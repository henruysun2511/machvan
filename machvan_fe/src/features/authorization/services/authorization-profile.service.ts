import { apiClient } from '@/lib/api-client';
import type { AuthUser } from '@/features/auth/types/auth.types';
import type { ApiSuccessPayload } from '@/types/api.types';

export const authorizationProfileService = {
  async me(): Promise<AuthUser> {
    const { data } = await apiClient.get<ApiSuccessPayload<AuthUser>>('/auth/me');
    return data.data;
  },
};
