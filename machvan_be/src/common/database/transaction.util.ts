import type { EntityManager } from 'typeorm';

/** Join the caller's active transaction or create a new one for an atomic write. */
export function inTransaction<T>(
  fallback: EntityManager,
  manager: EntityManager | undefined,
  work: (tx: EntityManager) => Promise<T>,
): Promise<T> {
  return manager?.queryRunner?.isTransactionActive
    ? work(manager)
    : (manager ?? fallback).transaction(work);
}
