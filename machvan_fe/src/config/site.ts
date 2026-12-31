import { apiConfig } from './api.config';

export const siteConfig = {
  name: 'Mạch Văn',
  title: 'Mạch Văn — Quản lý sản phẩm',
  description: 'Hệ thống quản trị sản phẩm Mạch Văn',
  apiBaseUrl: apiConfig.baseUrl,
} as const;
