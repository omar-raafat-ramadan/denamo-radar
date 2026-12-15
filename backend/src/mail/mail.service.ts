import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);

  // ------------------------------------------------------------
  // MARK: Send Verification Email
  // ------------------------------------------------------------
  async sendVerificationEmail(to: string, verificationLink: string): Promise<void> {
    this.logger.log(
      `[DEV MAIL] Verification email to ${to} -> ${verificationLink}`,
    );
  }

  // ------------------------------------------------------------
  // MARK: Send Password Reset Email
  // ------------------------------------------------------------
  async sendPasswordResetEmail(to: string, resetLink: string): Promise<void> {
    this.logger.log(
      `[DEV MAIL] Password reset email to ${to} -> ${resetLink}`,
    );
  }

  // ------------------------------------------------------------
  // MARK: Send Notification Email
  // ------------------------------------------------------------
  async sendNotificationEmail(
    to: string | string[],
    subject: string,
    text: string,
    _html?: string,
  ): Promise<void> {
    const recipients = (Array.isArray(to) ? to : [to]).filter(Boolean);
    if (recipients.length === 0) return;

    this.logger.log(
      `[DEV MAIL] Notification to ${recipients.join(', ')} | ${subject} -> ${text}`,
    );
  }
}
