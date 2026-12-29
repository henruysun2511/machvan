import axios, { type InternalAxiosRequestConfig } from 'axios';
import { siteConfig } from '@/config/site';
import { useAuthStore } from '@/features/auth/store/use-auth-store';

interface AuthRetryConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
  skipAuthRefresh?: boolean;
}

declare module 'axios' {
  export interface AxiosRequestConfig {
    skipAuthRefresh?: boolean;
  }
}

export const apiClient = axios.create({
  baseURL: siteConfig.apiBaseUrl,
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
});

let refreshHandler: (() => Promise<string | null>) | null = null;

export function registerRefreshHandler(handler: () => Promise<string | null>) {
  refreshHandler = handler;
}

apiClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken;
  if (token && !config.headers.Authorization) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error: unknown) => {
    if (!axios.isAxiosError(error) || !error.config) {
      return Promise.reject(error);
    }
    const config = error.config as AuthRetryConfig;
    const isAuthRoute = config.url?.includes('/auth/login') || config.url?.includes('/auth/refresh');
    if (error.response?.status === 401 && !config._retry && !config.skipAuthRefresh && !isAuthRoute && refreshHandler) {
      config._retry = true;
      const nextToken = await refreshHandler();
      if (nextToken) {
        config.headers.Authorization = `Bearer ${nextToken}`;
        return apiClient(config);
      }
    }
    return Promise.reject(error);
  },
);
