import {
  CanActivate,
  ExecutionContext,
  Injectable,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { Request } from 'express';
import { UnAuthorizedException } from '../../common/exceptions/unauthorized.exception.js';
import { AuthErrorType } from './type/auth-error.type.js';

export interface JwtPayload {
  sub: number; // member_id
  role: string;
}

export type AuthenticatedRequest = Request & { user: JwtPayload };

/**
 * 요청이 들어올 때마다 실행되는 Guard. JWT 토큰을 검증
 * 유효하면 req.user에 payload를 넣어준다.
 * @UseGuards(JwtAuthGuard)
 */
@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly jwtService: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();

    // Authorization: Bearer <token>
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    if (type !== 'Bearer' || !token) {
      throw new UnAuthorizedException(AuthErrorType.INVALID_TOKEN);
    }

    try {
      request.user = await this.jwtService.verifyAsync<JwtPayload>(token);
    } catch {
      throw new UnAuthorizedException(AuthErrorType.INVALID_TOKEN);
    }
    return true;
  }
}
