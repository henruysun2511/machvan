import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  ArrayMaxSize,
  ArrayUnique,
  IsArray,
  IsBoolean,
  IsInt,
  IsOptional,
  IsString,
  IsUUID,
  Length,
  Matches,
  MaxLength,
  Min,
} from 'class-validator';
import { PaginationQueryDto } from '../../../common/dto/pagination-query.dto';
import { PaginatedResponse } from '../../../common/response/paginated-response';

export class RoleQueryDto extends PaginationQueryDto {
  @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(120) search?: string;
}
export class CreateRoleDto {
  @ApiProperty() @IsString() @Length(2, 64) @Matches(/^[a-z][a-z0-9_-]+$/) code!: string;
  @ApiProperty() @IsString() @Length(1, 120) @Matches(/\S/) name!: string;
  @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(500) description?: string;
}
export class VersionDto {
  @ApiProperty() @IsInt() @Min(1) version!: number;
}
export class UpdateRoleDto extends VersionDto {
  @ApiProperty() @IsString() @Length(1, 120) @Matches(/\S/) name!: string;
  @ApiProperty() @IsString() @MaxLength(500) description!: string;
  @ApiProperty() @IsBoolean() is_active!: boolean;
}
export class AssignPermissionsDto extends VersionDto {
  @ApiProperty({ type: [String] })
  @IsArray()
  @ArrayUnique()
  @ArrayMaxSize(1000)
  @IsUUID('4', { each: true })
  permission_ids!: string[];
}
export class AssignRolesDto extends VersionDto {
  @ApiProperty({ type: [String] })
  @IsArray()
  @ArrayUnique()
  @ArrayMaxSize(100)
  @IsUUID('4', { each: true })
  role_ids!: string[];
}
export class RoleDto {
  @ApiProperty() id!: string;
  @ApiProperty() code!: string;
  @ApiProperty() name!: string;
  @ApiProperty() description!: string;
  @ApiProperty() is_system!: boolean;
  @ApiProperty() is_default!: boolean;
  @ApiProperty() is_active!: boolean;
  @ApiProperty() version!: number;
  @ApiProperty({ type: [String] }) permission_ids!: string[];
}
export class PermissionDto {
  @ApiProperty() id!: string;
  @ApiProperty() code!: string;
  @ApiProperty() module!: string;
  @ApiProperty() name!: string;
  @ApiProperty() is_privileged!: boolean;
}
export class RbacUserDto {
  @ApiProperty() id!: string;
  @ApiProperty() email!: string;
  @ApiProperty() is_active!: boolean;
  @ApiProperty() authorization_version!: number;
  @ApiProperty({ type: [String] }) role_ids!: string[];
}
export class RolesPageDto extends PaginatedResponse<RoleDto> {
  @ApiProperty({ type: [RoleDto] }) declare items: RoleDto[];
}
export class PermissionsPageDto extends PaginatedResponse<PermissionDto> {
  @ApiProperty({ type: [PermissionDto] }) declare items: PermissionDto[];
}
export class UsersPageDto extends PaginatedResponse<RbacUserDto> {
  @ApiProperty({ type: [RbacUserDto] }) declare items: RbacUserDto[];
}
