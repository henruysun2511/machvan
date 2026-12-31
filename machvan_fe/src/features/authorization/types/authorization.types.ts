export interface Role {
  id: string;
  code: string;
  name: string;
  description: string;
  is_system: boolean;
  is_default: boolean;
  is_active: boolean;
  version: number;
  permission_ids: string[];
}
export interface PermissionItem {
  id: string;
  code: string;
  module: string;
  name: string;
  is_privileged: boolean;
}
export interface AuthorizationUser {
  id: string;
  email: string;
  is_active: boolean;
  authorization_version: number;
  role_ids: string[];
}

export interface AuthorizationQueryParams {
  page: number;
  page_size: number;
  search?: string;
}
export interface CreateRoleInput {
  code: string;
  name: string;
  description: string;
}
export interface UpdateRoleInput {
  name: string;
  description: string;
  is_active: boolean;
  version: number;
}
export interface AssignPermissionsInput {
  permission_ids: string[];
  version: number;
}
export interface AssignRolesInput {
  role_ids: string[];
  version: number;
}
