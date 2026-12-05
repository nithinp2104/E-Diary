import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon } from '@/components/icon';
import { TrainingArt } from '@/components/illustrations';
import { AppText, FilterChips, ScreenHeader } from '@/components/ui';
import {
  TRAINING_MODES,
  TRAININGS,
  TRAININGS_PERIOD,
  type Training,
  type TrainingMode,
} from '@/features/content/data';
import { cardStyle, colors, radius, sizes, spacing } from '@/theme';

type Filter = 'all' | TrainingMode;

const FILTERS: { id: Filter; label: string }[] = [{ id: 'all', label: 'All' }, ...TRAINING_MODES];
const MODE_LABEL = Object.fromEntries(TRAINING_MODES.map((mode) => [mode.id, mode.label])) as Record<
  TrainingMode,
  string
>;

export default function TrainingsScreen() {
  const insets = useSafeAreaInsets();
  const [filter, setFilter] = useState<Filter>('all');
  const trainings = TRAININGS.filter((training) => filter === 'all' || training.mode === filter);

  return (
    <View style={styles.root}>
      <ScreenHeader title="Our Trainings">
        <FilterChips options={FILTERS} value={filter} onChange={setFilter} />
      </ScreenHeader>

      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + spacing.xxl }]}
        showsVerticalScrollIndicator={false}>
        <AppText variant="small" color="textSecondary">
          {trainings.length} {trainings.length === 1 ? 'programme' : 'programmes'} · {TRAININGS_PERIOD}
        </AppText>

        {trainings.map((training) => (
          <TrainingCard key={training.id} training={training} />
        ))}

        {trainings.length === 0 ? (
          <AppText variant="body" color="textSecondary" align="center" style={styles.empty}>
            No {MODE_LABEL[filter as TrainingMode].toLowerCase()} programmes scheduled.
          </AppText>
        ) : null}
      </ScrollView>
    </View>
  );
}

function TrainingCard({ training }: { training: Training }) {
  return (
    <View style={styles.card}>
      <View style={styles.art}>
        <TrainingArt tone={training.tone} />
        <View style={styles.artTags}>
          <View style={styles.modeTag}>
            <AppText variant="caption" style={styles.tagText}>
              {MODE_LABEL[training.mode]}
            </AppText>
          </View>
          {training.fewSeats ? (
            <View style={styles.seatsTag}>
              <AppText variant="caption" style={[styles.tagText, { color: colors.warning }]}>
                Few seats left
              </AppText>
            </View>
          ) : null}
        </View>
      </View>

      <View style={styles.body}>
        <AppText variant="heading" style={styles.title}>
          {training.title}
        </AppText>
        <AppText variant="small" color="textSecondary">
          {training.summary}
        </AppText>
        <View style={styles.metaRow}>
          <View style={styles.meta}>
            <Icon name="calendar" size={16} color={colors.primary} />
            <AppText variant="small">{training.dateLabel}</AppText>
          </View>
          <View style={[styles.meta, styles.flexShrink]}>
            <Icon name="mapPin" size={16} color={colors.primary} />
            <AppText variant="small" numberOfLines={1} style={styles.flexShrink}>
              {training.venue}
            </AppText>
          </View>
        </View>
        <View style={styles.footer}>
          <Icon name="clock" size={16} color={colors.textMuted} />
          <AppText variant="small" color="textSecondary">
            {training.schedule}
          </AppText>
        </View>
      </View>
    </View>
  );
}

const PAGE = spacing.xl;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flexShrink: {
    flexShrink: 1,
  },
  scroll: {
    width: '100%',
    maxWidth: sizes.maxContentWidth + PAGE * 2,
    alignSelf: 'center',
    padding: PAGE,
    paddingTop: spacing.lg,
    gap: spacing.lg,
  },
  empty: {
    paddingVertical: spacing.huge,
  },
  card: {
    ...cardStyle,
    padding: 0,
    borderRadius: radius.lg,
    overflow: 'hidden',
  },
  art: {
    height: 120,
    padding: spacing.md,
  },
  artTags: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  modeTag: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radius.sm,
    backgroundColor: colors.surface,
  },
  seatsTag: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radius.sm,
    backgroundColor: colors.warningSoft,
  },
  tagText: {
    fontWeight: '700',
    color: colors.text,
  },
  body: {
    padding: spacing.lg,
    gap: spacing.sm,
  },
  title: {
    fontWeight: '700',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    marginTop: spacing.xs,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    borderTopWidth: sizes.borderWidth,
    borderTopColor: colors.border,
    paddingTop: spacing.md,
    marginTop: spacing.xs,
  },
});
