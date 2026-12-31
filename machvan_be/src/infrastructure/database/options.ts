import type { PostgresConnectionOptions } from 'typeorm/driver/postgres/PostgresConnectionOptions';
import { databaseConfig } from '../../config/database.config';
import { AuthSession } from '../../modules/auth/entities/auth-session.entity';
import { Product } from '../../modules/products/entities/product.entity';
import { User } from '../../modules/users/entities/user.entity';
import { CreateProducts1798000000000 } from './migrations/1798000000000-create-products';
import { CreateAuth1798000000001 } from './migrations/1798000000001-create-auth';

export function databaseOptions(): PostgresConnectionOptions {
  return {
    type: 'postgres',
    url: databaseConfig().url,
    entities: [Product, User, AuthSession],
    migrations: [CreateProducts1798000000000, CreateAuth1798000000001],
    synchronize: false,
    migrationsRun: false,
    installExtensions: false,
    uuidExtension: 'pgcrypto',
    invalidWhereValuesBehavior: { null: 'throw', undefined: 'throw' },
  };
}
