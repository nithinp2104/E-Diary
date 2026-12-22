import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Icon } from '@/components/icon';
import { AppText, ErrorMessage } from '@/components/ui';
import { cardStyle, colors, radius, sizes, spacing } from '@/theme';

import { HOLIDAY_GO } from '../data';
import { downloadHolidayPdf } from '../utils';

/** Card with the source order and a button that downloads its PDF. */
export function HolidayPdfCard({ title }: { title: string }) {
  const [error, setError] = useState<string | null>(null);

  const download = async () => {
    setError(null);
    try {
      await downloadHolidayPdf();
    } catch {
      setError('Could not open the calendar PDF. Check your connection and try again.');
    }
  };

  return (
    <View style={styles.wrap}>
      <View style={styles.card}>
        <View style={styles.icon}>
          <Icon name="fileText" size={22} color={colors.onPrimary} />
        </View>
        <View style={styles.flex}>
          <AppText variant="bodyStrong">{title}</AppText>
          <AppText variant="caption" color="textSecondary">
            {HOLIDAY_GO.reference}
          </AppText>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Download ${title}`}
          onPress={() => void download()}
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
          <Icon name="download" size={16} color={colors.onAccent} />
          <AppText variant="label" style={styles.buttonText}>
            Download
          </AppText>
        </Pressable>
      </View>
      <ErrorMessage message={error} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: spacing.sm,
  },
  flex: {
    flex: 1,
  },
  card: {
    ...cardStyle,
    padding: spacing.md,
    borderRadius: radius.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  icon: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    minHeight: sizes.buttonHeightSm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    backgroundColor: colors.accent,
  },
  buttonText: {
    color: colors.onAccent,
  },
  pressed: {
    opacity: 0.7,
  },
});
