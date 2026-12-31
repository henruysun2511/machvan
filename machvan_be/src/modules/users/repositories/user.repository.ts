import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, Repository } from 'typeorm';
import { User } from '../entities/user.entity';

@Injectable()
export class UserRepository {
  constructor(@InjectRepository(User) private readonly users: Repository<User>) {}

  findForLogin(email: string) {
    return this.users.findOne({
      where: { email },
      select: { id: true, email: true, password_hash: true, is_active: true, role: true },
    });
  }

  async findActiveRole(id: string) {
    return (await this.users.findOne({ where: { id, is_active: true }, select: { role: true } }))
      ?.role;
  }

  findActiveForSession(id: string, manager: EntityManager) {
    return manager.findOne(User, {
      where: { id, is_active: true },
      select: { id: true, email: true, password_hash: true, role: true },
      lock: { mode: 'pessimistic_read' },
    });
  }
}
