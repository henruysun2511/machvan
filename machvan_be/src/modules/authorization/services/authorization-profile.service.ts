import { Injectable } from '@nestjs/common';
import type { EntityManager } from 'typeorm';
import { AuthorizationMapper } from '../mapper/authorization.mapper';
import { AuthorizationRepository } from '../repositories/authorization.repository';

@Injectable()
export class AuthorizationProfileService {
  constructor(
    private readonly repository: AuthorizationRepository,
    private readonly mapper: AuthorizationMapper,
  ) {}

  async profile(id: string, manager?: EntityManager) {
    const profile = await this.repository.profile(id, manager);
    return profile && this.mapper.toProfile(profile);
  }
}
