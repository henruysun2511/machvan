import { Module } from '@nestjs/common';
import { RbacController } from './controllers/rbac.controller';
import { AuthorizationRepository } from './repositories/authorization.repository';
import { RbacRepository } from './repositories/rbac.repository';
import { RbacService } from './services/rbac.service';

@Module({
  controllers: [RbacController],
  providers: [AuthorizationRepository, RbacRepository, RbacService],
  exports: [AuthorizationRepository],
})
export class RbacModule {}
