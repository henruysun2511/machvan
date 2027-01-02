import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RolesController } from './controllers/roles.controller';
import { PermissionsController } from './controllers/permissions.controller';
import { AuthorizationProfileService } from './services/authorization-profile.service';
import { AuthorizationRepository } from './repositories/authorization.repository';
import { AuthorizationAdminRepository } from './repositories/authorization-admin.repository';
import { AuthorizationService } from './services/authorization.service';
import { AuthorizationMapper } from './mapper/authorization.mapper';
import { Role } from './entities/role.entity';
import { PermissionEntity } from './entities/permission.entity';
import { RolePermission } from './entities/role-permission.entity';
import { UserRole } from './entities/user-role.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Role, PermissionEntity, RolePermission, UserRole])],
  controllers: [RolesController, PermissionsController],
  providers: [
    AuthorizationProfileService,
    AuthorizationRepository,
    AuthorizationAdminRepository,
    AuthorizationService,
    AuthorizationMapper,
  ],
  exports: [AuthorizationProfileService, AuthorizationService],
})
export class AuthorizationModule {}
