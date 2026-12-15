import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { I18nService } from 'nestjs-i18n';
import { MailService } from '../mail/mail.service.js';
import { AuthRepository } from './auth.repository.js';
import { CreatePasswordDto } from './dto/create-password.dto.js';
import { ForgotPasswordDto } from './dto/forgot-password.dto.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/register.dto.js';
import { ResetPasswordDto } from './dto/reset-password.dto.js';
import { PermissionsService } from './permissions/permissions.service.js';
import { PasswordService } from './services/password.service.js';
import { TokenService } from './services/token.service.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly authRepository: AuthRepository,
    private readonly tokenService: TokenService,
    private readonly passwordService: PasswordService,
    private readonly mailService: MailService,
    private readonly i18n: I18nService,
    private readonly permissionsService: PermissionsService,
  ) {}

  // ------------------------------------------------------------
  // MARK: Register
  // ------------------------------------------------------------
  async register(dto: RegisterDto) {
    const email = dto.email.trim().toLowerCase();

    if (!email.endsWith(process.env.ALLOWED_EMAIL_DOMAIN ?? '@yourparts.com'))
      throw new BadRequestException(this.i18n.t('errors.invalidEmailDomain'));

    const existingUser = await this.authRepository.findUserByEmail(email);
    if (existingUser)
      throw new ConflictException(this.i18n.t('errors.emailAlreadyExists'));

    const department = await this.authRepository.findDepartmentByIdWithHod(
      dto.departmentId,
    );
    if (!department)
      throw new BadRequestException(this.i18n.t('errors.departmentNotFound'));

    const { token, expiresAt } = this.tokenService.generateVerificationToken();

    const user = await this.authRepository.createUserWithVerificationToken({
      name: dto.name.trim(),
      email,
      departmentId: department.id,
      token,
      expiresAt,
    });

    const frontendUrl = (
      process.env.FRONTEND_URL ?? 'http://localhost:5173'
    ).replace(/\/+$/, '');
    const verificationLink = `${frontendUrl}/verify-email?token=${encodeURIComponent(token)}`;

    await this.mailService.sendVerificationEmail(user.email, verificationLink);

    return {
      message: this.i18n.t('messages.registerSuccess'),
      user: {
        id: user.id,
        name: user.name ?? dto.name.trim(),
        email: user.email,
        role: user.role,
        isVerified: user.isVerified,
      },
    };
  }

  // ------------------------------------------------------------
  // MARK: Verify Email
  // ------------------------------------------------------------
  async verifyEmail(token: string) {
    if (!token)
      throw new BadRequestException(
        this.i18n.t('errors.verificationTokenRequired'),
      );

    const record =
      await this.authRepository.findVerificationTokenWithUser(token);

    if (!record || record.usedAt !== null)
      throw new BadRequestException(
        this.i18n.t('errors.invalidVerificationLink'),
      );

    if (record.expiresAt <= new Date())
      throw new BadRequestException(
        this.i18n.t('errors.expiredVerificationLink'),
      );

    if (!record.user.isVerified)
      await this.authRepository.markUserVerified(record.userId);

    return {
      verified: true,
      message: this.i18n.t('messages.verifyEmailSuccess'),
      token: record.token,
    };
  }

  // ------------------------------------------------------------
  // MARK: Create Password
  // ------------------------------------------------------------
  async createPassword(dto: CreatePasswordDto) {
    if (dto.password !== dto.confirmPassword)
      throw new BadRequestException(this.i18n.t('errors.passwordsDoNotMatch'));

    const record = await this.authRepository.findVerificationTokenWithUser(
      dto.token,
    );

    if (!record || record.usedAt !== null)
      throw new BadRequestException(this.i18n.t('errors.invalidOrUsedToken'));

    if (record.expiresAt <= new Date())
      throw new BadRequestException(
        this.i18n.t('errors.expiredVerificationToken'),
      );

    const passwordHash = await this.passwordService.hash(dto.password);

    await this.authRepository.setPasswordAndMarkTokenUsed({
      userId: record.userId,
      tokenId: record.id,
      passwordHash,
      emailVerifiedAt: record.user.emailVerifiedAt ?? new Date(),
      usedAt: new Date(),
    });

    return {
      message: this.i18n.t('messages.createPasswordSuccess'),
    };
  }

  // ------------------------------------------------------------
  // MARK: Login
  // ------------------------------------------------------------
  async login(dto: LoginDto) {
    const email = dto.email.trim().toLowerCase();

    const user = await this.authRepository.findUserByEmailWithDepartment(email);

    if (!user)
      throw new UnauthorizedException(this.i18n.t('errors.invalidCredentials'));

    if (!user.isVerified)
      throw new ForbiddenException(this.i18n.t('errors.emailNotVerified'));

    if (!user.isActive)
      throw new ForbiddenException(this.i18n.t('errors.accountDeactivated'));

    if (!user.password)
      throw new ForbiddenException(this.i18n.t('errors.passwordNotCreated'));

    const isPasswordValid = await this.passwordService.verify(
      dto.password,
      user.password,
    );
    if (!isPasswordValid)
      throw new UnauthorizedException(this.i18n.t('errors.invalidCredentials'));

    const expiresAt = this.tokenService.getSessionExpiresAt();
    const session = await this.authRepository.createSession(user.id, expiresAt);

    const accessToken = await this.tokenService.signAccessToken({
      sub: user.id,
      email: user.email,
      role: user.role,
      jti: session.id,
    });

    const { password: _password, ...safeUser } = user;

    return {
      ...safeUser,
      accessToken,
    };
  }

  // ------------------------------------------------------------
  // MARK: Logout
  // ------------------------------------------------------------
  async logout(sessionId: string) {
    await this.authRepository.revokeSession(sessionId);

    return { message: this.i18n.t('messages.logoutSuccess') };
  }

  // ------------------------------------------------------------
  // MARK: Get Me
  // ------------------------------------------------------------
  async getMe(userId: string) {
    const user = await this.authRepository.findUserProfileById(userId);

    if (!user)
      throw new UnauthorizedException(this.i18n.t('errors.userNotFound'));

    const permissions =
      typeof this.permissionsService.getPermissionsForUser === 'function'
        ? await this.permissionsService.getPermissionsForUser(
            user.id,
            user.role,
          )
        : await this.permissionsService.getPermissionsForRole(user.role);

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      permissions,
      isVerified: user.isVerified,
      isActive: user.isActive,
      department: {
        id: user.department.id,
        name: user.department.name,
      },
      approvingHod: user.department.hod,
    };
  }

  // ------------------------------------------------------------
  // MARK: Forgot Password
  // ------------------------------------------------------------
  async forgotPassword(dto: ForgotPasswordDto) {
    const email = dto.email.trim().toLowerCase();
    const user = await this.authRepository.findUserByEmail(email);

    if (user && user.isActive && user.isVerified) {
      const { token, expiresAt } = this.tokenService.generateVerificationToken();
      await this.authRepository.createPasswordResetToken(user.id, token, expiresAt);

      const frontendUrl = (
        process.env.FRONTEND_URL ?? 'http://localhost:3000'
      ).replace(/\/+$/, '');
      const resetLink = `${frontendUrl}/reset-password?token=${encodeURIComponent(token)}`;
      await this.mailService.sendPasswordResetEmail(user.email, resetLink);
    }

    return {
      message:
        'If an account exists for that email, a password reset link has been sent.',
    };
  }

  // ------------------------------------------------------------
  // MARK: Reset Password
  // ------------------------------------------------------------
  async resetPassword(dto: ResetPasswordDto) {
    if (dto.password !== dto.confirmPassword) {
      throw new BadRequestException(this.i18n.t('errors.passwordsDoNotMatch'));
    }

    const record = await this.authRepository.findPasswordResetTokenWithUser(
      dto.token,
    );

    if (!record || record.usedAt !== null) {
      throw new BadRequestException('Invalid or already used password reset link.');
    }

    if (record.expiresAt <= new Date()) {
      throw new BadRequestException('Password reset link has expired.');
    }

    const passwordHash = await this.passwordService.hash(dto.password);
    await this.authRepository.resetPasswordAndRevokeSessions({
      userId: record.userId,
      tokenId: record.id,
      passwordHash,
      now: new Date(),
    });

    return {
      message: 'Password has been reset successfully. You can now sign in.',
    };
  }
}
