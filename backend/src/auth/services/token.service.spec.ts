import { Role } from '@prisma/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AccessTokenPayload, TokenService } from './token.service.js';

describe('TokenService', () => {
  const originalEnv = { ...process.env };
  let jwtService: {
    signAsync: ReturnType<typeof vi.fn>;
    verifyAsync: ReturnType<typeof vi.fn>;
  };
  let service: TokenService;

  beforeEach(() => {
    process.env = {
      ...originalEnv,
      JWT_SECRET: 'test-secret',
      JWT_EXPIRES_IN: '1d',
    };
    jwtService = {
      signAsync: vi.fn().mockResolvedValue('signed-jwt-token'),
      verifyAsync: vi.fn(),
    };
    service = new TokenService(jwtService as never);
  });

  afterEach(() => {
    process.env = { ...originalEnv };
  });

  // ------------------------------------------------------------
  // MARK: Verification Token & Session Expiry
  // ------------------------------------------------------------
  it('generates a random base64 verification token with future expiry', () => {
    const first = service.generateVerificationToken();
    const second = service.generateVerificationToken();

    expect(first.token).toBeTruthy();
    expect(first.token).not.toBe(second.token);
    expect(first.expiresAt.getTime()).toBeGreaterThan(Date.now());
  });

  it('respects VERIFICATION_TOKEN_TTL_MS when set', () => {
    process.env.VERIFICATION_TOKEN_TTL_MS = '60000';
    const before = Date.now();
    const { expiresAt } = service.generateVerificationToken();

    expect(expiresAt.getTime()).toBeGreaterThanOrEqual(before + 59_000);
    expect(expiresAt.getTime()).toBeLessThanOrEqual(before + 65_000);
  });

  it('returns session expiry based on SESSION_TTL_MS', () => {
    process.env.SESSION_TTL_MS = '120000';
    const before = Date.now();
    const expiresAt = service.getSessionExpiresAt();

    expect(expiresAt.getTime()).toBeGreaterThanOrEqual(before + 119_000);
    expect(expiresAt.getTime()).toBeLessThanOrEqual(before + 125_000);
  });

  // ------------------------------------------------------------
  // MARK: Sign & Verify Access Token
  // ------------------------------------------------------------
  it('signs an access token with configured secret and expiry', async () => {
    const payload: AccessTokenPayload = {
      sub: 'user-1',
      email: 'emp@yourparts.com',
      role: Role.REQUESTER,
      jti: 'sess-1',
    };

    const token = await service.signAccessToken(payload);

    expect(token).toBe('signed-jwt-token');
    expect(jwtService.signAsync).toHaveBeenCalledWith(payload, {
      secret: 'test-secret',
      expiresIn: '1d',
    });
  });

  it('verifies an access token using configured secret', async () => {
    const expected: AccessTokenPayload = {
      sub: 'user-1',
      email: 'emp@yourparts.com',
      role: Role.ADMIN,
      jti: 'sess-1',
    };
    jwtService.verifyAsync.mockResolvedValue(expected);

    const payload = await service.verifyAccessToken('raw-token');

    expect(payload).toEqual(expected);
    expect(jwtService.verifyAsync).toHaveBeenCalledWith('raw-token', {
      secret: 'test-secret',
    });
  });
});
