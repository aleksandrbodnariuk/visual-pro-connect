import { describe, expect, it } from 'vitest';
import { generateAdminPassword, isStrongAdminPassword } from './adminPassword';
import { canResetUserPassword } from '../../supabase/functions/_shared/adminPasswordPolicy';

describe('admin password resets', () => {
  it('requires at least ten characters', () => {
    expect(isStrongAdminPassword('Abc123!xy')).toBe(false);
    expect(isStrongAdminPassword('Abc123!xyz')).toBe(true);
  });
  it('requires an uppercase letter', () => { expect(isStrongAdminPassword('abc123!xyz')).toBe(false); });
  it('requires a lowercase letter', () => { expect(isStrongAdminPassword('ABC123!XYZ')).toBe(false); });
  it('requires a number', () => { expect(isStrongAdminPassword('Abcdef!xyz')).toBe(false); });
  it('requires a special character', () => { expect(isStrongAdminPassword('Abc1234xyz')).toBe(false); });
  it('allows only site admins and founders', () => {
    expect(canResetUserPassword(['admin'], ['user'])).toBe(true);
    expect(canResetUserPassword(['founder'], ['user'])).toBe(true);
    expect(canResetUserPassword(['moderator'], ['user'])).toBe(false);
    expect(canResetUserPassword([], ['user'])).toBe(false);
  });
  it('protects founders regardless of caller', () => {
    expect(canResetUserPassword(['admin'], ['founder'])).toBe(false);
    expect(canResetUserPassword(['founder'], ['founder'])).toBe(false);
    expect(canResetUserPassword(['admin'], ['user'], true)).toBe(false);
  });
  it('generates unpredictable sixteen-character compliant passwords', () => {
    const passwords = Array.from({ length: 50 }, generateAdminPassword);
    expect(passwords.every((password) => password.length === 16 && isStrongAdminPassword(password))).toBe(true);
    expect(new Set(passwords).size).toBe(50);
  });
  it('rejects bcrypt truncation', () => { expect(isStrongAdminPassword('Abc123!' + 'x'.repeat(66))).toBe(false); });
});