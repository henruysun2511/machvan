import { apiClient } from '@/lib/api-client';
import type { AuthUser } from '@/features/auth/types/auth.types';
import type { ApiSuccessPayload } from '@/types/api.types';

const AUTH_PROFILE_URL = '/auth/me';

export const authorizationProfileService = {
  async me(signal?: AbortSignal): Promise<AuthUser> {
    const { data } = await apiClient.get<ApiSuccessPayload<AuthUser>>(AUTH_PROFILE_URL, { signal });
    return data.data;
  },
};
