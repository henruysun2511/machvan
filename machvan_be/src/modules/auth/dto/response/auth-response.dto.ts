import { Role } from '../../../../common/authorization/authorization';
import { ApiProperty } from '@nestjs/swagger';

class LoginUserDto {
  @ApiProperty({ format: 'uuid' })
  id!: string;

  @ApiProperty({ format: 'email' })
  email!: string;

  @ApiProperty({ enum: Role })
  role!: Role;
}

export class AuthResponseDto {
  @ApiProperty()
  access_token!: string;

  @ApiProperty({ enum: ['Bearer'] })
  token_type!: 'Bearer';

  @ApiProperty({ example: 900 })
  expires_in!: number;

  @ApiProperty({ type: String, format: 'date-time' })
  session_expires_at!: Date;

  @ApiProperty({ type: LoginUserDto })
  user!: LoginUserDto;
}
