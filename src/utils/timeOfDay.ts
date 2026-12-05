import { DAYPARTS } from '../data/kopiLoka';
import type { DaypartId, DaypartInfo } from '../types/kopiLoka';

export function getWibTimeParts(date: Date = new Date()): {
  hour: number;
  minute: number;
  formattedClock: string;
} {
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(date);
  const hourStr = parts.find((p) => p.type === 'hour')?.value ?? '00';
  const minuteStr = parts.find((p) => p.type === 'minute')?.value ?? '00';

  const rawHour = Number.parseInt(hourStr, 10);
  const hour = rawHour === 24 ? 0 : rawHour;
  const minute = Number.parseInt(minuteStr, 10);

  return {
    hour,
    minute,
    formattedClock: `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')} WIB`,
  };
}

export function resolveDaypartId(hour: number): DaypartId {
  if (hour >= 5 && hour <= 10) return 'pagi';
  if (hour >= 11 && hour <= 16) return 'siang';
  if (hour >= 17 && hour <= 22) return 'malam';
  return 'dinihari';
}

export function getDaypartForHour(hour: number): DaypartInfo {
  const id = resolveDaypartId(hour);
  return DAYPARTS.find((d) => d.id === id) ?? DAYPARTS[3];
}
