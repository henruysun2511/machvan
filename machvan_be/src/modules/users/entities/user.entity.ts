import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 254, unique: true })
  email!: string;

  @Column({ type: 'text', select: false })
  password_hash!: string;

  @Column({ type: 'integer', default: 1 })
  authorization_version!: number;

  @Column({ default: true })
  is_active!: boolean;
}
