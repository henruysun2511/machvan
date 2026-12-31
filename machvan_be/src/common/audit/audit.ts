import type { EntityManager } from 'typeorm';
import { AuditEvent } from './audit-event.entity';

/** Called inside the same transaction as the successful business write. Never store payloads or secrets. */
export async function recordAudit(
  manager: EntityManager,
  event: Pick<AuditEvent, 'actor_id' | 'action' | 'resource_type' | 'resource_id'> &
    Pick<AuditEvent, 'details'>,
) {
  await manager.insert(AuditEvent, event);
}
