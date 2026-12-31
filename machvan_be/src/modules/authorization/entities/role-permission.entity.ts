import { Entity, Index, JoinColumn, ManyToOne, PrimaryColumn } from 'typeorm';
import { Role } from './role.entity';
import { PermissionEntity } from './permission.entity';
@Entity('role_permissions')
@Index('role_permissions_permission_idx', ['permission_id'])
export class RolePermission {
  @PrimaryColumn('uuid')
  role_id!: string;

  @PrimaryColumn('uuid')
  permission_id!: string;

  @ManyToOne(() => Role, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'role_id' })
  role!: Role;

  @ManyToOne(() => PermissionEntity, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'permission_id' })
  permission!: PermissionEntity;
}
