import { integerEnv, readEnv } from './env';

export function appConfig() {
  const nodeEnv = readEnv('NODE_ENV', 'development');
  if (!['development', 'test', 'staging', 'production'].includes(nodeEnv))
    throw new Error('Invalid NODE_ENV');
  return {
    nodeEnv,
    port: integerEnv('PORT', 3001, 1, 65535),
    trustProxy: integerEnv('TRUST_PROXY_HOPS', 0, 0, 10),
    isProduction: nodeEnv === 'production',
    swaggerEnabled: nodeEnv !== 'production',
    secureCookies: ['production', 'staging'].includes(nodeEnv),
  };
}
