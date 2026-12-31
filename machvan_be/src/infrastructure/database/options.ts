import { Role } from '../../modules/authorization/entities/role.entity';
import { PermissionEntity } from '../../modules/authorization/entities/permission.entity';
import { RolePermission } from '../../modules/authorization/entities/role-permission.entity';
import { UserRole } from '../../modules/authorization/entities/user-role.entity';
import { DynamicRbac1798000000003 } from './migrations/1798000000003-dynamic-rbac';
import type { PostgresConnectionOptions } from 'typeorm/driver/postgres/PostgresConnectionOptions';
import { AuditEvent } from '../../common/audit/audit-event.entity';
import { AddRoleAndAudit1798000000002 } from './migrations/1798000000002-add-role-and-audit';
import { databaseConfig } from '../../config/database.config';
import { AuthSession } from '../../modules/auth/entities/auth-session.entity';
import { Product } from '../../modules/products/entities/product.entity';
import { User } from '../../modules/users/entities/user.entity';
import { CreateProducts1798000000000 } from './migrations/1798000000000-create-products';
import { CreateAuth1798000000001 } from './migrations/1798000000001-create-auth';

export function databaseOptions(): PostgresConnectionOptions {
  const config = databaseConfig();
  return {
    type: 'postgres',
    url: config.url,
    poolSize: config.poolSize,
    connectTimeoutMS: config.connectTimeoutMs,
    extra: { statement_timeout: config.statementTimeoutMs },
    entities: [
      Product,
      User,
      AuthSession,
      AuditEvent,
      Role,
      PermissionEntity,
      RolePermission,
      UserRole,
    ],
    migrations: [
      CreateProducts1798000000000,
      CreateAuth1798000000001,
      AddRoleAndAudit1798000000002,
      DynamicRbac1798000000003,
    ],
    synchronize: false,
    migrationsRun: false,
    installExtensions: false,
    uuidExtension: 'pgcrypto',
    invalidWhereValuesBehavior: { null: 'throw', undefined: 'throw' },
  };
}
