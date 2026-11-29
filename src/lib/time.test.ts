
import { describe, expect, it } from 'vitest';
import { hhmmToMinutes } from './time';

describe('hhmmToMinutes strict validation', () => {
  it('accepts a valid start time', () => {
    expect(hhmmToMinutes('09:00')).toBe(540);
  });

  it('accepts the last minute of the day', () => {
    expect(hhmmToMinutes('23:59')).toBe(1439);
  });

  it.each([
    '09:60',
    '25:00',
    '99:99',
    ':30',
    '09:30:00',
    '',
    'invalid',
  ])('rejects invalid clock time %s', (input) => {
    expect(hhmmToMinutes(input)).toBeNaN();
  });
});
