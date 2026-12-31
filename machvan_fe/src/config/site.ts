import { apiConfig } from './api.config';

export const siteConfig = {
  name: 'Mạch Văn',
  title: 'Mạch Văn — Quản lý lưu trữ số',
  description: 'Hệ thống quản lý lưu trữ số Mạch Văn',
  apiBaseUrl: apiConfig.baseUrl,
} as const;
