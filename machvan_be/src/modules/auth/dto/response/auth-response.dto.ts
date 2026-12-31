import { AuthorizationProfileDto } from '../../../authorization/dto/response/authorization-profile.dto';
import { ApiProperty } from '@nestjs/swagger';

export class AuthResponseDto {
  @ApiProperty()
  access_token!: string;

  @ApiProperty({ enum: ['Bearer'] })
  token_type!: 'Bearer';

  @ApiProperty({ example: 900 })
  expires_in!: number;

  @ApiProperty({ type: String, format: 'date-time' })
  session_expires_at!: Date;

  @ApiProperty({ type: AuthorizationProfileDto })
  user!: AuthorizationProfileDto;
}
