import { Role } from '../../../common/authorization/authorization';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 254, unique: true })
  email!: string;

  @Column({ type: 'text', select: false })
  password_hash!: string;

  @Column({ type: 'varchar', length: 16, default: Role.EDITOR })
  role!: Role;

  @Column({ default: true })
  is_active!: boolean;
}
