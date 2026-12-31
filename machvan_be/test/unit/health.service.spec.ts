import { ServiceUnavailableException } from '@nestjs/common';
import { HealthRepository } from '@/modules/health/repositories/health.repository';
import { HealthService } from '@/modules/health/services/health.service';

describe('HealthService', () => {
  const repository = { ping: jest.fn() };
  const service = new HealthService(repository as unknown as HealthRepository);

  beforeEach(() => jest.resetAllMocks());

  it('returns a live status without consulting the database', () => {
    expect(service.live()).toEqual({ status: 'ok' });
    expect(repository.ping).not.toHaveBeenCalled();
  });

  it('checks database readiness and preserves the response contract', async () => {
    repository.ping.mockResolvedValue(undefined);
    await expect(service.ready()).resolves.toEqual({ status: 'ok' });
    expect(repository.ping).toHaveBeenCalledTimes(1);
  });

  it('returns service unavailable when the database fails', async () => {
    repository.ping.mockRejectedValue(new Error('Database offline'));
    await expect(service.ready()).rejects.toBeInstanceOf(ServiceUnavailableException);
  });
});
