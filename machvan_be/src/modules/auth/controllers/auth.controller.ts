import {
  Body,
  Controller,
  Get,
  Header,
  HttpCode,
  Ip,
  Post,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import {
  ApiCookieAuth,
  ApiTags,
  ApiUnauthorizedResponse,
  ApiTooManyRequestsResponse,
} from '@nestjs/swagger';
import type { CookieOptions, Request, Response } from 'express';
import { AuthenticatedOnly } from '../../../common/decorators/authorization.decorator';
import { CurrentUser } from '../../../common/decorators/current-user.decorator';
import { AuthorizationProfileDto } from '../../authorization/dto/response/authorization-profile.dto';
import { Public } from '../../../common/decorators/public.decorator';
import { ResponseMessage } from '../../../common/decorators/response-message.decorator';
import { ErrorResponseDto } from '../../../common/response/error-response.dto';
import { SwaggerDoc } from '../../../common/swagger/swagger-doc';
import { authConfig } from '../../../config/auth.config';
import { AUTH_PATH, REFRESH_COOKIE } from '../constants/auth.constant';
import { LoginDto } from '../dto/request/login.dto';
import { AuthResponseDto } from '../dto/response/auth-response.dto';
import { AuthOriginGuard } from '../guards/auth-origin.guard';
import { AuthService } from '../services/auth.service';

@ApiTags('Auth')
@ApiUnauthorizedResponse({ type: ErrorResponseDto })
@UseGuards(AuthOriginGuard)
@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Public()
  @Post('login')
  @ResponseMessage('Đăng nhập thành công')
  @HttpCode(200)
  @Header('Cache-Control', 'no-store')
  @ApiTooManyRequestsResponse({ type: ErrorResponseDto })
  @SwaggerDoc({
    summary: 'Đăng nhập bằng email',
    bodyType: LoginDto,
    responseType: AuthResponseDto,
    errors: [400, 403],
  })
  async login(
    @Body() dto: LoginDto,
    @Ip() ip: string,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    const pair = await this.auth.login(dto, ip);
    res.cookie(REFRESH_COOKIE, pair.refreshToken, {
      ...this.cookieOptions(req),
      expires: pair.data.session_expires_at,
    });
    return pair.data;
  }

  @Public()
  @Post('refresh')
  @ResponseMessage('Gia hạn phiên thành công')
  @HttpCode(200)
  @Header('Cache-Control', 'no-store')
  @ApiCookieAuth(REFRESH_COOKIE)
  @ApiTooManyRequestsResponse({ type: ErrorResponseDto })
  @SwaggerDoc({
    summary: 'Gia hạn access token và thay refresh token',
    responseType: AuthResponseDto,
    errors: [403],
  })
  async refresh(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    const pair = await this.auth.refresh(req.cookies?.[REFRESH_COOKIE], req.ip ?? 'unknown');
    res.cookie(REFRESH_COOKIE, pair.refreshToken, {
      ...this.cookieOptions(req),
      expires: pair.data.session_expires_at,
    });
    return pair.data;
  }

  @Public()
  @Post('logout')
  @HttpCode(204)
  @ApiCookieAuth(REFRESH_COOKIE)
  @SwaggerDoc({
    summary: 'Đăng xuất phiên hiện tại (cookie hoặc bearer hợp lệ)',
    status: 204,
    errors: [403],
  })
  async logout(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    await this.auth.logoutCredentials(req.cookies?.[REFRESH_COOKIE], req.headers.authorization);
    res.clearCookie(REFRESH_COOKIE, this.cookieOptions(req));
  }

  @AuthenticatedOnly()
  @Get('me')
  @Header('Cache-Control', 'no-store')
  @SwaggerDoc({
    summary: 'Quyền hiện tại của tài khoản',
    responseType: AuthorizationProfileDto,
    bearerAuth: true,
    errors: [401, 403],
  })
  me(@CurrentUser() user: { id: string }) {
    return this.auth.me(user.id);
  }

  private cookieOptions(req: Request): CookieOptions {
    return {
      httpOnly: true,
      sameSite: 'lax',
      path: AUTH_PATH,
      secure: req.secure || authConfig().secureCookies,
    };
  }
}
