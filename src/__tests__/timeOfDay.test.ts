import { describe, expect, it } from 'vitest';
import { getWibTimeParts, resolveDaypartId } from '../utils/timeOfDay';

describe('WIB 24-hour daypart resolution', () => {
  it('maps boundary hours accurately across all 4 dayparts', () => {
    expect(resolveDaypartId(4)).toBe('dinihari');
    expect(resolveDaypartId(5)).toBe('pagi');
    expect(resolveDaypartId(10)).toBe('pagi');
    expect(resolveDaypartId(11)).toBe('siang');
    expect(resolveDaypartId(16)).toBe('siang');
    expect(resolveDaypartId(17)).toBe('malam');
    expect(resolveDaypartId(22)).toBe('malam');
    expect(resolveDaypartId(23)).toBe('dinihari');
    expect(resolveDaypartId(0)).toBe('dinihari');
  });

  it('formats WIB clock cleanly in 24-hour HH:MM WIB format', () => {
    const sample = new Date('2026-12-06T08:05:00Z'); // 15:05 WIB
    const parts = getWibTimeParts(sample);
    expect(parts.hour).toBe(15);
    expect(parts.minute).toBe(5);
    expect(parts.formattedClock).toBe('15:05 WIB');
  });
});
