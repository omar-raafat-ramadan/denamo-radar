import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { I18nContext, I18nService } from 'nestjs-i18n';
import { randomBytes } from 'node:crypto';
import { MailService } from '../mail/mail.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreatePasswordDto } from './dto/create-password.dto.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/register.dto.js';
import { getPermissionsForRole } from './permissions/permissions.constants.js';
import { hashPassword, verifyPassword } from './utils/password.util.js';
import {
  ALLOWED_EMAIL_DOMAIN,
  DEFAULT_FRONTEND_URL,
  JWT_EXPIRES_IN,
  SESSION_TTL_MS,
  VERIFICATION_TOKEN_TTL_MS,
} from './auth.constants.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly mailService: MailService,
    private readonly i18n: I18nService,
  ) {}

  private t(key: string): string {
    return this.i18n.t(key, { lang: I18nContext.current()?.lang });
  }

  // ------------------------------------------------------------
  // MARK: Get Departments
  // ------------------------------------------------------------
  async getDepartments() {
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
  // MARK: Register
  // ------------------------------------------------------------
  async register(dto: RegisterDto) {
    const email = dto.email.trim().toLowerCase();

    if (!email.endsWith(ALLOWED_EMAIL_DOMAIN)) {
      throw new BadRequestException(this.t('errors.invalidEmailDomain'));
    }

    const existingUser = await this.prisma.user.findUnique({
      where: { email },
    });
    if (existingUser) {
      throw new ConflictException(this.t('errors.emailAlreadyExists'));
    }

    const department = await this.prisma.department.findUnique({
      where: { id: dto.departmentId },
      include: {
        hod: {
          select: {
            id: true,
            email: true,
          },
        },
      },
    });
    if (!department) {
      throw new BadRequestException(this.t('errors.departmentNotFound'));
    }

    const token = randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + VERIFICATION_TOKEN_TTL_MS);

    const user = await this.prisma.user.create({
      data: {
        email,
        departmentId: department.id,
        isVerified: false,
        verificationTokens: {
          create: {
            token,
            expiresAt,
          },
        },
      },
      select: {
        id: true,
        email: true,
        role: true,
        isVerified: true,
        departmentId: true,
        createdAt: true,
      },
    });

    const frontendUrl = process.env.FRONTEND_URL ?? DEFAULT_FRONTEND_URL;
    const verificationLink = `${frontendUrl}/verify-email?token=${token}`;
    await this.mailService.sendVerificationEmail(user.email, verificationLink);

    return {
      message: this.t('messages.registerSuccess'),
      user,
      department: {
        id: department.id,
        name: department.name,
      },
      approvingHod: department.hod,
    };
  }

  // ------------------------------------------------------------
  // MARK: Verify Email
  // ------------------------------------------------------------
  async verifyEmail(token: string) {
    if (!token) {
      throw new BadRequestException(this.t('errors.verificationTokenRequired'));
    }

    const record = await this.prisma.verificationToken.findUnique({
      where: { token },
      include: { user: true },
    });

    if (!record || record.usedAt !== null) {
      throw new BadRequestException(this.t('errors.invalidVerificationLink'));
    }

    if (record.expiresAt <= new Date()) {
      throw new BadRequestException(this.t('errors.expiredVerificationLink'));
    }

    if (!record.user.isVerified) {
      await this.prisma.user.update({
        where: { id: record.userId },
        data: {
          isVerified: true,
          emailVerifiedAt: new Date(),
        },
      });
    }

    const frontendUrl = process.env.FRONTEND_URL ?? DEFAULT_FRONTEND_URL;
    return {
      verified: true,
      message: this.t('messages.verifyEmailSuccess'),
      token: record.token,
      redirectUrl: `${frontendUrl}/create-password?token=${record.token}`,
    };
  }

  // ------------------------------------------------------------
  // MARK: Create Password
  // ------------------------------------------------------------
  async createPassword(dto: CreatePasswordDto) {
    if (dto.password !== dto.confirmPassword) {
      throw new BadRequestException(this.t('errors.passwordsDoNotMatch'));
    }

    const record = await this.prisma.verificationToken.findUnique({
      where: { token: dto.token },
      include: { user: true },
    });

    if (!record || record.usedAt !== null) {
      throw new BadRequestException(this.t('errors.invalidOrUsedToken'));
    }

    if (record.expiresAt <= new Date()) {
      throw new BadRequestException(this.t('errors.expiredVerificationToken'));
    }

    const passwordHash = await hashPassword(dto.password);
    const now = new Date();

    await this.prisma.$transaction([
      this.prisma.user.update({
        where: { id: record.userId },
        data: {
          password: passwordHash,
          isVerified: true,
          emailVerifiedAt: record.user.emailVerifiedAt ?? now,
        },
      }),
      this.prisma.verificationToken.update({
        where: { id: record.id },
        data: { usedAt: now },
      }),
    ]);

    const frontendUrl = process.env.FRONTEND_URL ?? DEFAULT_FRONTEND_URL;
    return {
      message: this.t('messages.createPasswordSuccess'),
      redirectUrl: `${frontendUrl}/login`,
    };
  }

  // ------------------------------------------------------------
  // MARK: Login
  // ------------------------------------------------------------
  async login(dto: LoginDto) {
    const email = dto.email.trim().toLowerCase();

    const user = await this.prisma.user.findUnique({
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

    if (!user) {
      throw new UnauthorizedException(this.t('errors.invalidCredentials'));
    }

    if (!user.isVerified) {
      throw new ForbiddenException(this.t('errors.emailNotVerified'));
    }

    if (!user.isActive) {
      throw new ForbiddenException(this.t('errors.accountDeactivated'));
    }

    if (!user.password) {
      throw new ForbiddenException(this.t('errors.passwordNotCreated'));
    }

    const isPasswordValid = await verifyPassword(dto.password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException(this.t('errors.invalidCredentials'));
    }

    const expiresAt = new Date(Date.now() + SESSION_TTL_MS);
    const session = await this.prisma.session.create({
      data: {
        userId: user.id,
        expiresAt,
      },
    });

    const accessToken = await this.jwtService.signAsync(
      {
        sub: user.id,
        email: user.email,
        role: user.role,
        jti: session.id,
      },
      {
        secret: process.env.JWT_SECRET ,
        expiresIn: JWT_EXPIRES_IN,
      },
    );

    return {
      accessToken,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        permissions: getPermissionsForRole(user.role),
        isVerified: user.isVerified,
        isActive: user.isActive,
        department: {
          id: user.department.id,
          name: user.department.name,
        },
        approvingHod: user.department.hod,
      },
    };
  }

  // ------------------------------------------------------------
  // MARK: Logout
  // ------------------------------------------------------------
  async logout(sessionId: string) {
    await this.prisma.session.updateMany({
      where: {
        id: sessionId,
        revokedAt: null,
      },
      data: {
        revokedAt: new Date(),
      },
    });

    const frontendUrl = process.env.FRONTEND_URL ?? DEFAULT_FRONTEND_URL;
    return {
      message: this.t('messages.logoutSuccess'),
      redirectUrl: `${frontendUrl}/login`,
    };
  }

  // ------------------------------------------------------------
  // MARK: Get Me
  // ------------------------------------------------------------
  async getMe(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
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

    if (!user) {
      throw new UnauthorizedException(this.t('errors.userNotFound'));
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      permissions: getPermissionsForRole(user.role),
      isVerified: user.isVerified,
      isActive: user.isActive,
      department: {
        id: user.department.id,
        name: user.department.name,
      },
      approvingHod: user.department.hod,
    };
  }
}
