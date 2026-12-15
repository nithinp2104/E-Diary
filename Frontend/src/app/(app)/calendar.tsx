import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon } from '@/components/icon';
import { AppText, ErrorMessage, FilterChips, IconButton, LoadingIndicator, ScreenHeader } from '@/components/ui';
import {
  downloadHolidayPdf,
  getHoliday,
  HOLIDAY_GO,
  HOLIDAY_KIND_COLORS,
  HOLIDAY_KIND_LABEL,
  holidaysInMonth,
  weeklyOffLabel,
  type Holiday,
} from '@/features/holidays';
import {
  buildMonthGrid,
  formatShortDate,
  MONTH_NAMES,
  NOTES_YEAR,
  NoteEditorSheet,
  todayKey,
  useNotes,
  WEEKDAY_LABELS,
  type CalendarDay,
} from '@/features/notes';
import { cardStyle, colors, radius, sizes, spacing } from '@/theme';

const MONTH_OPTIONS = MONTH_NAMES.map((name, index) => ({ id: String(index), label: name.slice(0, 3) }));

function initialMonth(today: string): number {
  return today.startsWith(`${NOTES_YEAR}-`) ? Number(today.slice(5, 7)) - 1 : 0;
}

const plural = (count: number, word: string) => `${count} ${word}${count === 1 ? '' : 's'}`;

export default function CalendarScreen() {
  const insets = useSafeAreaInsets();
  const [today] = useState(todayKey);
  const [month, setMonth] = useState(() => initialMonth(today));
  const [openDate, setOpenDate] = useState<string | null>(null);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const { notes, isLoading, loadError, reload, refreshNote, saveNote, deleteNote } = useNotes();

  const weeks = buildMonthGrid(NOTES_YEAR, month);
  const monthPrefix = `${NOTES_YEAR}-${String(month + 1).padStart(2, '0')}-`;
  const monthHolidays = holidaysInMonth(NOTES_YEAR, month);
  const monthNotes = Object.values(notes)
    .filter((note) => note.date.startsWith(monthPrefix))
    .sort((a, b) => a.date.localeCompare(b.date));
  const monthShort = MONTH_NAMES[month].slice(0, 3).toUpperCase();

  const download = async () => {
    setDownloadError(null);
    try {
      await downloadHolidayPdf();
    } catch {
      setDownloadError('Could not open the holiday list. Check your connection and try again.');
    }
  };

  return (
    <View style={styles.root}>
      <ScreenHeader title={`My Diary ${NOTES_YEAR}`} subtitle="Tap a date to see holidays and write your note">
        <FilterChips options={MONTH_OPTIONS} value={String(month)} onChange={(id) => setMonth(Number(id))} />
      </ScreenHeader>

      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + spacing.xxl }]}
        showsVerticalScrollIndicator={false}>
        <View style={styles.calendarCard}>
          <View style={styles.monthBand}>
            <View style={styles.bandDecor} />
            <IconButton
              icon="chevronLeft"
              label="Previous month"
              color={month === 0 ? colors.heroDeep : colors.onPrimary}
              onPress={() => setMonth((value) => Math.max(0, value - 1))}
            />
            <View style={styles.monthTitle}>
              <AppText variant="title" color="onPrimary" accessibilityRole="header">
                {MONTH_NAMES[month]}
              </AppText>
              <AppText variant="caption" color="onPrimaryMuted">
                {NOTES_YEAR} · {plural(monthHolidays.length, 'holiday')} · {plural(monthNotes.length, 'note')}
              </AppText>
            </View>
            <IconButton
              icon="chevronRight"
              label="Next month"
              color={month === 11 ? colors.heroDeep : colors.onPrimary}
              onPress={() => setMonth((value) => Math.min(11, value + 1))}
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
                      hasNote={Boolean(notes[day.key])}
                      isToday={day.key === today}
                      onPress={() => setOpenDate(day.key)}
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
            <LegendItem swatch={[styles.legendDot]} label="My note" />
            <LegendItem swatch={[styles.swatch, styles.swatchOff]} label="Sunday / 2nd Sat" />
          </View>
        </View>

        <View style={styles.pdfCard}>
          <View style={styles.pdfIcon}>
            <Icon name="fileText" size={22} color={colors.onPrimary} />
          </View>
          <View style={styles.flex}>
            <AppText variant="bodyStrong">Holiday list {NOTES_YEAR} (PDF)</AppText>
            <AppText variant="caption" color="textSecondary">
              {HOLIDAY_GO.reference}
            </AppText>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Download holiday list ${NOTES_YEAR} PDF`}
            onPress={() => void download()}
            style={({ pressed }) => [styles.downloadButton, pressed && styles.pressed]}>
            <Icon name="download" size={16} color={colors.onAccent} />
            <AppText variant="label" style={styles.downloadText}>
              Download
            </AppText>
          </Pressable>
        </View>
        <ErrorMessage message={downloadError} />

        <AppText variant="heading" style={styles.sectionTitle}>
          Holidays in {MONTH_NAMES[month]}
        </AppText>
        {monthHolidays.length === 0 ? (
          <AppText variant="small" color="textSecondary">
            No notified holidays this month. Offices are closed on Sundays and the second Saturday.
          </AppText>
        ) : (
          <View style={styles.listCard}>
            {monthHolidays.map((holiday, index) => (
              <HolidayRow
                key={holiday.date}
                holiday={holiday}
                monthShort={monthShort}
                isFirst={index === 0}
                onPress={() => setOpenDate(holiday.date)}
              />
            ))}
          </View>
        )}

        <AppText variant="heading" style={styles.sectionTitle}>
          My notes in {MONTH_NAMES[month]}
        </AppText>
        {isLoading ? (
          <LoadingIndicator message="Loading your notes…" />
        ) : loadError ? (
          <ErrorMessage message={loadError} actionLabel="Try again" onAction={reload} />
        ) : monthNotes.length === 0 ? (
          <View style={styles.empty}>
            <View style={styles.emptyIcon}>
              <Icon name="pencil" size={22} color={colors.primary} />
            </View>
            <AppText variant="bodyStrong" align="center">
              No notes yet
            </AppText>
            <AppText variant="small" color="textSecondary" align="center">
              Tap any date above to write your first note for {MONTH_NAMES[month]}. Only you can see your notes.
            </AppText>
          </View>
        ) : (
          monthNotes.map((note) => (
            <Pressable
              key={note.date}
              accessibilityRole="button"
              accessibilityLabel={`Open note for ${formatShortDate(note.date)}`}
              onPress={() => setOpenDate(note.date)}
              style={({ pressed }) => [styles.noteCard, pressed && styles.pressed]}>
              <View style={[styles.dateBadge, styles.noteBadge]}>
                <AppText variant="title" color="onPrimary">
                  {Number(note.date.slice(8, 10))}
                </AppText>
                <AppText variant="caption" style={styles.noteMonth}>
                  {monthShort}
                </AppText>
              </View>
              <View style={styles.flex}>
                <AppText variant="label" color="primary">
                  {formatShortDate(note.date)}
                </AppText>
                <AppText variant="small" color="textSecondary" numberOfLines={2}>
                  {note.content}
                </AppText>
              </View>
              <Icon name="chevronRight" size={18} color={colors.textMuted} />
            </Pressable>
          ))
        )}
      </ScrollView>

      <NoteEditorSheet
        date={openDate}
        cachedNote={openDate ? notes[openDate] : undefined}
        onClose={() => setOpenDate(null)}
        refreshNote={refreshNote}
        saveNote={saveNote}
        deleteNote={deleteNote}
      />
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

function HolidayRow({
  holiday,
  monthShort,
  isFirst,
  onPress,
}: {
  holiday: Holiday;
  monthShort: string;
  isFirst: boolean;
  onPress: () => void;
}) {
  const palette = HOLIDAY_KIND_COLORS[holiday.kind];
  const weeklyOff = weeklyOffLabel(holiday.date);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${holiday.name}, ${formatShortDate(holiday.date)}`}
      onPress={onPress}
      style={({ pressed }) => [styles.holidayRow, !isFirst && styles.rowDivider, pressed && styles.pressed]}>
      <View style={[styles.dateBadge, { backgroundColor: palette.soft, borderColor: palette.border }]}>
        <AppText variant="title" style={{ color: palette.fg }}>
          {Number(holiday.date.slice(8, 10))}
        </AppText>
        <AppText variant="caption" style={[styles.badgeMonth, { color: palette.fg }]}>
          {monthShort}
        </AppText>
      </View>
      <View style={styles.flex}>
        <AppText variant="label">{holiday.name}</AppText>
        <AppText variant="caption" style={{ color: palette.fg }}>
          {HOLIDAY_KIND_LABEL[holiday.kind]} · {formatShortDate(holiday.date).split(' · ')[0]}
          {weeklyOff ? ` (${weeklyOff})` : ''}
        </AppText>
      </View>
    </Pressable>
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

const PAGE = spacing.xl;
const DAY_SIZE = 42;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
  },
  scroll: {
    width: '100%',
    maxWidth: sizes.maxContentWidth + PAGE * 2,
    alignSelf: 'center',
    padding: PAGE,
    paddingTop: spacing.lg,
    gap: spacing.md,
  },
  calendarCard: {
    ...cardStyle,
    padding: 0,
    overflow: 'hidden',
  },
  monthBand: {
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
  monthTitle: {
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
  pdfCard: {
    ...cardStyle,
    padding: spacing.md,
    borderRadius: radius.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  pdfIcon: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  downloadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    minHeight: sizes.buttonHeightSm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    backgroundColor: colors.accent,
  },
  downloadText: {
    color: colors.onAccent,
  },
  sectionTitle: {
    marginTop: spacing.sm,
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
  noteBadge: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  noteMonth: {
    color: colors.accent,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  empty: {
    ...cardStyle,
    alignItems: 'center',
    gap: spacing.sm,
  },
  emptyIcon: {
    width: 48,
    height: 48,
    borderRadius: radius.pill,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  noteCard: {
    ...cardStyle,
    padding: spacing.md,
    borderRadius: radius.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  pressed: {
    opacity: 0.7,
  },
});
