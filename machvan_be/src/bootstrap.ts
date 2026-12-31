import { NestFactory, Reflector } from '@nestjs/core';
import { VersioningType } from '@nestjs/common';
import { ResponseInterceptor } from './common/interceptors/response.interceptor';
import { requestIdMiddleware } from './common/middleware/request-id.middleware';
import { validateEnv } from './config/validation.schema';
import { appConfig } from './config/app.config';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import cookieParser from 'cookie-parser';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { TypeOrmExceptionFilter } from './common/filters/typeorm-exception.filter';
import { authConfig } from './config/auth.config';
import { REFRESH_COOKIE } from './modules/auth/constants/auth.constant';
import { AppModule } from './app.module';
import { createValidationPipe } from './common/pipes/validation.pipe';

export async function createApp() {
  validateEnv();
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.set('trust proxy', appConfig().trustProxy);
  app.use(requestIdMiddleware);
  app.use(cookieParser());
  app.enableCors({
    origin: authConfig().origins,
    credentials: true,
    exposedHeaders: ['X-Request-ID'],
  });
  app.setGlobalPrefix('api');
  app.enableVersioning({ type: VersioningType.URI, defaultVersion: '1' });
  app.useGlobalPipes(createValidationPipe());
  app.useGlobalFilters(new HttpExceptionFilter(), new TypeOrmExceptionFilter());
  app.useGlobalInterceptors(new ResponseInterceptor(app.get(Reflector)));
  if (appConfig().swaggerEnabled) {
    const config = new DocumentBuilder()
      .setTitle('Mạch Văn API')
      .setVersion('1')
      .addBearerAuth({ type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }, 'access-token')
      .addCookieAuth(REFRESH_COOKIE, { type: 'apiKey', in: 'cookie' }, REFRESH_COOKIE)
      .build();
    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api/docs', app, document);
    SwaggerModule.setup('docs', app, document); // legacy URL
  }
  return app;
}
