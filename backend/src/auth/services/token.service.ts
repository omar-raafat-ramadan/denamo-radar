import { Injectable } from '@nestjs/common';
import { JwtService, type JwtSignOptions } from '@nestjs/jwt';
import { Role } from '@prisma/client';
import { randomBytes } from 'node:crypto';

export interface AccessTokenPayload {
  sub: string;
  email: string;
  role: Role;
  jti: string;
}

@Injectable()
export class TokenService {
  constructor(private readonly jwtService: JwtService) {}

  // ------------------------------------------------------------
  // MARK: Generate Verification Token
  // ------------------------------------------------------------
  generateVerificationToken(): { token: string; expiresAt: Date } {
    const token = randomBytes(32).toString('base64url');
    const expiresAt = new Date(
      Date.now() + Number(process.env.VERIFICATION_TOKEN_TTL_MS ?? 24 * 60 * 60 * 1000),
    );
    return { token, expiresAt };
  }

  // ------------------------------------------------------------
  // MARK: Session Expiry
  // ------------------------------------------------------------
  getSessionExpiresAt(): Date {
    return new Date(
      Date.now() + Number(process.env.SESSION_TTL_MS ?? 24 * 60 * 60 * 1000),
    );
  }

  // ------------------------------------------------------------
  // MARK: Sign Access Token
  // ------------------------------------------------------------
  signAccessToken(payload: AccessTokenPayload): Promise<string> {
    return this.jwtService.signAsync(payload, {
      secret: process.env.JWT_SECRET,
      expiresIn: process.env.JWT_EXPIRES_IN as JwtSignOptions['expiresIn'],
    });
  }

  // ------------------------------------------------------------
  // MARK: Verify Access Token
  // ------------------------------------------------------------
  verifyAccessToken(token: string): Promise<AccessTokenPayload> {
    return this.jwtService.verifyAsync<AccessTokenPayload>(token, {
      secret: process.env.JWT_SECRET,
    });
  }
}
