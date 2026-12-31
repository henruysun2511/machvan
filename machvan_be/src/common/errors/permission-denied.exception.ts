import { HttpStatus } from '@nestjs/common';
import { AppError } from './app.error';

export class PermissionDeniedException extends AppError {
  constructor() {
    super({
      code: 'FORBIDDEN_PERMISSION',
      message: 'Bạn không có quyền thực hiện thao tác này',
      statusCode: HttpStatus.FORBIDDEN,
    });
  }
}
