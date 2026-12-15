import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Role } from '@prisma/client';
import { Request } from 'express';
import { I18nContext, I18nService } from 'nestjs-i18n';
import { PrismaService } from '../../prisma/prisma.service.js';
import { AuthenticatedUser } from '../decorators/current-user.decorator.js';

interface JwtPayload {
  sub: string;
  email: string;
  role: Role;
  jti: string;
}

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private readonly jwtService: JwtService,
    private readonly prisma: PrismaService,
    private readonly i18n: I18nService,
  ) {}

  private t(key: string): string {
    return this.i18n.t(key, { lang: I18nContext.current()?.lang });
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context
      .switchToHttp()
      .getRequest<Request & { user?: AuthenticatedUser }>();

    const token = this.extractBearerToken(request);
    if (!token) {
      throw new UnauthorizedException(this.t('errors.tokenRequired'));
    }

    let payload: JwtPayload;
    try {
      payload = await this.jwtService.verifyAsync<JwtPayload>(token, {
        secret: process.env.JWT_SECRET ,
      });
    } catch {
      throw new UnauthorizedException(this.t('errors.invalidOrExpiredToken'));
    }

    if (!payload.jti || !payload.sub) {
      throw new UnauthorizedException(this.t('errors.invalidTokenPayload'));
    }

    const session = await this.prisma.session.findUnique({
      where: { id: payload.jti },
      include: { user: true },
    });

    if (
      !session ||
      session.userId !== payload.sub ||
      session.revokedAt !== null ||
      session.expiresAt <= new Date()
    ) {
      throw new UnauthorizedException(this.t('errors.sessionExpiredOrRevoked'));
    }

    if (!session.user.isVerified) {
      throw new ForbiddenException(this.t('errors.emailNotVerifiedForPortal'));
    }

    if (!session.user.isActive) {
      throw new ForbiddenException(this.t('errors.accountDeactivated'));
    }

    request.user = {
      id: session.user.id,
      email: session.user.email,
      role: session.user.role,
      departmentId: session.user.departmentId,
      sessionId: session.id,
    };

    return true;
  }

  private extractBearerToken(request: Request): string | null {
    const authHeader = request.headers.authorization;
    if (!authHeader) {
      return null;
    }
    const [scheme, token] = authHeader.split(' ');
    if (scheme?.toLowerCase() !== 'bearer' || !token) {
      return null;
    }
    return token;
  }
}
