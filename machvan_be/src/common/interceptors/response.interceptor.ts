import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  StreamableFile,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { Response } from 'express';
import { map, Observable } from 'rxjs';
import { RESPONSE_MESSAGE } from '../decorators/response-message.decorator';
import { SKIP_RESPONSE } from '../decorators/skip-response.decorator';
import { requestId } from '../middleware/request-id.middleware';
import { ApiResponse } from '../response/api-response';

@Injectable()
export class ResponseInterceptor implements NestInterceptor {
  constructor(private readonly reflector: Reflector) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    if (context.getType() !== 'http') return next.handle();
    const targets = [context.getHandler(), context.getClass()];
    if (this.reflector.getAllAndOverride<boolean>(SKIP_RESPONSE, targets)) return next.handle();
    const message = this.reflector.getAllAndOverride<string>(RESPONSE_MESSAGE, targets);
    const response = context.switchToHttp().getResponse<Response>();
    return next.handle().pipe(
      map((data: unknown) => {
        const status = response.statusCode;
        if (status === 204 || status === 205 || status === 304) return undefined;
        if (response.headersSent || data instanceof StreamableFile || Buffer.isBuffer(data))
          return data;
        const contentType = response.getHeader('Content-Type');
        if (typeof contentType === 'string' && !/[/+]json(?:;|$)/i.test(contentType)) return data;
        const envelope =
          data instanceof ApiResponse
            ? data
            : ApiResponse.success(
                data ?? null,
                message ?? (status === 201 ? 'Tạo mới thành công' : 'Thao tác thành công'),
                status,
              );
        envelope.statusCode = status;
        envelope.request_id = requestId(response);
        return envelope;
      }),
    );
  }
}
