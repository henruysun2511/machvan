import { Injectable, ServiceUnavailableException } from '@nestjs/common';
import { HealthRepository } from '../repositories/health.repository';
import type { HealthDto } from '../dto/response/health-response.dto';

@Injectable()
export class HealthService {
  constructor(private readonly repository: HealthRepository) {}

  live(): HealthDto {
    return { status: 'ok' };
  }

  async ready(): Promise<HealthDto> {
    try {
      await this.repository.ping();
    } catch {
      throw new ServiceUnavailableException();
    }
    return this.live();
  }
}
