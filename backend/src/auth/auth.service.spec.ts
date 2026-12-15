import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  UnauthorizedException,
} from '@nestjs/common';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AuthService } from './auth.service.js';
import { PasswordService } from './services/password.service.js';

describe('AuthService (Epic 01 — Authentication)', () => {
  let service: AuthService;
  let authRepository: {
    findDepartments: ReturnType<typeof vi.fn>;
    findDepartmentByIdWithHod: ReturnType<typeof vi.fn>;
    findUserByEmail: ReturnType<typeof vi.fn>;
    findUserByEmailWithDepartment: ReturnType<typeof vi.fn>;
    findUserProfileById: ReturnType<typeof vi.fn>;
    createUserWithVerificationToken: ReturnType<typeof vi.fn>;
    markUserVerified: ReturnType<typeof vi.fn>;
    findVerificationTokenWithUser: ReturnType<typeof vi.fn>;
    setPasswordAndMarkTokenUsed: ReturnType<typeof vi.fn>;
    createSession: ReturnType<typeof vi.fn>;
    revokeSession: ReturnType<typeof vi.fn>;
  };
  let tokenService: {
    generateVerificationToken: ReturnType<typeof vi.fn>;
    getSessionExpiresAt: ReturnType<typeof vi.fn>;
    signAccessToken: ReturnType<typeof vi.fn>;
    verifyAccessToken: ReturnType<typeof vi.fn>;
  };
  let passwordService: PasswordService;
  let mailService: { sendVerificationEmail: ReturnType<typeof vi.fn> };

  beforeEach(() => {
    authRepository = {
      findDepartments: vi.fn(),
      findDepartmentByIdWithHod: vi.fn(),
      findUserByEmail: vi.fn(),
      findUserByEmailWithDepartment: vi.fn(),
      findUserProfileById: vi.fn(),
      createUserWithVerificationToken: vi.fn(),
      markUserVerified: vi.fn(),
      findVerificationTokenWithUser: vi.fn(),
      setPasswordAndMarkTokenUsed: vi.fn(),
      createSession: vi.fn(),
      revokeSession: vi.fn(),
    };
    tokenService = {
      generateVerificationToken: vi.fn().mockReturnValue({
        token: 'generated-verification-token',
        expiresAt: new Date(Date.now() + 60_000),
      }),
      getSessionExpiresAt: vi
        .fn()
        .mockReturnValue(new Date(Date.now() + 60_000)),
      signAccessToken: vi.fn().mockResolvedValue('signed-jwt-token'),
      verifyAccessToken: vi.fn(),
    };
    passwordService = new PasswordService();
    mailService = {
      sendVerificationEmail: vi.fn().mockResolvedValue(undefined),
    };

    service = new AuthService(
      authRepository as never,
      tokenService as never,
      passwordService,
      mailService as never,
      { t: vi.fn((key: string) => key) } as never,
      { getPermissionsForRole: vi.fn().mockResolvedValue([]) } as never,
    );
  });

  describe('US-001: register', () => {
    it('rejects non-@yourparts.com email addresses', async () => {
      await expect(
        service.register({
          name: 'Test User',
          email: 'user@gmail.com',
          departmentId: '123e4567-e89b-12d3-a456-426614174000',
        }),
      ).rejects.toThrow(BadRequestException);
    });

    it('prevents duplicate email registration', async () => {
      authRepository.findUserByEmail.mockResolvedValue({ id: 'u1' });

      await expect(
        service.register({
          name: 'Test User',
          email: 'employee@yourparts.com',
          departmentId: '123e4567-e89b-12d3-a456-426614174000',
        }),
      ).rejects.toThrow(ConflictException);
    });

    it('registers user and sends verification email', async () => {
      authRepository.findUserByEmail.mockResolvedValue(null);
      authRepository.findDepartmentByIdWithHod.mockResolvedValue({
        id: 'dept-1',
        name: 'Engineering',
        hod: { id: 'hod-1', email: 'hod@yourparts.com' },
      });
      authRepository.createUserWithVerificationToken.mockResolvedValue({
        id: 'user-1',
        email: 'employee@yourparts.com',
        role: 'REQUESTER',
        isVerified: false,
        departmentId: 'dept-1',
        createdAt: new Date(),
      });

      const result = await service.register({
        name: 'Employee',
        email: 'Employee@YourParts.com',
        departmentId: 'dept-1',
      });

      expect(result.user.email).toBe('employee@yourparts.com');
      expect(
        authRepository.createUserWithVerificationToken,
      ).toHaveBeenCalledWith(
        expect.objectContaining({
          name: 'Employee',
          email: 'employee@yourparts.com',
          departmentId: 'dept-1',
        }),
      );
      expect(tokenService.generateVerificationToken).toHaveBeenCalledOnce();
      expect(mailService.sendVerificationEmail).toHaveBeenCalledWith(
        'employee@yourparts.com',
        `${(process.env.FRONTEND_URL ?? 'http://localhost:5173').replace(/\/+$/, '')}/verify-email?token=generated-verification-token`,
      );
    });
  });

  describe('US-002: verifyEmail', () => {
    it('rejects expired verification tokens', async () => {
      authRepository.findVerificationTokenWithUser.mockResolvedValue({
        id: 'vt-1',
        token: 'expired-token',
        userId: 'user-1',
        usedAt: null,
        expiresAt: new Date(Date.now() - 1000),
        user: { id: 'user-1', isVerified: false },
      });

      await expect(service.verifyEmail('expired-token')).rejects.toThrow(
        BadRequestException,
      );
    });

    it('marks user verified and returns create-password redirectUrl', async () => {
      authRepository.findVerificationTokenWithUser.mockResolvedValue({
        id: 'vt-1',
        token: 'valid-token',
        userId: 'user-1',
        usedAt: null,
        expiresAt: new Date(Date.now() + 60_000),
        user: { id: 'user-1', isVerified: false },
      });
      authRepository.markUserVerified.mockResolvedValue({});

      const result = await service.verifyEmail('valid-token');

      expect(authRepository.markUserVerified).toHaveBeenCalledWith('user-1');
      expect(result.verified).toBe(true);
    });
  });

  describe('US-003: createPassword', () => {
    it('rejects mismatched password and confirmation', async () => {
      await expect(
        service.createPassword({
          token: 'valid-token',
          password: 'StrongP@ss1',
          confirmPassword: 'DifferentP@ss1',
        }),
      ).rejects.toThrow(BadRequestException);
    });

    it('stores hashed password and marks token used', async () => {
      authRepository.findVerificationTokenWithUser.mockResolvedValue({
        id: 'vt-1',
        token: 'valid-token',
        userId: 'user-1',
        usedAt: null,
        expiresAt: new Date(Date.now() + 60_000),
        user: { id: 'user-1', emailVerifiedAt: new Date() },
      });
      authRepository.setPasswordAndMarkTokenUsed.mockResolvedValue([]);

      await service.createPassword({
        token: 'valid-token',
        password: 'StrongP@ss1',
        confirmPassword: 'StrongP@ss1',
      });

      expect(authRepository.setPasswordAndMarkTokenUsed).toHaveBeenCalledOnce();
    });
  });

  describe('US-004: login', () => {
    it('blocks unverified users from logging in', async () => {
      authRepository.findUserByEmailWithDepartment.mockResolvedValue({
        id: 'user-1',
        email: 'employee@yourparts.com',
        password: await passwordService.hash('StrongP@ss1'),
        role: 'REQUESTER',
        isVerified: false,
        isActive: true,
        department: { id: 'dept-1', name: 'Engineering', hod: null },
      });

      await expect(
        service.login({
          email: 'employee@yourparts.com',
          password: 'StrongP@ss1',
        }),
      ).rejects.toThrow(ForbiddenException);
    });

    it('rejects invalid password', async () => {
      authRepository.findUserByEmailWithDepartment.mockResolvedValue({
        id: 'user-1',
        email: 'employee@yourparts.com',
        password: await passwordService.hash('StrongP@ss1'),
        role: 'REQUESTER',
        isVerified: true,
        isActive: true,
        department: { id: 'dept-1', name: 'Engineering', hod: null },
      });

      await expect(
        service.login({
          email: 'employee@yourparts.com',
          password: 'WrongPassword1!',
        }),
      ).rejects.toThrow(UnauthorizedException);
    });

    it('creates session and returns accessToken for valid credentials', async () => {
      authRepository.findUserByEmailWithDepartment.mockResolvedValue({
        id: 'user-1',
        email: 'employee@yourparts.com',
        password: await passwordService.hash('StrongP@ss1'),
        role: 'REQUESTER',
        isVerified: true,
        isActive: true,
        department: {
          id: 'dept-1',
          name: 'Engineering',
          hod: { id: 'hod-1', email: 'hod@yourparts.com' },
        },
      });
      authRepository.createSession.mockResolvedValue({ id: 'session-1' });

      const result = await service.login({
        email: 'employee@yourparts.com',
        password: 'StrongP@ss1',
      });

      expect(result.accessToken).toBe('signed-jwt-token');
      expect(result.email).toBe('employee@yourparts.com');
      expect(authRepository.createSession).toHaveBeenCalledOnce();
    });
  });

  describe('US-005: logout', () => {
    it('revokes the active session', async () => {
      authRepository.revokeSession.mockResolvedValue({ count: 1 });

      const result = await service.logout('session-1');

      expect(authRepository.revokeSession).toHaveBeenCalledWith('session-1');
      expect(result.message).toBe('messages.logoutSuccess');
    });
  });
});
