import axios, { type InternalAxiosRequestConfig } from 'axios';
import { apiConfig } from '@/config/api.config';
import { useAuthStore } from '@/features/auth/store/use-auth-store';
import { ApiError, toApiError } from './api-error';

interface AuthRetryConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
  _revision?: number;
  skipAuthRefresh?: boolean;
}
declare module 'axios' {
  export interface AxiosRequestConfig {
    skipAuthRefresh?: boolean;
  }
}
export const apiClient = axios.create({
  baseURL: apiConfig.baseUrl,
  timeout: apiConfig.timeoutMs,
  withCredentials: true,
});
let refreshHandler: (() => Promise<string | null>) | null = null;
export function registerRefreshHandler(handler: () => Promise<string | null>) {
  refreshHandler = handler;
  return () => {
    if (refreshHandler === handler) refreshHandler = null;
  };
}

let permissionDeniedHandler: (() => void) | undefined;
export function registerPermissionDeniedHandler(handler: () => void) {
  permissionDeniedHandler = handler;
  return () => {
    if (permissionDeniedHandler === handler) permissionDeniedHandler = undefined;
  };
}

function stale() {
  return new ApiError('Phiên đăng nhập đã thay đổi', 401, 'SESSION_CHANGED');
}
apiClient.interceptors.request.use(
  (raw) => {
    const config = raw as AuthRetryConfig;
    const { accessToken, revision } = useAuthStore.getState();
    if (config._revision !== undefined && config._revision !== revision) throw stale();
    config._revision = revision;
    if (accessToken && !config.headers.Authorization)
      config.headers.Authorization = `Bearer ${accessToken}`;
    return config;
  },
  (error) => {
    throw error;
  },
  { synchronous: true },
);
apiClient.interceptors.response.use(
  (response) => {
    if ((response.config as AuthRetryConfig)._revision !== useAuthStore.getState().revision)
      throw stale();
    return response;
  },
  async (error: unknown) => {
    if (!axios.isAxiosError(error) || !error.config) throw toApiError(error);
    const config = error.config as AuthRetryConfig;
    if (config._revision !== useAuthStore.getState().revision) throw stale();
    if (
      error.response?.status === 401 &&
      !config._retry &&
      !config.skipAuthRefresh &&
      refreshHandler &&
      useAuthStore.getState().status === 'authenticated'
    ) {
      config._retry = true;
      const nextToken = await refreshHandler();
      if (config._revision !== useAuthStore.getState().revision) throw stale();
      if (nextToken) {
        config.headers.Authorization = `Bearer ${nextToken}`;
        return apiClient(config);
      }
    }
    const normalized = toApiError(error);
    if (normalized.code === 'FORBIDDEN_PERMISSION' && config.url !== '/auth/me')
      permissionDeniedHandler?.();
    throw normalized;
  },
);
