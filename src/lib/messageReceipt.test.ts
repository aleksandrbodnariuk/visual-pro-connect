import { describe, expect, it } from 'vitest';
import { messageReceipt } from './messageReceipt';

describe('message receipts', () => {
  it('marks confirmed reads as read', () => {
    expect(messageReceipt(true)).toBe('read');
  });
  it('does not claim unread messages were read or delivered to a device', () => {
    expect(messageReceipt(false)).toBe('sent');
    expect(messageReceipt(undefined)).toBe('sent');
  });
});