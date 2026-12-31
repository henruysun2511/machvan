import { Injectable } from '@nestjs/common';
import { DataSource, EntityManager } from 'typeorm';
import { AuthorizationProfileDto } from '../dto/response/authorization-profile.dto';

@Injectable()
export class AuthorizationRepository {
  constructor(private readonly source: DataSource) {}
  async profile(
    id: string,
    manager: EntityManager = this.source.manager,
  ): Promise<AuthorizationProfileDto | undefined> {
    const [row] = (await manager.query(
      `
      SELECT u.id,u.email,u.authorization_version,
        COALESCE((SELECT jsonb_agg(jsonb_build_object('id',r.id,'code',r.code,'name',r.name) ORDER BY r.code)
          FROM user_roles ur JOIN roles r ON r.id=ur.role_id WHERE ur.user_id=u.id AND r.is_active),'[]'::jsonb) AS roles,
        ARRAY(SELECT DISTINCT p.code FROM user_roles ur JOIN roles r ON r.id=ur.role_id
          JOIN role_permissions rp ON rp.role_id=r.id JOIN permissions p ON p.id=rp.permission_id
          WHERE ur.user_id=u.id AND r.is_active ORDER BY p.code) AS permissions
      FROM users u WHERE u.id=$1 AND u.is_active
    `,
      [id],
    )) as Omit<AuthorizationProfileDto, 'role'>[];
    return row && { ...row, role: row.roles[0]?.code ?? null };
  }
}
