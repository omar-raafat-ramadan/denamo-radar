import { Logger } from '@nestjs/common';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MailService } from './mail.service.js';

describe('MailService', () => {
  let loggerSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    loggerSpy = vi.spyOn(Logger.prototype, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    loggerSpy.mockRestore();
  });

  it('logs verification email', async () => {
    const service = new MailService();

    await service.sendVerificationEmail(
      'user@yourparts.com',
      'https://app.yourparts.com/verify?token=abc',
    );

    expect(loggerSpy).toHaveBeenCalledWith(
      expect.stringContaining('[DEV MAIL] Verification email to user@yourparts.com'),
    );
  });

  it('logs password reset email', async () => {
    const service = new MailService();

    await service.sendPasswordResetEmail(
      'user@yourparts.com',
      'https://app.yourparts.com/reset?token=abc',
    );

    expect(loggerSpy).toHaveBeenCalledWith(
      expect.stringContaining('[DEV MAIL] Password reset email to user@yourparts.com'),
    );
  });

  it('logs notification email', async () => {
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
  });
});
