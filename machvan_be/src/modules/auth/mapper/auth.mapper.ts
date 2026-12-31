import { Role } from '../../../common/authorization/authorization';
import { User } from '../../users/entities/user.entity';
import { AuthResponseDto } from '../dto/response/auth-response.dto';

export function toAuthResponse(
  user: User,
  accessToken: string,
  ttl: number,
  expiresAt: Date,
): AuthResponseDto {
  return {
    user: { id: user.id, email: user.email, role: user.role ?? Role.EDITOR },
    access_token: accessToken,
    token_type: 'Bearer',
    expires_in: ttl,
    session_expires_at: expiresAt,
  };
}
