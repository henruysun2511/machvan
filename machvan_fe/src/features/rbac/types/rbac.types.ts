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
export interface RbacUser {
  id: string;
  email: string;
  is_active: boolean;
  authorization_version: number;
  role_ids: string[];
}
