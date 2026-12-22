import { Pressable, StyleSheet, View } from 'react-native';

import { Icon } from '@/components/icon';
import { AppText, IconButton } from '@/components/ui';
import { NOTES_YEAR } from '@/features/notes/constants';
import { buildMonthGrid, MONTH_NAMES, WEEKDAY_LABELS, type CalendarDay } from '@/features/notes/utils/calendar';
import { cardStyle, colors, radius, sizes, spacing } from '@/theme';

import type { Holiday } from '../data';
import { getHoliday, HOLIDAY_KIND_COLORS, HOLIDAY_KIND_LABEL, holidaysInMonth, weeklyOffLabel } from '../utils';

export interface MonthCalendarProps {
  /** 0-based month of the diary year. */
  month: number;
  onChangeMonth: (month: number) => void;
  today: string;
  onPressDay: (dateKey: string) => void;
  /** Marks days that have a note; omit on calendars without notes. */
  hasNote?: (dateKey: string) => boolean;
  /** Extra text after the holiday count in the month header, e.g. "3 notes". */
  headerExtra?: string;
}

const plural = (count: number, word: string) => `${count} ${word}${count === 1 ? '' : 's'}`;

/** Month header with navigation, a Sunday-first day grid with holiday colours, and a legend. */
export function MonthCalendar({ month, onChangeMonth, today, onPressDay, hasNote, headerExtra }: MonthCalendarProps) {
  const weeks = buildMonthGrid(NOTES_YEAR, month);
  const holidayCount = holidaysInMonth(NOTES_YEAR, month).length;

  return (
    <View style={styles.card}>
      <View style={styles.band}>
        <View style={styles.bandDecor} />
        <IconButton
          icon="chevronLeft"
          label="Previous month"
          color={month === 0 ? colors.heroDeep : colors.onPrimary}
          onPress={() => onChangeMonth(Math.max(0, month - 1))}
        />
        <View style={styles.title}>
          <AppText variant="title" color="onPrimary" accessibilityRole="header">
            {MONTH_NAMES[month]}
          </AppText>
          <AppText variant="caption" color="onPrimaryMuted">
            {NOTES_YEAR} · {plural(holidayCount, 'holiday')}
            {headerExtra ? ` · ${headerExtra}` : ''}
          </AppText>
        </View>
        <IconButton
          icon="chevronRight"
          label="Next month"
          color={month === 11 ? colors.heroDeep : colors.onPrimary}
          onPress={() => onChangeMonth(Math.min(11, month + 1))}
        />
      </View>

      <View style={styles.grid}>
        <View style={styles.week}>
          {WEEKDAY_LABELS.map((label, index) => (
            <View key={label} style={styles.cell}>
              <AppText variant="caption" style={[styles.weekday, index === 0 && styles.offText]}>
                {label}
              </AppText>
            </View>
          ))}
        </View>

        {weeks.map((week, row) => (
          <View key={row} style={styles.week}>
            {week.map((day, column) =>
              day ? (
                <DayCell
                  key={day.key}
                  day={day}
                  holiday={getHoliday(day.key)}
                  isWeeklyOff={weeklyOffLabel(day.key) !== null}
                  hasNote={hasNote?.(day.key) ?? false}
                  isToday={day.key === today}
                  onPress={() => onPressDay(day.key)}
                />
              ) : (
                <View key={`empty-${column}`} style={styles.cell} />
              ),
            )}
          </View>
        ))}
      </View>

      <View style={styles.legend}>
        <LegendItem swatch={[styles.swatch, styles.swatchGeneral]} label="General holiday" />
        <LegendItem swatch={[styles.swatch, styles.swatchOptional]} label="Optional holiday" />
        {hasNote ? <LegendItem swatch={[styles.legendDot]} label="My note" /> : null}
        <LegendItem swatch={[styles.swatch, styles.swatchOff]} label="Sunday / 2nd Sat" />
      </View>
    </View>
  );
}

function DayCell({
  day,
  holiday,
  isWeeklyOff,
  hasNote,
  isToday,
  onPress,
}: {
  day: CalendarDay;
  holiday: Holiday | undefined;
  isWeeklyOff: boolean;
  hasNote: boolean;
  isToday: boolean;
  onPress: () => void;
}) {
  const palette = holiday ? HOLIDAY_KIND_COLORS[holiday.kind] : null;
  const label = [day.key, holiday && `${HOLIDAY_KIND_LABEL[holiday.kind]}: ${holiday.name}`, hasNote && 'has a note']
    .filter(Boolean)
    .join(', ');

  return (
    <View style={styles.cell}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        onPress={onPress}
        style={({ pressed }) => [
          styles.day,
          palette && { backgroundColor: palette.soft, borderColor: palette.border, borderWidth: sizes.borderWidth },
          !palette && hasNote && styles.dayWithNote,
          isToday && styles.dayToday,
          pressed && styles.dayPressed,
        ]}>
        {({ pressed }) => (
          <>
            <AppText
              variant="label"
              style={[
                styles.dayNumber,
                isWeeklyOff && styles.offText,
                hasNote && styles.dayNumberStrong,
                palette && { color: palette.fg, fontWeight: '700' },
                pressed && styles.dayNumberPressed,
              ]}>
              {day.day}
            </AppText>
            <View style={[styles.dot, hasNote && styles.dotVisible]} />
          </>
        )}
      </Pressable>
    </View>
  );
}

function LegendItem({ swatch, label }: { swatch: object[]; label: string }) {
  return (
    <View style={styles.legendItem}>
      <View style={swatch} />
      <AppText variant="caption" color="textSecondary">
        {label}
      </AppText>
    </View>
  );
}

/** Tappable list of a month's holidays with coloured date badges. */
export function HolidayList({ month, onPressHoliday }: { month: number; onPressHoliday: (dateKey: string) => void }) {
  const holidays = holidaysInMonth(NOTES_YEAR, month);
  const monthShort = MONTH_NAMES[month].slice(0, 3).toUpperCase();

  if (holidays.length === 0) {
    return (
      <AppText variant="small" color="textSecondary">
        No notified holidays this month. Offices are closed on Sundays and the second Saturday.
      </AppText>
    );
  }

  return (
    <View style={styles.listCard}>
      {holidays.map((holiday, index) => {
        const palette = HOLIDAY_KIND_COLORS[holiday.kind];
        const weeklyOff = weeklyOffLabel(holiday.date);
        const [year, monthNumber, dayNumber] = holiday.date.split('-').map(Number);
        const weekday = WEEKDAY_LABELS[new Date(Date.UTC(year, monthNumber - 1, dayNumber)).getUTCDay()];
        return (
          <Pressable
            key={holiday.date}
            accessibilityRole="button"
            accessibilityLabel={`${holiday.name}, ${weekday} ${dayNumber} ${MONTH_NAMES[month]}`}
            onPress={() => onPressHoliday(holiday.date)}
            style={({ pressed }) => [styles.holidayRow, index > 0 && styles.rowDivider, pressed && styles.pressed]}>
            <View style={[styles.dateBadge, { backgroundColor: palette.soft, borderColor: palette.border }]}>
              <AppText variant="title" style={{ color: palette.fg }}>
                {dayNumber}
              </AppText>
              <AppText variant="caption" style={[styles.badgeMonth, { color: palette.fg }]}>
                {monthShort}
              </AppText>
            </View>
            <View style={styles.flex}>
              <AppText variant="label">{holiday.name}</AppText>
              <AppText variant="caption" style={{ color: palette.fg }}>
                {HOLIDAY_KIND_LABEL[holiday.kind]} · {weekday}
                {weeklyOff ? ` (${weeklyOff})` : ''}
              </AppText>
            </View>
            <Icon name="chevronRight" size={18} color={colors.textMuted} />
          </Pressable>
        );
      })}
    </View>
  );
}

const DAY_SIZE = 42;

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  pressed: {
    opacity: 0.7,
  },
  card: {
    ...cardStyle,
    padding: 0,
    overflow: 'hidden',
  },
  band: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.hero,
    overflow: 'hidden',
  },
  bandDecor: {
    position: 'absolute',
    width: 160,
    height: 160,
    top: -70,
    right: -40,
    borderRadius: radius.pill,
    backgroundColor: colors.heroDecor,
  },
  title: {
    alignItems: 'center',
  },
  grid: {
    paddingHorizontal: spacing.sm,
    paddingTop: spacing.md,
    gap: spacing.xxs,
  },
  week: {
    flexDirection: 'row',
  },
  cell: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: DAY_SIZE + spacing.xs,
  },
  weekday: {
    color: colors.textMuted,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  offText: {
    color: colors.primary,
  },
  day: {
    width: DAY_SIZE,
    height: DAY_SIZE,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayWithNote: {
    backgroundColor: colors.accentSoft,
    borderWidth: sizes.borderWidth,
    borderColor: colors.accentBorder,
  },
  dayToday: {
    borderWidth: sizes.borderWidthFocus,
    borderColor: colors.primary,
  },
  dayPressed: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  dayNumber: {
    color: colors.text,
  },
  dayNumberStrong: {
    fontWeight: '700',
  },
  dayNumberPressed: {
    color: colors.onPrimary,
  },
  dot: {
    width: 5,
    height: 5,
    marginTop: 2,
    borderRadius: radius.pill,
    backgroundColor: 'transparent',
  },
  dotVisible: {
    backgroundColor: colors.accent,
  },
  legend: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    columnGap: spacing.lg,
    rowGap: spacing.sm,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    marginTop: spacing.sm,
    borderTopWidth: sizes.borderWidth,
    borderTopColor: colors.border,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  swatch: {
    width: 14,
    height: 14,
    borderRadius: 4,
    borderWidth: sizes.borderWidth,
  },
  swatchGeneral: {
    backgroundColor: colors.holidaySoft,
    borderColor: colors.holiday,
  },
  swatchOptional: {
    backgroundColor: colors.optionalHolidaySoft,
    borderColor: colors.optionalHoliday,
  },
  swatchOff: {
    backgroundColor: colors.primarySoft,
    borderColor: colors.primary,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: radius.pill,
    backgroundColor: colors.accent,
  },
  listCard: {
    ...cardStyle,
    padding: 0,
    borderRadius: radius.lg,
    overflow: 'hidden',
  },
  holidayRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
  },
  rowDivider: {
    borderTopWidth: sizes.borderWidth,
    borderTopColor: colors.border,
  },
  dateBadge: {
    width: 52,
    height: 56,
    borderRadius: radius.md,
    borderWidth: sizes.borderWidth,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeMonth: {
    fontWeight: '700',
    letterSpacing: 0.6,
  },
});
