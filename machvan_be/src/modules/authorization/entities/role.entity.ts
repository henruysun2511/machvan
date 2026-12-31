import { Check, Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';

@Entity('roles')
@Index('roles_default_unique', ['is_default'], { unique: true, where: 'is_default' })
@Check('NOT is_default OR is_active')
export class Role {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 64, unique: true })
  code!: string;

  @Column({ type: 'varchar', length: 120 })
  name!: string;

  @Column({ type: 'varchar', length: 500, default: '' })
  description!: string;

  @Column({ default: false })
  is_system!: boolean;

  @Column({ default: true })
  is_active!: boolean;

  @Column({ default: false })
  is_default!: boolean;
  // This revision is explicitly incremented in the transactional repository.

  @Column({ type: 'integer', default: 1 })
  version!: number;
}
