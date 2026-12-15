import { Logger } from '@nestjs/common';
import nodemailer from 'nodemailer';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MailService } from './mail.service.js';

vi.mock('nodemailer', () => ({
  default: {
    createTransport: vi.fn(),
  },
}));

describe('MailService', () => {
  const originalEnv = { ...process.env };
  let sendMailMock: ReturnType<typeof vi.fn>;
  let loggerSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    vi.clearAllMocks();
    process.env = { ...originalEnv };
    delete process.env.SMTP_HOST;
    delete process.env.SMTP_PORT;
    delete process.env.SMTP_USER;
    delete process.env.SMTP_PASS;
    delete process.env.SMTP_FROM;

    sendMailMock = vi.fn().mockResolvedValue(undefined);
    vi.mocked(nodemailer.createTransport).mockReturnValue({
      sendMail: sendMailMock,
    } as never);
    loggerSpy = vi.spyOn(Logger.prototype, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    process.env = { ...originalEnv };
    loggerSpy.mockRestore();
  });

  // ------------------------------------------------------------
  // MARK: Dev Mode (No SMTP_HOST)
  // ------------------------------------------------------------
  it('logs verification email in dev mode when SMTP_HOST is not set', async () => {
    const service = new MailService();

    await service.sendVerificationEmail(
      'user@yourparts.com',
      'https://app.yourparts.com/verify?token=abc',
    );

    expect(nodemailer.createTransport).not.toHaveBeenCalled();
    expect(loggerSpy).toHaveBeenCalledWith(
      expect.stringContaining('[DEV MAIL] Verification email to user@yourparts.com'),
    );
  });

  it('logs notification email in dev mode when SMTP_HOST is not set', async () => {
    const service = new MailService();

    await service.sendNotificationEmail(
      ['a@yourparts.com', 'b@yourparts.com'],
      'Request approved',
      'Your request was approved',
    );

    expect(loggerSpy).toHaveBeenCalledWith(
      expect.stringContaining(
        '[DEV MAIL] Notification to a@yourparts.com, b@yourparts.com | Request approved',
      ),
    );
  });

  it('skips sending notification when recipient list is empty', async () => {
    const service = new MailService();

    await service.sendNotificationEmail([], 'Subject', 'Body');

    expect(loggerSpy).not.toHaveBeenCalled();
    expect(sendMailMock).not.toHaveBeenCalled();
  });

  // ------------------------------------------------------------
  // MARK: SMTP Mode
  // ------------------------------------------------------------
  it('sends verification email via nodemailer when SMTP_HOST is configured', async () => {
    process.env.SMTP_HOST = 'smtp.yourparts.com';
    process.env.SMTP_PORT = '465';
    process.env.SMTP_USER = 'mailer';
    process.env.SMTP_PASS = 'secret';
    process.env.SMTP_FROM = 'Radar <radar@yourparts.com>';

    const service = new MailService();
    await service.sendVerificationEmail(
      'user@yourparts.com',
      'https://app.yourparts.com/verify?token=xyz',
    );

    expect(nodemailer.createTransport).toHaveBeenCalledWith({
      host: 'smtp.yourparts.com',
      port: 465,
      secure: true,
      auth: { user: 'mailer', pass: 'secret' },
    });
    expect(sendMailMock).toHaveBeenCalledWith(
      expect.objectContaining({
        from: 'Radar <radar@yourparts.com>',
        to: 'user@yourparts.com',
        subject: 'Verify your Denamo Radar account',
      }),
    );
  });

  it('sends notification email via nodemailer with default HTML wrapper', async () => {
    process.env.SMTP_HOST = 'smtp.yourparts.com';

    const service = new MailService();
    await service.sendNotificationEmail(
      'qa@yourparts.com',
      'Ready for QA',
      'Request DEF-00001 is ready',
    );

    expect(sendMailMock).toHaveBeenCalledWith({
      from: 'Denamo Radar <no-reply@yourparts.com>',
      to: 'qa@yourparts.com',
      subject: 'Ready for QA',
      text: 'Request DEF-00001 is ready',
      html: '<p>Request DEF-00001 is ready</p>',
    });
  });
});
