import 'reflect-metadata';
import passwordPrompt from '@inquirer/password';
import { hash } from 'argon2';
import { isEmail, isUUID } from 'class-validator';
import { stdin } from 'node:process';
import { text } from 'node:stream/consumers';
import { QueryFailedError } from 'typeorm';
import source from '../src/infrastructure/database/data-source';
import { lockRbac } from '../src/modules/authorization/repositories/authorization-admin.repository';
import { User } from '../src/modules/users/entities/user.entity';

async function main() {
  const [rawEmail, id, roleArg] = process.argv.slice(2);
  const email = rawEmail?.trim().toLowerCase();
  if (
    !email ||
    email.length > 254 ||
    !isEmail(email) ||
    (id !== undefined && !isUUID(id)) ||
    (roleArg !== undefined && !/^[a-z][a-z0-9_-]{1,63}$/.test(roleArg))
  ) {
    throw new Error('Usage: npm run user:create -- <email> [uuid] [role]');
  }
  const password = stdin.isTTY
    ? await passwordPrompt({ message: 'Mật khẩu mới (12–256 ký tự):' })
    : (await text(stdin)).replace(/\r?\n$/, '');
  if (password.length < 12 || password.length > 256)
    throw new Error('Mật khẩu phải dài 12–256 ký tự');
  const passwordHash = await hash(password);
  await source.initialize();
  try {
    const result = await source.transaction(async (m) => {
      await lockRbac(m);
      const result = await m.insert(User, { id, email, password_hash: passwordHash });
      if (roleArg) {
        const [role] = await m.query('SELECT id FROM roles WHERE code=$1 AND is_active', [roleArg]);
        if (!role) throw new Error('Vai trò không tồn tại hoặc đã vô hiệu hóa');
        await m.query('DELETE FROM user_roles WHERE user_id=$1', [result.identifiers[0].id]);
        await m.query('INSERT INTO user_roles(user_id,role_id) VALUES ($1,$2)', [
          result.identifiers[0].id,
          role.id,
        ]);
      }
      return result;
    });
    console.log('Đã tạo tài khoản', email, result.identifiers[0].id);
  } catch (err) {
    if (err instanceof QueryFailedError && err.driverError.code === '23505')
      throw new Error('Email hoặc UUID đã tồn tại');
    throw err;
  } finally {
    await source.destroy();
  }
}

void main().catch((err: Error) => {
  console.error(err.message);
  process.exitCode = 1;
});
