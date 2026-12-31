import { Injectable } from '@nestjs/common';
import type { EntityManager } from 'typeorm';
import { UserRepository } from '../repositories/user.repository';

@Injectable()
export class UsersService {
  constructor(private readonly users: UserRepository) {}

  findForLogin(email: string) {
    return this.users.findForLogin(email);
  }

  findActiveRole(id: string) {
    return this.users.findActiveRole(id);
  }

  findActiveForSession(id: string, manager: EntityManager) {
    return this.users.findActiveForSession(id, manager);
  }
}
