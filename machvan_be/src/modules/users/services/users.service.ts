import { Injectable } from '@nestjs/common';
import type { EntityManager } from 'typeorm';
import { AssignRolesDto } from '../../authorization/dto/request/assign-roles.dto';
import { RoleQueryDto } from '../../authorization/dto/request/role-query.dto';
import { AuthorizationService } from '../../authorization/services/authorization.service';
import { UserRepository } from '../repositories/user.repository';

@Injectable()
export class UsersService {
  constructor(
    private readonly users: UserRepository,
    private readonly authorization: AuthorizationService,
  ) {}

  findForLogin(email: string) {
    return this.users.findForLogin(email);
  }

  findActiveForSession(id: string, manager: EntityManager) {
    return this.users.findActiveForSession(id, manager);
  }

  list(q: RoleQueryDto) {
    return this.authorization.users(q);
  }

  assignRoles(actor: string, id: string, dto: AssignRolesDto) {
    return this.authorization.assignRoles(actor, id, dto);
  }
}
