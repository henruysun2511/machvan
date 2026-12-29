export const siteConfig = {
  name: 'Mạch Văn',
  title: 'Mạch Văn — Quản lý sản phẩm',
  description: 'Hệ thống quản trị sản phẩm Mạch Văn',
  apiBaseUrl: process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3000/api/v1',
} as const;
