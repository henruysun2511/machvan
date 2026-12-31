import { integerEnv, readEnv } from './env';

export function appConfig() {
  const nodeEnv = readEnv('NODE_ENV', 'development');
  return {
    nodeEnv,
    port: integerEnv('PORT', 3000, 1, 65535),
    isProduction: nodeEnv === 'production',
    swaggerEnabled: nodeEnv !== 'production',
    secureCookies: ['production', 'staging'].includes(nodeEnv),
  };
}
