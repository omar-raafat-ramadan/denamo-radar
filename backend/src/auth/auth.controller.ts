import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { AuthService } from './auth.service.js';
import { CurrentUser } from './decorators/current-user.decorator.js';
import type { AuthenticatedUser } from './decorators/current-user.decorator.js';
import { CreatePasswordDto } from './dto/create-password.dto.js';
import { ForgotPasswordDto } from './dto/forgot-password.dto.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/register.dto.js';
import { ResetPasswordDto } from './dto/reset-password.dto.js';
import { JwtAuthGuard } from './guards/jwt-auth.guard.js';

@ApiTags('Authentication')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  // ------------------------------------------------------------
  // MARK: Register
  // ------------------------------------------------------------
  @Post('register')
  @ApiOperation({
    summary: 'Register employee using email and department',
  })
  @ApiResponse({
    status: 201,
    description:
      'User registered and verification email sent',
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid email domain or department',
  })
  @ApiResponse({
    status: 409,
    description: 'Email is already registered',
  })
  register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  // ------------------------------------------------------------
  // MARK: Verify Email
  // ------------------------------------------------------------
  @Get('verify-email')
  @ApiOperation({ summary: 'Verify employee email address' })
  @ApiQuery({ name: 'token', required: true, description: 'Verification token' })
  @ApiResponse({
    status: 200,
    description: 'Email verified; returns redirect URL to create password page',
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid or expired verification link',
  })
  verifyEmail(@Query('token') token: string) {
    return this.authService.verifyEmail(token);
  }

  // ------------------------------------------------------------
  // MARK: Create Password
  // ------------------------------------------------------------
  @Post('create-password')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Create account password after verification' })
  @ApiResponse({
    status: 200,
    description: 'Password created; returns redirect URL to login page',
  })
  @ApiResponse({
    status: 400,
    description: 'Password policy violation, mismatch, or invalid token',
  })
  createPassword(@Body() dto: CreatePasswordDto) {
    return this.authService.createPassword(dto);
  }

  // ------------------------------------------------------------
  // MARK: Login
  // ------------------------------------------------------------
  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Log in with email and password' })
  @ApiResponse({ status: 200, description: 'Login successful; returns JWT' })
  @ApiResponse({ status: 401, description: 'Invalid credentials' })
  @ApiResponse({ status: 403, description: 'Account is not verified' })
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }

  // ------------------------------------------------------------
  // MARK: Logout
  // ------------------------------------------------------------
  @Post('logout')
  @HttpCode(HttpStatus.OK)
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Log out and terminate current session' })
  @ApiResponse({ status: 200, description: 'Session terminated' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  logout(@CurrentUser() user: AuthenticatedUser) {
    return this.authService.logout(user.sessionId);
  }

  // ------------------------------------------------------------
  // MARK: Get Me
  // ------------------------------------------------------------
  @Get('me')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get current authenticated user profile' })
  @ApiResponse({ status: 200, description: 'Authenticated user profile' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  getMe(@CurrentUser() user: AuthenticatedUser) {
    return this.authService.getMe(user.id);
  }

  // ------------------------------------------------------------
  // MARK: Forgot Password
  // ------------------------------------------------------------
  @Post('forgot-password')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Request a password reset email' })
  @ApiResponse({ status: 200, description: 'Reset link sent if account exists' })
  forgotPassword(@Body() dto: ForgotPasswordDto) {
    return this.authService.forgotPassword(dto);
  }

  // ------------------------------------------------------------
  // MARK: Reset Password
  // ------------------------------------------------------------
  @Post('reset-password')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Reset account password using a reset token' })
  @ApiResponse({ status: 200, description: 'Password reset successfully' })
  @ApiResponse({ status: 400, description: 'Invalid/expired token or password mismatch' })
  resetPassword(@Body() dto: ResetPasswordDto) {
    return this.authService.resetPassword(dto);
  }
}
