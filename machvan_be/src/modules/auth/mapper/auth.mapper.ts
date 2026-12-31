import { AuthorizationProfileDto } from '../../authorization/dto/response/authorization-profile.dto';
import { AuthResponseDto } from '../dto/response/auth-response.dto';

export function toAuthResponse(
  user: AuthorizationProfileDto,
  accessToken: string,
  ttl: number,
  expiresAt: Date,
): AuthResponseDto {
  return {
    user,
    access_token: accessToken,
    token_type: 'Bearer',
    expires_in: ttl,
    session_expires_at: expiresAt,
  };
}
