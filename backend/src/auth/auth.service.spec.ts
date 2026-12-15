import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import { AuthService } from './auth.service.js';
import { hashPassword } from './utils/password.util.js';

describe('AuthService (Epic 01 — Authentication)', () => {
  let service: AuthService;
  let prisma: {
    user: {
      findUnique: ReturnType<typeof vi.fn>;
      create: ReturnType<typeof vi.fn>;
      update: ReturnType<typeof vi.fn>;
    };
    department: {
      findUnique: ReturnType<typeof vi.fn>;
      findMany: ReturnType<typeof vi.fn>;
    };
    verificationToken: {
      findUnique: ReturnType<typeof vi.fn>;
      update: ReturnType<typeof vi.fn>;
    };
    session: {
      create: ReturnType<typeof vi.fn>;
      updateMany: ReturnType<typeof vi.fn>;
    };
    $transaction: ReturnType<typeof vi.fn>;
  };
  let jwtService: { signAsync: ReturnType<typeof vi.fn> };
  let mailService: { sendVerificationEmail: ReturnType<typeof vi.fn> };

  beforeEach(() => {
    prisma = {
      user: {
        findUnique: vi.fn(),
        create: vi.fn(),
        update: vi.fn(),
      },
      department: {
        findUnique: vi.fn(),
        findMany: vi.fn(),
      },
      verificationToken: {
        findUnique: vi.fn(),
        update: vi.fn(),
      },
      session: {
        create: vi.fn(),
        updateMany: vi.fn(),
      },
      $transaction: vi.fn(async (ops: Promise<unknown>[]) => Promise.all(ops)),
    };
    jwtService = {
      signAsync: vi.fn().mockResolvedValue('signed-jwt-token'),
    };
    mailService = {
      sendVerificationEmail: vi.fn().mockResolvedValue(undefined),
    };

    service = new AuthService(
      prisma as never,
      jwtService as unknown as JwtService,
      mailService as never,
      { t: vi.fn((key: string) => key) } as never,
    );
  });

  describe('US-001: register', () => {
    it('rejects non-@yourparts.com email addresses', async () => {
      await expect(
        service.register({
          email: 'user@gmail.com',
          departmentId: '123e4567-e89b-12d3-a456-426614174000',
        }),
      ).rejects.toThrow(BadRequestException);
    });

    it('prevents duplicate email registration', async () => {
      prisma.user.findUnique.mockResolvedValue({ id: 'u1' });

      await expect(
        service.register({
          email: 'employee@yourparts.com',
          departmentId: '123e4567-e89b-12d3-a456-426614174000',
        }),
      ).rejects.toThrow(ConflictException);
    });

    it('registers user, sends verification email, and returns approving HOD', async () => {
      prisma.user.findUnique.mockResolvedValue(null);
      prisma.department.findUnique.mockResolvedValue({
        id: 'dept-1',
        name: 'Engineering',
        hod: { id: 'hod-1', email: 'hod@yourparts.com' },
      });
      prisma.user.create.mockResolvedValue({
        id: 'user-1',
        email: 'employee@yourparts.com',
        role: 'EMPLOYEE',
        isVerified: false,
        departmentId: 'dept-1',
        createdAt: new Date(),
      });

      const result = await service.register({
        email: 'Employee@YourParts.com',
        departmentId: 'dept-1',
      });

      expect(result.user.email).toBe('employee@yourparts.com');
      expect(result.approvingHod).toEqual({
        id: 'hod-1',
        email: 'hod@yourparts.com',
      });
      expect(mailService.sendVerificationEmail).toHaveBeenCalledOnce();
    });
  });

  describe('US-002: verifyEmail', () => {
    it('rejects expired verification tokens', async () => {
      prisma.verificationToken.findUnique.mockResolvedValue({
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
      prisma.verificationToken.findUnique.mockResolvedValue({
        id: 'vt-1',
        token: 'valid-token',
        userId: 'user-1',
        usedAt: null,
        expiresAt: new Date(Date.now() + 60_000),
        user: { id: 'user-1', isVerified: false },
      });
      prisma.user.update.mockResolvedValue({});

      const result = await service.verifyEmail('valid-token');

      expect(prisma.user.update).toHaveBeenCalledOnce();
      expect(result.verified).toBe(true);
      expect(result.redirectUrl).toContain('/create-password?token=valid-token');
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
      prisma.verificationToken.findUnique.mockResolvedValue({
        id: 'vt-1',
        token: 'valid-token',
        userId: 'user-1',
        usedAt: null,
        expiresAt: new Date(Date.now() + 60_000),
        user: { id: 'user-1', emailVerifiedAt: new Date() },
      });
      prisma.user.update.mockResolvedValue({});
      prisma.verificationToken.update.mockResolvedValue({});

      const result = await service.createPassword({
        token: 'valid-token',
        password: 'StrongP@ss1',
        confirmPassword: 'StrongP@ss1',
      });

      expect(prisma.$transaction).toHaveBeenCalledOnce();
      expect(result.redirectUrl).toContain('/login');
    });
  });

  describe('US-004: login', () => {
    it('blocks unverified users from logging in', async () => {
      prisma.user.findUnique.mockResolvedValue({
        id: 'user-1',
        email: 'employee@yourparts.com',
        password: await hashPassword('StrongP@ss1'),
        role: 'EMPLOYEE',
        isVerified: false,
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
      prisma.user.findUnique.mockResolvedValue({
        id: 'user-1',
        email: 'employee@yourparts.com',
        password: await hashPassword('StrongP@ss1'),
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
      prisma.user.findUnique.mockResolvedValue({
        id: 'user-1',
        email: 'employee@yourparts.com',
        password: await hashPassword('StrongP@ss1'),
        role: 'REQUESTER',
        isVerified: true,
        isActive: true,
        department: {
          id: 'dept-1',
          name: 'Engineering',
          hod: { id: 'hod-1', email: 'hod@yourparts.com' },
        },
      });
      prisma.session.create.mockResolvedValue({ id: 'session-1' });

      const result = await service.login({
        email: 'employee@yourparts.com',
        password: 'StrongP@ss1',
      });

      expect(result.accessToken).toBe('signed-jwt-token');
      expect(result.user.email).toBe('employee@yourparts.com');
      expect(prisma.session.create).toHaveBeenCalledOnce();
    });
  });

  describe('US-005: logout', () => {
    it('revokes the active session', async () => {
      prisma.session.updateMany.mockResolvedValue({ count: 1 });

      const result = await service.logout('session-1');

      expect(prisma.session.updateMany).toHaveBeenCalledWith({
        where: { id: 'session-1', revokedAt: null },
        data: { revokedAt: expect.any(Date) },
      });
      expect(result.redirectUrl).toContain('/login');
    });
  });
});
