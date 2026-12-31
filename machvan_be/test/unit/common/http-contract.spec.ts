import 'reflect-metadata';
import {
  BadRequestException,
  Controller,
  Get,
  HttpCode,
  INestApplication,
  Module,
  Post,
  StreamableFile,
  VersioningType,
} from '@nestjs/common';
import { ApiProperty, SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { SwaggerDoc } from '../../../src/common/swagger/swagger-doc';
import { NestFactory, Reflector } from '@nestjs/core';
import request from 'supertest';
import { ResponseMessage } from '../../../src/common/decorators/response-message.decorator';
import { SkipResponse } from '../../../src/common/decorators/skip-response.decorator';
import { HttpExceptionFilter } from '../../../src/common/filters/http-exception.filter';
import { ResponseInterceptor } from '../../../src/common/interceptors/response.interceptor';
import { requestIdMiddleware } from '../../../src/common/middleware/request-id.middleware';
import { ApiResponse } from '../../../src/common/response/api-response';
import { PaginatedResponse } from '../../../src/common/response/paginated-response';

class ItemDto {
  @ApiProperty() id!: number;
}

@Controller('contract')
class ContractController {
  @Get()
  @ResponseMessage('OK')
  list() {
    return { success: false, value: 1 };
  }
  @Post()
  create() {
    return { id: 1 };
  }
  @Get('array')
  @SwaggerDoc({ summary: 'Array', responseType: ItemDto, isArray: true })
  array() {
    return [{ id: 1 }];
  }
  @Get('null')
  emptyData() {
    return null;
  }
  @Get('wrapped')
  wrapped() {
    return ApiResponse.success({ id: 1 }, 'OK');
  }
  @Get('failure')
  failure() {
    throw new BadRequestException({
      code: 'VALIDATION_ERROR',
      message: 'Invalid',
      field_errors: { name: ['required'] },
    });
  }
  @Get('internal')
  internal() {
    throw new Error('private details');
  }
  @Post('empty')
  @HttpCode(204)
  empty() {
    return { ignored: true };
  }
  @Get('file')
  file() {
    return new StreamableFile(Buffer.from('example'));
  }
  @Get('skip')
  @SkipResponse()
  skip() {
    return { raw: true };
  }
}
@Module({ controllers: [ContractController] })
class ContractModule {}

describe('Global HTTP contract', () => {
  let app: INestApplication;
  const url = '/api/v1/contract';
  beforeAll(async () => {
    app = await NestFactory.create(ContractModule, { logger: false });
    app.use(requestIdMiddleware);
    app.setGlobalPrefix('api');
    app.enableVersioning({ type: VersioningType.URI, defaultVersion: '1' });
    app.useGlobalFilters(new HttpExceptionFilter());
    app.useGlobalInterceptors(new ResponseInterceptor(app.get(Reflector)));
    await app.init();
  });
  afterAll(async () => {
    await app.close();
  });
  it('wraps business objects even when they contain a success field', async () => {
    const res = await request(app.getHttpServer()).get(url).expect(200);
    expect(res.body).toEqual({
      success: true,
      statusCode: 200,
      message: 'OK',
      data: { success: false, value: 1 },
      timestamp: expect.any(String),
      request_id: res.headers['x-request-id'],
    });
  });
  it('uses actual HTTP status and avoids double wrapping', async () => {
    const created = await request(app.getHttpServer()).post(url).expect(201);
    expect(created.body).toMatchObject({ success: true, statusCode: 201, data: { id: 1 } });
    const wrapped = await request(app.getHttpServer())
      .get(url + '/wrapped')
      .expect(200);
    expect(wrapped.body.data).toEqual({ id: 1 });
  });
  it('unifies failures and does not expose unexpected exception details', async () => {
    const invalid = await request(app.getHttpServer())
      .get(url + '/failure')
      .expect(400);
    expect(invalid.body).toMatchObject({
      success: false,
      statusCode: 400,
      code: 'VALIDATION_ERROR',
      data: null,
      field_errors: { name: ['required'] },
      request_id: invalid.headers['x-request-id'],
    });
    const internal = await request(app.getHttpServer())
      .get(url + '/internal')
      .expect(500);
    expect(internal.body).toMatchObject({
      success: false,
      code: 'INTERNAL_ERROR',
      statusCode: 500,
    });
    expect(internal.text).not.toContain('private details');
  });
  it('keeps no-content, streams and explicitly skipped responses intact', async () => {
    await request(app.getHttpServer())
      .post(url + '/empty')
      .expect(204, '');
    const file = await request(app.getHttpServer())
      .get(url + '/file')
      .expect(200);
    expect(file.body.toString()).toBe('example');
    const skipped = await request(app.getHttpServer())
      .get(url + '/skip')
      .expect(200);
    expect(skipped.body).toEqual({ raw: true });
  });
  it('wraps arrays and null and does not constrain generic OpenAPI data to object', async () => {
    expect(
      (
        await request(app.getHttpServer())
          .get(url + '/array')
          .expect(200)
      ).body.data,
    ).toEqual([{ id: 1 }]);
    expect(
      (
        await request(app.getHttpServer())
          .get(url + '/null')
          .expect(200)
      ).body.data,
    ).toBeNull();
    const document = SwaggerModule.createDocument(app, new DocumentBuilder().build());
    const schema = document.components?.schemas?.ApiResponse as {
      properties?: Record<string, unknown>;
    };
    expect(schema.properties?.data).toBeUndefined();
    const response = document.paths[url + '/array'].get?.responses['200'];
    expect(JSON.stringify(response)).toContain('"type":"array"');
  });
  it('uses canonical pagination rules for empty and final pages', () => {
    expect(PaginatedResponse.of([], 0, 1, 20).pagination).toEqual({
      page: 1,
      page_size: 20,
      total: 0,
      total_pages: 0,
      has_next: false,
      has_previous: false,
    });
    expect(PaginatedResponse.of([1], 21, 2, 20).pagination).toEqual({
      page: 2,
      page_size: 20,
      total: 21,
      total_pages: 2,
      has_next: false,
      has_previous: true,
    });
  });
});
