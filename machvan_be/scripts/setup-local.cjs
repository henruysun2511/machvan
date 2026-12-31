const { randomBytes } = require('node:crypto');
const { writeFileSync } = require('node:fs');

const password = randomBytes(24).toString('hex');
const url = `postgresql://machvan:${password}@127.0.0.1:5432/machvan`;
const settings = [
  'PORT=3001',
  'POSTGRES_PORT=5432',
  `POSTGRES_PASSWORD=${password}`,
  `DATABASE_URL=${url}`,
  `TEST_DATABASE_URL=${url}`,
  `JWT_SECRET=${randomBytes(48).toString('hex')}`,
  'JWT_ISSUER=machvan-local',
  'JWT_AUDIENCE=machvan-api',
];
writeFileSync('.env', settings.join('\n') + '\n', { flag: 'wx', mode: 0o600 });
console.log('Đã tạo cấu hình phát triển trong .env');
