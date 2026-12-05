import { describe, expect, it } from 'vitest';
import { getDaypartForHour, resolveDaypartId } from '../utils/timeOfDay';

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

  it('returns Indonesian narrative copy without em dashes', () => {
    for (let h = 0; h < 24; h += 1) {
      const info = getDaypartForHour(h);
      expect(info.heroCaption.length).toBeGreaterThan(20);
      expect(info.heroCaption).not.toContain('\u2014');
      expect(info.vibeNote).not.toContain('\u2014');
    }
  });
});
