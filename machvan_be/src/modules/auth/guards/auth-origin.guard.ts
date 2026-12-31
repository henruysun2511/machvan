import { CanActivate, ExecutionContext, HttpStatus, Injectable } from '@nestjs/common';
import type { Request } from 'express';
import { AppError } from '../../../common/errors/app.error';
import { authConfig } from '../../../config/auth.config';
import { AUTH_ERROR } from '../constants/auth.constant';

@Injectable()
export class AuthOriginGuard implements CanActivate {
  private readonly allowed = new Set(authConfig().origins);

  canActivate(ctx: ExecutionContext): boolean {
    const req = ctx.switchToHttp().getRequest<Request>();
    if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) return true;
    const origin = req.get('origin');
    if (origin ? this.allowed.has(origin) : req.get('sec-fetch-site') !== 'cross-site') return true;
    throw new AppError({
      statusCode: HttpStatus.FORBIDDEN,
      code: AUTH_ERROR.invalidOrigin,
      message: 'Nguồn yêu cầu không hợp lệ',
    });
  }
}
