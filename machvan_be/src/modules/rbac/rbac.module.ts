import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RolesController } from './controllers/roles.controller';
import { PermissionsController } from './controllers/permissions.controller';
import { RbacUsersController } from './controllers/rbac-users.controller';
import { AuthorizationRepository } from './repositories/authorization.repository';
import { RbacRepository } from './repositories/rbac.repository';
import { RbacService } from './services/rbac.service';
import { RbacMapper } from './mapper/rbac.mapper';
import { Role } from './entities/role.entity';
import { PermissionEntity } from './entities/permission.entity';
import { RolePermission } from './entities/role-permission.entity';
import { UserRole } from './entities/user-role.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Role, PermissionEntity, RolePermission, UserRole])],
  controllers: [RolesController, PermissionsController, RbacUsersController],
  providers: [AuthorizationRepository, RbacRepository, RbacService, RbacMapper],
  exports: [AuthorizationRepository],
})
export class RbacModule {}
