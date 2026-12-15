import { Linking } from 'react-native';

import { env } from '@/config/env';
import { colors } from '@/theme';

import { HOLIDAY_GO, HOLIDAYS_2027, HOLIDAYS_BY_DATE, type Holiday, type HolidayKind } from './data';

export const HOLIDAY_KIND_LABEL: Record<HolidayKind, string> = {
  general: 'General holiday',
  optional: 'Optional holiday',
};

export const HOLIDAY_KIND_COLORS: Record<HolidayKind, { fg: string; soft: string; border: string }> = {
  general: { fg: colors.holiday, soft: colors.holidaySoft, border: colors.holidayBorder },
  optional: { fg: colors.optionalHoliday, soft: colors.optionalHolidaySoft, border: colors.optionalHolidayBorder },
};

export function getHoliday(dateKey: string): Holiday | undefined {
  return HOLIDAYS_BY_DATE[dateKey];
}

/** Holidays in a month (0-based), in date order. */
export function holidaysInMonth(year: number, month: number): Holiday[] {
  const prefix = `${year}-${String(month + 1).padStart(2, '0')}-`;
  return HOLIDAYS_2027.filter((holiday) => holiday.date.startsWith(prefix)).sort((a, b) => a.date.localeCompare(b.date));
}

/** Next general holidays on or after `fromKey` (YYYY-MM-DD). */
export function upcomingGeneralHolidays(fromKey: string, count: number): Holiday[] {
  return HOLIDAYS_2027.filter((holiday) => holiday.kind === 'general' && holiday.date >= fromKey)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, count);
}

/** State Government offices are closed on every Sunday and every second Saturday (GO para 2). */
export function weeklyOffLabel(dateKey: string): string | null {
  const [year, month, day] = dateKey.split('-').map(Number);
  const weekday = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
  if (weekday === 0) return 'Sunday';
  if (weekday === 6 && day >= 8 && day <= 14) return 'Second Saturday';
  return null;
}

export const holidayPdfUrl = `${env.apiBaseUrl}${HOLIDAY_GO.pdfPath}`;

/** Opens the GO PDF; the browser or system viewer offers to save it. */
export async function downloadHolidayPdf(): Promise<void> {
  await Linking.openURL(holidayPdfUrl);
}
