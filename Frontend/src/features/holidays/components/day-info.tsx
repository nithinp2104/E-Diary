import { StyleSheet, View } from 'react-native';

import { Icon } from '@/components/icon';
import { AppText } from '@/components/ui';
import { colors, radius, sizes, spacing } from '@/theme';

import { HOLIDAY_GO } from '../data';
import { getHoliday, HOLIDAY_KIND_COLORS, HOLIDAY_KIND_LABEL, weeklyOffLabel } from '../utils';

/** Why the day is off: a holiday, or a Sunday / second Saturday. Renders nothing on working days. */
export function DayInfo({ date }: { date: string }) {
  const holiday = getHoliday(date);
  const weeklyOff = weeklyOffLabel(date);
  if (!holiday && !weeklyOff) return null;

  if (!holiday) {
    return (
      <View style={[styles.banner, styles.weeklyOffBanner]}>
        <Icon name="calendar" size={18} color={colors.primary} />
        <AppText variant="small" color="primary" style={styles.flex}>
          {weeklyOff} · Offices are closed
        </AppText>
      </View>
    );
  }

  const palette = HOLIDAY_KIND_COLORS[holiday.kind];
  return (
    <View style={[styles.banner, { backgroundColor: palette.soft, borderColor: palette.border }]}>
      <View style={[styles.bannerIcon, { backgroundColor: palette.fg }]}>
        <Icon name="calendar" size={16} color={colors.onPrimary} />
      </View>
      <View style={styles.flex}>
        <AppText variant="overline" style={{ color: palette.fg }}>
          {HOLIDAY_KIND_LABEL[holiday.kind]}
          {weeklyOff ? ` · ${weeklyOff}` : ''}
        </AppText>
        <AppText variant="bodyStrong">{holiday.name}</AppText>
        <AppText variant="caption" color="textSecondary">
          {holiday.kind === 'optional'
            ? `Employees may take up to ${HOLIDAY_GO.maxOptionalHolidays} optional holidays a year, with prior permission.`
            : 'Offices are closed.'}
          {holiday.moonDependent ? ' Date may change as per moon sighting.' : ''}
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: sizes.borderWidth,
  },
  bannerIcon: {
    width: 32,
    height: 32,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  weeklyOffBanner: {
    alignItems: 'center',
    backgroundColor: colors.primarySoft,
    borderColor: colors.primarySoft,
  },
});
