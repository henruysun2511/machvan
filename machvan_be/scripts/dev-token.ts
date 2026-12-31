import 'reflect-metadata';
import { JwtService } from '@nestjs/jwt';
import { hash } from 'argon2';
import { isUUID } from 'class-validator';
import { randomBytes, randomUUID } from 'node:crypto';
import source from '../src/infrastructure/database/data-source';
import { jwtOptions } from '../src/config/jwt.config';
import { appConfig } from '../src/config/app.config';
import { AuthSession } from '../src/modules/auth/entities/auth-session.entity';
import { User } from '../src/modules/users/entities/user.entity';

async function main() {
  if (appConfig().isProduction) throw new Error('Local development only');
  const ownerId = process.argv[2] ?? randomUUID();
  if (!isUUID(ownerId)) throw new Error('Expected a UUID as the owner ID');

  await source.initialize();
  try {
    const users = source.getRepository(User);
    const existing = await users.findOne({ where: { id: ownerId } });
    if (!existing) {
      await users.insert({
        id: ownerId,
        email: `dev-${ownerId}@machvan.local`,
        password_hash: await hash(randomBytes(32).toString('hex')),
        is_active: true,
      });
    }
    const session = await source.getRepository(AuthSession).save(
      source.getRepository(AuthSession).create({
        user_id: ownerId,
        refresh_token_hash: randomBytes(32).toString('hex'),
        expires_at: new Date(Date.now() + 24 * 60 * 60 * 1000),
      }),
    );
    console.log(new JwtService(jwtOptions()).sign({ sub: ownerId, sid: session.id }));
  } finally {
    await source.destroy();
  }
}

void main().catch((err: Error) => {
  console.error(err.message);
  process.exitCode = 1;
});
