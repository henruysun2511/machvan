import type { NextConfig } from 'next';
import { ROUTES } from './src/constants/routes';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  allowedDevOrigins: ['127.0.0.1'],
  async redirects() {
    return [
      { source: '/admin', destination: ROUTES.PRODUCTS, permanent: false },
      { source: '/login', destination: ROUTES.LOGIN, permanent: true },
      { source: '/products', destination: ROUTES.PRODUCTS, permanent: true },
    ];
  },
};

export default nextConfig;
