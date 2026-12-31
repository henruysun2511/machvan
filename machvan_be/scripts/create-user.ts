import 'reflect-metadata';
import passwordPrompt from '@inquirer/password';
import { hash } from 'argon2';
import { isEmail, isUUID } from 'class-validator';
import { stdin } from 'node:process';
import { text } from 'node:stream/consumers';
import { QueryFailedError } from 'typeorm';
import source from '../src/infrastructure/database/data-source';
import { Role } from '../src/common/authorization/authorization';
import { User } from '../src/modules/users/entities/user.entity';

async function main() {
  const [rawEmail, id, roleArg] = process.argv.slice(2);
  const role = (roleArg ?? Role.EDITOR) as Role;
  const email = rawEmail?.trim().toLowerCase();
  if (
    !email ||
    email.length > 254 ||
    !isEmail(email) ||
    (id !== undefined && !isUUID(id)) ||
    !Object.values(Role).includes(role)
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
    const result = await source
      .getRepository(User)
      .insert({ id, email, role, password_hash: passwordHash });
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
