import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import type { Request } from 'express';

export interface AuthenticatedRequest extends Request {
  user: { id: string; session_id: string };
}

export const CurrentUser = createParamDecorator(
  (key: keyof AuthenticatedRequest['user'] | undefined, context: ExecutionContext) => {
    const { user } = context.switchToHttp().getRequest<AuthenticatedRequest>();
    return key ? user[key] : user;
  },
);
