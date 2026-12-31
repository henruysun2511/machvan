import type { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateProducts1798000000000 implements MigrationInterface {
  async up(runner: QueryRunner): Promise<void> {
    await runner.query("CREATE TYPE product_status AS ENUM ('draft', 'active', 'archived')");
    await runner.query(`
      CREATE TABLE products (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id uuid NOT NULL,
        sku varchar(64) NOT NULL,
        name varchar(150) NOT NULL,
        description text,
        category varchar(100),
        price_vnd bigint NOT NULL,
        stock integer NOT NULL DEFAULT 0,
        status product_status NOT NULL DEFAULT 'draft',
        is_featured boolean NOT NULL DEFAULT false,
        row_version integer NOT NULL DEFAULT 1,
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now(),
        deleted_at timestamptz,
        CONSTRAINT ck_products_price CHECK (price_vnd BETWEEN 0 AND 999999999999999),
        CONSTRAINT ck_products_stock CHECK (stock >= 0),
        CONSTRAINT ck_products_sku CHECK (sku ~ '^[A-Z0-9][A-Z0-9_-]{0,63}$'),
        CONSTRAINT ck_products_name CHECK (length(btrim(name)) > 0)
      )
    `);
    await runner.query(
      'CREATE UNIQUE INDEX uq_products_user_sku ON products (user_id, sku) WHERE deleted_at IS NULL',
    );
    await runner.query(
      'CREATE INDEX idx_products_user_created ON products (user_id, created_at, id) WHERE deleted_at IS NULL',
    );
  }

  async down(runner: QueryRunner): Promise<void> {
    await runner.query('DROP TABLE products');
    await runner.query('DROP TYPE product_status');
  }
}
