import { HttpStatus } from '@nestjs/common';
import { AppError } from '../../../common/errors/app.error';
import { AUTH_ERROR } from '../constants/auth.constant';

export class InvalidCredentialsException extends AppError {
  constructor() {
    super({
      statusCode: HttpStatus.UNAUTHORIZED,
      code: AUTH_ERROR.invalidCredentials,
      message: 'Email hoặc mật khẩu không hợp lệ',
    });
  }
}

export class InvalidSessionException extends AppError {
  constructor() {
    super({
      statusCode: HttpStatus.UNAUTHORIZED,
      code: AUTH_ERROR.invalidSession,
      message: 'Phiên đăng nhập không hợp lệ hoặc đã hết hạn',
    });
  }
}
