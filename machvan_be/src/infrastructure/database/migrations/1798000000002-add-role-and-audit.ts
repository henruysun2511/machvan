import type { MigrationInterface, QueryRunner } from 'typeorm';

export class AddRoleAndAudit1798000000002 implements MigrationInterface {
  async up(runner: QueryRunner): Promise<void> {
    await runner.query(`ALTER TABLE users ADD COLUMN role varchar(16) NOT NULL DEFAULT 'editor'
      CONSTRAINT ck_users_role CHECK (role IN ('admin','quantri','pm','qc','editor'))`);
    await runner.query(`CREATE TABLE audit_events (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      actor_id uuid NOT NULL, action varchar(64) NOT NULL,
      resource_type varchar(64) NOT NULL, resource_id uuid NOT NULL,
      created_at timestamptz NOT NULL DEFAULT now()
    )`);
    await runner.query(
      'CREATE INDEX idx_audit_resource ON audit_events(resource_type, resource_id, created_at)',
    );
    await runner.query('CREATE INDEX idx_audit_actor ON audit_events(actor_id, created_at)');
  }
  async down(runner: QueryRunner): Promise<void> {
    await runner.query('DROP TABLE audit_events');
    await runner.query('ALTER TABLE users DROP COLUMN role');
  }
}
