export const WEEKDAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

export const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

const WEEKDAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as const;

export interface CalendarDay {
  /** YYYY-MM-DD */
  key: string;
  day: number;
  weekday: number;
}

const pad = (value: number) => String(value).padStart(2, '0');

/** `month` is 0-based. */
export function toDateKey(year: number, month: number, day: number): string {
  return `${year}-${pad(month + 1)}-${pad(day)}`;
}

/**
 * Weeks of a month, Sunday first. Cells before the 1st and after the last day are null so
 * every row has seven cells. Pure UTC maths: the result never depends on the device time zone.
 */
export function buildMonthGrid(year: number, month: number): (CalendarDay | null)[][] {
  const firstWeekday = new Date(Date.UTC(year, month, 1)).getUTCDay();
  const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const cells: (CalendarDay | null)[] = Array.from({ length: firstWeekday }, () => null);
  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push({ key: toDateKey(year, month, day), day, weekday: (firstWeekday + day - 1) % 7 });
  }
  while (cells.length % 7 !== 0) cells.push(null);
  const weeks: (CalendarDay | null)[][] = [];
  for (let index = 0; index < cells.length; index += 7) weeks.push(cells.slice(index, index + 7));
  return weeks;
}

function parseKey(key: string) {
  const [year, month, day] = key.split('-').map(Number);
  return { year, month: month - 1, day, weekday: new Date(Date.UTC(year, month - 1, day)).getUTCDay() };
}

/** "Sunday, 10 January 2027" */
export function formatLongDate(key: string): string {
  const { year, month, day, weekday } = parseKey(key);
  return `${WEEKDAY_NAMES[weekday]}, ${day} ${MONTH_NAMES[month]} ${year}`;
}

/** "Sun · 10 Jan" */
export function formatShortDate(key: string): string {
  const { month, day, weekday } = parseKey(key);
  return `${WEEKDAY_LABELS[weekday]} · ${day} ${MONTH_NAMES[month].slice(0, 3)}`;
}

/** Today's key in the device's local calendar. */
export function todayKey(): string {
  const now = new Date();
  return toDateKey(now.getFullYear(), now.getMonth(), now.getDate());
}

/** Month (0-based) to open first: the current month when today is in `year`, else January. */
export function initialMonth(today: string, year = 2027): number {
  return today.startsWith(`${year}-`) ? Number(today.slice(5, 7)) - 1 : 0;
}
