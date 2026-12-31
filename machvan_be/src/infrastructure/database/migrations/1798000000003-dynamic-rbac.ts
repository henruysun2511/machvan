import type { MigrationInterface, QueryRunner } from 'typeorm';

export class DynamicRbac1798000000003 implements MigrationInterface {
  async up(q: QueryRunner) {
    await q.query(`
      CREATE TABLE roles (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(), code varchar(64) NOT NULL UNIQUE,
        name varchar(120) NOT NULL, description varchar(500) NOT NULL DEFAULT '',
        is_system boolean NOT NULL DEFAULT false, is_active boolean NOT NULL DEFAULT true,
        is_default boolean NOT NULL DEFAULT false, version integer NOT NULL DEFAULT 1,
        CHECK (NOT is_default OR is_active)
      );
      CREATE UNIQUE INDEX roles_default_unique ON roles(is_default) WHERE is_default;
      CREATE TABLE permissions (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(), code varchar(100) NOT NULL UNIQUE,
        module varchar(64) NOT NULL, name varchar(120) NOT NULL,
        is_privileged boolean NOT NULL DEFAULT false
      );
      CREATE TABLE user_roles (
        user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        role_id uuid NOT NULL REFERENCES roles(id) ON DELETE RESTRICT,
        PRIMARY KEY(user_id, role_id)
      );
      CREATE INDEX user_roles_role_idx ON user_roles(role_id);
      CREATE TABLE role_permissions (
        role_id uuid NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
        permission_id uuid NOT NULL REFERENCES permissions(id) ON DELETE RESTRICT,
        PRIMARY KEY(role_id, permission_id)
      );
      CREATE INDEX role_permissions_permission_idx ON role_permissions(permission_id);
      ALTER TABLE users ADD COLUMN authorization_version integer NOT NULL DEFAULT 1;
      ALTER TABLE audit_events ADD COLUMN details jsonb;
      INSERT INTO roles(code,name,is_system,is_default) VALUES
        ('admin','Quản trị hệ thống',true,false),('quantri','Quản trị',true,false),
        ('pm','Quản lý dự án',true,false),('qc','Kiểm soát chất lượng',true,false),
        ('editor','Biên tập viên',true,true);
      INSERT INTO permissions(code,module,name,is_privileged) VALUES
        ('products:read','products','Xem sản phẩm',false),
        ('products:write','products','Thêm, sửa, xóa sản phẩm',false),
        ('roles:read','roles','Xem vai trò',true),
        ('roles:write','roles','Tạo và sửa vai trò',true),
        ('roles:delete','roles','Xóa vai trò',true),
        ('roles:assign-permissions','roles','Gán quyền cho vai trò',true),
        ('permissions:read','permissions','Xem danh mục quyền',true),
        ('users:read','users','Xem tài khoản',true),
        ('users:assign-roles','users','Gán vai trò cho tài khoản',true);
      INSERT INTO role_permissions SELECT r.id,p.id FROM roles r CROSS JOIN permissions p
        WHERE NOT p.is_privileged OR r.code='admin';
      INSERT INTO user_roles SELECT u.id,r.id FROM users u JOIN roles r ON r.code=u.role;
      ALTER TABLE users DROP COLUMN role;
      CREATE FUNCTION assign_default_user_role() RETURNS trigger LANGUAGE plpgsql AS $$
      BEGIN
        INSERT INTO user_roles(user_id,role_id) SELECT NEW.id,id FROM roles WHERE is_default AND is_active;
        RETURN NEW;
      END $$;
      CREATE TRIGGER users_default_role AFTER INSERT ON users FOR EACH ROW EXECUTE FUNCTION assign_default_user_role();
    `);
  }
  async down(q: QueryRunner) {
    // Refuse to silently collapse custom/multiple/empty role assignments or modified policies.
    await q.query(`
      DO $$ BEGIN
        IF EXISTS (SELECT 1 FROM roles WHERE NOT is_system OR version <> 1)
          OR EXISTS (SELECT 1 FROM users u LEFT JOIN user_roles ur ON ur.user_id=u.id
            GROUP BY u.id HAVING count(ur.role_id) <> 1)
          OR EXISTS (SELECT 1 FROM audit_events WHERE resource_type IN ('role','user_roles'))
        THEN RAISE EXCEPTION 'RBAC data has changed; restore a verified backup instead'; END IF;
      END $$;
      DROP TRIGGER users_default_role ON users;
      DROP FUNCTION assign_default_user_role();
      ALTER TABLE users ADD COLUMN role varchar(16) NOT NULL DEFAULT 'editor'
        CONSTRAINT ck_users_role CHECK (role IN ('admin','quantri','pm','qc','editor'));
      UPDATE users u SET role=r.code FROM user_roles ur JOIN roles r ON r.id=ur.role_id WHERE ur.user_id=u.id;
      DROP TABLE role_permissions,user_roles,permissions,roles;
      ALTER TABLE users DROP COLUMN authorization_version;
      ALTER TABLE audit_events DROP COLUMN details;
    `);
  }
}
