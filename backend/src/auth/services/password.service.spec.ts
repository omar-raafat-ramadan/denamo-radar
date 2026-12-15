import { describe, expect, it } from 'vitest';
import { PasswordService } from './password.service.js';

describe('PasswordService', () => {
  const service = new PasswordService();

  // ------------------------------------------------------------
  // MARK: Hash & Verify
  // ------------------------------------------------------------
  it('hashes a password with a unique salt and verifies it', async () => {
    const hash1 = await service.hash('StrongPass123!');
    const hash2 = await service.hash('StrongPass123!');

    expect(hash1).toContain(':');
    expect(hash1).not.toBe(hash2);
    await expect(service.verify('StrongPass123!', hash1)).resolves.toBe(true);
    await expect(service.verify('StrongPass123!', hash2)).resolves.toBe(true);
  });

  it('returns false when password does not match', async () => {
    const hash = await service.hash('StrongPass123!');

    await expect(service.verify('WrongPass123!', hash)).resolves.toBe(false);
  });

  it('returns false for malformed or mismatched-length stored hashes', async () => {
    await expect(service.verify('any', 'malformed-without-colon')).resolves.toBe(
      false,
    );
    await expect(service.verify('any', 'salt:abcd')).resolves.toBe(false);
    await expect(service.verify('any', ':abcd')).resolves.toBe(false);
  });
});
