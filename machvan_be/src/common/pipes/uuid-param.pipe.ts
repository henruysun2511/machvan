import { BadRequestException, ParseUUIDPipe } from '@nestjs/common';

export class UuidParamPipe extends ParseUUIDPipe {
  constructor() {
    super({
      exceptionFactory: () =>
        new BadRequestException({
          code: 'VALIDATION_ERROR',
          message: 'Dữ liệu đầu vào không hợp lệ',
          field_errors: { id: ['Định dạng mã UUID không hợp lệ'] },
        }),
    });
  }
}
