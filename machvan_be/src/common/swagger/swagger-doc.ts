import { applyDecorators, Type } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiExtraModels,
  ApiOperation,
  ApiResponse as SwaggerResponse,
  getSchemaPath,
} from '@nestjs/swagger';
import { ApiResponse } from '../response/api-response';
import { ErrorResponseDto } from '../response/error-response.dto';

interface SwaggerDocOptions {
  summary: string;
  description?: string;
  bodyType?: Type<unknown>;
  responseType?: Type<unknown>;
  status?: number;
  bearerAuth?: boolean;
  isArray?: boolean;
  errors?: number[];
}

export function SwaggerDoc(options: SwaggerDocOptions): MethodDecorator {
  const status = options.status ?? 200;
  const errors = new Set([500, ...(options.errors ?? [])]);
  return applyDecorators(
    ApiOperation({
      summary: options.summary,
      description: options.description,
    }),
    ...Array.from(errors, (errorStatus) =>
      SwaggerResponse({ status: errorStatus, type: ErrorResponseDto }),
    ),
    ...(options.bearerAuth ? [ApiBearerAuth('access-token')] : []),
    ...(options.bodyType ? [ApiBody({ type: options.bodyType })] : []),
    ...(options.responseType
      ? [
          ApiExtraModels(ApiResponse, options.responseType),
          SwaggerResponse({
            status,
            schema: {
              allOf: [
                { $ref: getSchemaPath(ApiResponse) },
                {
                  required: ['data'],
                  properties: {
                    data: options.isArray
                      ? { type: 'array', items: { $ref: getSchemaPath(options.responseType) } }
                      : { $ref: getSchemaPath(options.responseType) },
                  },
                },
              ],
            },
          }),
        ]
      : [
          SwaggerResponse({
            status,
            description: status === 204 ? 'Thành công, không có nội dung' : 'Thao tác thành công',
          }),
        ]),
  );
}
