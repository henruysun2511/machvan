import 'reflect-metadata';
import { Logger } from '@nestjs/common';
import { createApp } from './bootstrap';

async function main() {
  const port = Number(process.env.PORT ?? 3000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Invalid PORT');
  const app = await createApp();
  app.enableShutdownHooks();
  await app.listen(port);
  if (process.env.NODE_ENV !== 'production') {
    Logger.log(`Swagger: http://localhost:${port}/api/docs`, 'Bootstrap');
  }
}

void main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
