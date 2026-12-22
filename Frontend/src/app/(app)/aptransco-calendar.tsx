import { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText, FilterChips, IconButton, ScreenHeader } from '@/components/ui';
import { DayInfo, HOLIDAY_GO, HOLIDAYS_2027, HolidayList, HolidayPdfCard, MonthCalendar } from '@/features/holidays';
import { formatLongDate, initialMonth, MONTH_NAMES, NOTES_YEAR, todayKey } from '@/features/notes';
import { colors, radius, sizes, spacing } from '@/theme';

const MONTH_OPTIONS = MONTH_NAMES.map((name, index) => ({ id: String(index), label: name.slice(0, 3) }));
const GENERAL_COUNT = HOLIDAYS_2027.filter((holiday) => holiday.kind === 'general').length;
const OPTIONAL_COUNT = HOLIDAYS_2027.length - GENERAL_COUNT;

/** APTRANSCO holiday calendar for the year, with the order's PDF to download. */
export default function AptranscoCalendarScreen() {
  const insets = useSafeAreaInsets();
  const [today] = useState(todayKey);
  const [month, setMonth] = useState(() => initialMonth(today));
  const [openDate, setOpenDate] = useState<string | null>(null);

  return (
    <View style={styles.root}>
      <ScreenHeader
        title={`APTRANSCO Calendar ${NOTES_YEAR}`}
        subtitle={`${GENERAL_COUNT} general · ${OPTIONAL_COUNT} optional holidays`}>
        <FilterChips options={MONTH_OPTIONS} value={String(month)} onChange={(id) => setMonth(Number(id))} />
      </ScreenHeader>

      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + spacing.xxl }]}
        showsVerticalScrollIndicator={false}>
        <HolidayPdfCard title={`APTRANSCO Holidays ${NOTES_YEAR} (PDF)`} />

        <MonthCalendar month={month} onChangeMonth={setMonth} today={today} onPressDay={setOpenDate} />

        <AppText variant="heading" style={styles.sectionTitle}>
          Holidays in {MONTH_NAMES[month]}
        </AppText>
        <HolidayList month={month} onPressHoliday={setOpenDate} />

        <AppText variant="caption" color="textMuted" align="center">
          {HOLIDAY_GO.reference}, adopting {HOLIDAY_GO.adopts}
        </AppText>
      </ScrollView>

      <DaySheet date={openDate} onClose={() => setOpenDate(null)} />
    </View>
  );
}

/** Small bottom sheet showing why a day is off, or that it is a working day. */
function DaySheet({ date, onClose }: { date: string | null; onClose: () => void }) {
  const insets = useSafeAreaInsets();
  return (
    <Modal visible={date !== null} transparent animationType="slide" onRequestClose={onClose} statusBarTranslucent>
      <View style={styles.sheetRoot}>
        <Pressable style={styles.backdrop} accessibilityLabel="Close" onPress={onClose} />
        {date ? (
          <View style={[styles.sheet, { paddingBottom: insets.bottom + spacing.xl }]}>
            <View style={styles.handle} />
            <View style={styles.sheetHeader}>
              <AppText variant="heading" style={styles.flex} accessibilityRole="header">
                {formatLongDate(date)}
              </AppText>
              <IconButton icon="close" label="Close" onPress={onClose} color={colors.textSecondary} />
            </View>
            <DayInfo date={date} />
            <WorkingDayNote date={date} />
          </View>
        ) : null}
      </View>
    </Modal>
  );
}

/** DayInfo renders nothing on working days, so say so explicitly here. */
function WorkingDayNote({ date }: { date: string }) {
  const [year, month, day] = date.split('-').map(Number);
  const weekday = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
  const isSecondSaturday = weekday === 6 && day >= 8 && day <= 14;
  const isHoliday = HOLIDAYS_2027.some((holiday) => holiday.date === date);
  if (isHoliday || weekday === 0 || isSecondSaturday) return null;
  return (
    <AppText variant="small" color="textSecondary">
      Working day · no holiday on this date.
    </AppText>
  );
}

const PAGE = spacing.xl;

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
  sectionTitle: {
    marginTop: spacing.sm,
  },
  sheetRoot: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: colors.backdrop,
  },
  sheet: {
    width: '100%',
    maxWidth: sizes.maxContentWidth + spacing.xl * 2,
    alignSelf: 'center',
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
    gap: spacing.md,
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: radius.pill,
    backgroundColor: colors.borderStrong,
    marginBottom: spacing.sm,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
});
