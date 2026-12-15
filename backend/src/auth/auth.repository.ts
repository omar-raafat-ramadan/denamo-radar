import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class AuthRepository {
  constructor(private readonly prisma: PrismaService) {}

  // ------------------------------------------------------------
  // MARK: Departments
  // ------------------------------------------------------------
  findDepartments() {
    return this.prisma.department.findMany({
      orderBy: { name: 'asc' },
      select: {
        id: true,
        name: true,
        hod: {
          select: {
            id: true,
            email: true,
          },
        },
      },
    });
  }

  // ------------------------------------------------------------
  // MARK: Find Department by ID with HOD
  // ------------------------------------------------------------
  findDepartmentByIdWithHod(id: string) {
    return this.prisma.department.findUnique({
      where: { id },
      include: {
        hod: {
          select: {
            id: true,
            email: true,
          },
        },
      },
    });
  }

  // ------------------------------------------------------------
  // MARK: Users
  // ------------------------------------------------------------
  findUserByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }

  // ------------------------------------------------------------
  // MARK: Find User by Email with Department
  // ------------------------------------------------------------
  findUserByEmailWithDepartment(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
      include: {
        department: {
          select: {
            id: true,
            name: true,
            hod: {
              select: {
                id: true,
                email: true,
              },
            },
          },
        },
      },
    });
  }

  findUserProfileById(id: string) {
    return this.prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        isVerified: true,
        isActive: true,
        department: {
          select: {
            id: true,
            name: true,
            hod: {
              select: {
                id: true,
                email: true,
              },
            },
          },
        },
      },
    });
  }

  createUserWithVerificationToken(data: {
    name?: string;
    email: string;
    departmentId: string;
    token: string;
    expiresAt: Date;
  }) {
    return this.prisma.user.create({
      data: {
        ...(data.name ? { name: data.name } : {}),
        email: data.email,
        departmentId: data.departmentId,
        isVerified: false,
        verificationTokens: {
          create: {
            token: data.token,
            expiresAt: data.expiresAt,
          },
        },
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        isVerified: true,
        departmentId: true,
        createdAt: true,
      },
    });
  }

  markUserVerified(userId: string) {
    return this.prisma.user.update({
      where: { id: userId },
      data: {
        isVerified: true,
        emailVerifiedAt: new Date(),
      },
    });
  }

  // ------------------------------------------------------------
  // MARK: Verification Tokens
  // ------------------------------------------------------------
  findVerificationTokenWithUser(token: string) {
    return this.prisma.verificationToken.findUnique({
      where: { token },
      include: { user: true },
    });
  }

  setPasswordAndMarkTokenUsed(params: {
    userId: string;
    tokenId: string;
    passwordHash: string;
    emailVerifiedAt: Date;
    usedAt: Date;
  }) {
    return this.prisma.$transaction([
      this.prisma.user.update({
        where: { id: params.userId },
        data: {
          password: params.passwordHash,
          isVerified: true,
          emailVerifiedAt: params.emailVerifiedAt,
        },
      }),
      this.prisma.verificationToken.update({
        where: { id: params.tokenId },
        data: { usedAt: params.usedAt },
      }),
    ]);
  }

  // ------------------------------------------------------------
  // MARK: Sessions
  // ------------------------------------------------------------
  createSession(userId: string, expiresAt: Date) {
    return this.prisma.session.create({
      data: {
        userId,
        expiresAt,
      },
    });
  }

  revokeSession(sessionId: string) {
    return this.prisma.session.updateMany({
      where: {
        id: sessionId,
        revokedAt: null,
      },
      data: {
        revokedAt: new Date(),
      },
    });
  }

  findSessionByIdWithUser(sessionId: string) {
    return this.prisma.session.findUnique({
      where: { id: sessionId },
      include: { user: true },
    });
  }

  // ------------------------------------------------------------
  // MARK: Password Reset Tokens
  // ------------------------------------------------------------
  createPasswordResetToken(userId: string, token: string, expiresAt: Date) {
    return this.prisma.passwordResetToken.create({
      data: { userId, token, expiresAt },
    });
  }

  findPasswordResetTokenWithUser(token: string) {
    return this.prisma.passwordResetToken.findUnique({
      where: { token },
      include: { user: true },
    });
  }

  resetPasswordAndRevokeSessions(params: {
    userId: string;
    tokenId: string;
    passwordHash: string;
    now: Date;
  }) {
    return this.prisma.$transaction([
      this.prisma.user.update({
        where: { id: params.userId },
        data: { password: params.passwordHash },
      }),
      this.prisma.passwordResetToken.update({
        where: { id: params.tokenId },
        data: { usedAt: params.now },
      }),
      this.prisma.session.updateMany({
        where: { userId: params.userId, revokedAt: null },
        data: { revokedAt: params.now },
      }),
    ]);
  }
}
