import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
@Entity('permissions')
export class PermissionEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 100, unique: true })
  code!: string;

  @Column({ type: 'varchar', length: 64 })
  module!: string;

  @Column({ type: 'varchar', length: 120 })
  name!: string;

  @Column({ default: false })
  is_privileged!: boolean;
}
