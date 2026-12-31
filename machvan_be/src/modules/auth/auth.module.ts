import { AuthorizationModule } from '../authorization/authorization.module';
import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthorizationGuard } from '../../common/guards/authorization.guard';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { jwtOptions } from '../../config/jwt.config';
import { UsersModule } from '../users/users.module';
import { AuthController } from './controllers/auth.controller';
import { AuthSession } from './entities/auth-session.entity';
import { AuthOriginGuard } from './guards/auth-origin.guard';
import { AuthRateLimitRepository } from './repositories/auth-rate-limit.repository';
import { AuthSessionRepository } from './repositories/auth-session.repository';
import { AuthService } from './services/auth.service';

@Module({
  imports: [
    UsersModule,
    AuthorizationModule,
    JwtModule.registerAsync({ useFactory: jwtOptions }),
    TypeOrmModule.forFeature([AuthSession]),
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    AuthSessionRepository,
    AuthRateLimitRepository,
    AuthOriginGuard,
    { provide: APP_GUARD, useClass: JwtAuthGuard },
    { provide: APP_GUARD, useClass: AuthorizationGuard },
  ],
})
export class AuthModule {}
