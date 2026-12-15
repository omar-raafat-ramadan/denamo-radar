import { Injectable, Logger } from '@nestjs/common';
import nodemailer, { Transporter } from 'nodemailer';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private readonly transporter: Transporter | null;

  constructor() {
    if (process.env.SMTP_HOST) {
      this.transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT ?? 587),
        secure: Number(process.env.SMTP_PORT ?? 587) === 465,
        auth: process.env.SMTP_USER
          ? {
              user: process.env.SMTP_USER,
              pass: process.env.SMTP_PASS,
            }
          : undefined,
      });
    } else {
      this.transporter = null;
    }
  }

  // ------------------------------------------------------------
  // MARK: Send Verification Email
  // ------------------------------------------------------------
  async sendVerificationEmail(to: string, verificationLink: string): Promise<void> {
    const from = process.env.SMTP_FROM ?? 'Denamo Radar <no-reply@yourparts.com>';

    if (!this.transporter) {
      this.logger.log(
        `[DEV MAIL] Verification email to ${to} -> ${verificationLink}`,
      );
      return;
    }

    await this.transporter.sendMail({
      from,
      to,
      subject: 'Verify your Denamo Radar account',
      text: `Welcome to Denamo Radar! Please verify your email and create your password using this link: ${verificationLink}`,
      html: `<p>Welcome to Denamo Radar!</p><p>Please verify your email and create your password by clicking the link below:</p><p><a href="${verificationLink}">${verificationLink}</a></p>`,
    });
  }

  // ------------------------------------------------------------
  // MARK: Send Password Reset Email
  // ------------------------------------------------------------
  async sendPasswordResetEmail(to: string, resetLink: string): Promise<void> {
    const from = process.env.SMTP_FROM ?? 'Denamo Radar <no-reply@yourparts.com>';

    if (!this.transporter) {
      this.logger.log(
        `[DEV MAIL] Password reset email to ${to} -> ${resetLink}`,
      );
      return;
    }

    await this.transporter.sendMail({
      from,
      to,
      subject: 'Reset your Denamo Radar password',
      text: `You requested a password reset for your Denamo Radar account. Use this link to set a new password: ${resetLink}`,
      html: `<p>You requested a password reset for your Denamo Radar account.</p><p>Click the link below to set a new password:</p><p><a href="${resetLink}">${resetLink}</a></p>`,
    });
  }

  // ------------------------------------------------------------
  // MARK: Send Notification Email
  // Never throws: the workflow change is already committed when this runs,
  // so a mail failure is logged instead of failing the HTTP request.
  // ------------------------------------------------------------
  async sendNotificationEmail(
    to: string | string[],
    subject: string,
    text: string,
    html?: string,
  ): Promise<void> {
    const recipients = (Array.isArray(to) ? to : [to]).filter(Boolean);
    if (recipients.length === 0) return;

    const from = process.env.SMTP_FROM ?? 'Denamo Radar <no-reply@yourparts.com>';

    if (!this.transporter) {
      this.logger.log(
        `[DEV MAIL] Notification to ${recipients.join(', ')} | ${subject} -> ${text}`,
      );
      return;
    }

    try {
      await this.transporter.sendMail({
        from,
        to: recipients.join(', '),
        subject,
        text,
        html: html ?? `<p>${text}</p>`,
      });
    } catch (error) {
      this.logger.error(
        `Failed to send notification "${subject}" to ${recipients.join(', ')}`,
        error instanceof Error ? error.stack : String(error),
      );
    }
  }
}
