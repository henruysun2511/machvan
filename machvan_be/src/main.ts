import 'reflect-metadata';
import { Logger } from '@nestjs/common';
import { createApp } from './bootstrap';
import { appConfig } from './config/app.config';

async function main() {
  const { port, swaggerEnabled } = appConfig();
  const app = await createApp();
  app.enableShutdownHooks();
  await app.listen(port);
  Logger.log(`Backend đã khởi động thành công tại cổng ${port}`, 'Bootstrap');
  if (swaggerEnabled) {
    Logger.log(`Swagger: http://localhost:${port}/api/docs`, 'Bootstrap');
  }
}

void main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
