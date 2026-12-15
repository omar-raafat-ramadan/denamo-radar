import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Request } from 'express';
import { I18nService } from 'nestjs-i18n';
import { AuthRepository } from '../auth.repository.js';
import { AuthenticatedUser } from '../decorators/current-user.decorator.js';
import {
  AccessTokenPayload,
  TokenService,
} from '../services/token.service.js';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private readonly tokenService: TokenService,
    private readonly authRepository: AuthRepository,
    private readonly i18n: I18nService,
  ) {}

  // ------------------------------------------------------------
  // MARK: Authenticate Request
  // ------------------------------------------------------------
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context
      .switchToHttp()
      .getRequest<Request & { user?: AuthenticatedUser }>();

    const token = this.extractBearerToken(request);
    if (!token)
      throw new UnauthorizedException(this.i18n.t('errors.tokenRequired'));

    let payload: AccessTokenPayload;
    try {
      payload = await this.tokenService.verifyAccessToken(token);
    } catch {
      throw new UnauthorizedException(
        this.i18n.t('errors.invalidOrExpiredToken'),
      );
    }

    if (!payload.jti || !payload.sub)
      throw new UnauthorizedException(
        this.i18n.t('errors.invalidTokenPayload'),
      );

    const session = await this.authRepository.findSessionByIdWithUser(
      payload.jti,
    );

    if (
      !session ||
      session.userId !== payload.sub ||
      session.revokedAt !== null ||
      session.expiresAt <= new Date()
    )
      throw new UnauthorizedException(
        this.i18n.t('errors.sessionExpiredOrRevoked'),
      );

    if (!session.user.isVerified)
      throw new ForbiddenException(
        this.i18n.t('errors.emailNotVerifiedForPortal'),
      );

    if (!session.user.isActive)
      throw new ForbiddenException(this.i18n.t('errors.accountDeactivated'));

    request.user = {
      id: session.user.id,
      email: session.user.email,
      role: session.user.role,
      departmentId: session.user.departmentId,
      sessionId: session.id,
    };

    return true;
  }

  // ------------------------------------------------------------
  // MARK: Extract Bearer Token
  // ------------------------------------------------------------
  private extractBearerToken(request: Request): string | null {
    const authHeader = request.headers.authorization;
    if (!authHeader) return null;
    const [scheme, token] = authHeader.split(' ');
    if (scheme?.toLowerCase() !== 'bearer' || !token) return null;
    return token;
  }
}
