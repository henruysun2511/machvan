import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('audit_events')
export class AuditEvent {
  @PrimaryGeneratedColumn('uuid') id!: string;
  @Column('uuid') actor_id!: string;
  @Column({ type: 'varchar', length: 64 }) action!: string;
  @Column({ type: 'varchar', length: 64 }) resource_type!: string;
  @Column('uuid') resource_id!: string;
  @CreateDateColumn({ type: 'timestamptz' }) created_at!: Date;
}
