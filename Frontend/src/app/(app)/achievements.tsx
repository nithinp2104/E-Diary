import { useState } from 'react';
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  useWindowDimensions,
  type ImageSourcePropType,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { GradientFill } from '@/components/gradient-fill';
import { Icon } from '@/components/icon';
import { AppText, FilterChips, ScreenHeader } from '@/components/ui';
import {
  ACHIEVEMENT_KINDS,
  ACHIEVEMENTS,
  type Achievement,
  type AchievementKind,
} from '@/features/achievements/data';
import { downloadDocument } from '@/features/gos/utils';
import { cardStyle, colors, fontFamilies, radius, sizes, spacing, tones } from '@/theme';

type Filter = 'all' | AchievementKind;

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  ...ACHIEVEMENT_KINDS.map((kind) => ({ id: kind.id, label: kind.label })),
];

const COUNTS = Object.fromEntries(
  ACHIEVEMENT_KINDS.map((kind) => [kind.id, ACHIEVEMENTS.filter((item) => item.kind === kind.id).length]),
) as Record<AchievementKind, number>;

const HERO_GRADIENT = [colors.hero, colors.splashBackground] as const;

/** The association's milestones and its meetings and representations, with photos where available. */
export default function AchievementsScreen() {
  const insets = useSafeAreaInsets();
  const [filter, setFilter] = useState<Filter>('all');
  const [viewing, setViewing] = useState<ImageSourcePropType | null>(null);

  const kinds = filter === 'all' ? ACHIEVEMENT_KINDS : ACHIEVEMENT_KINDS.filter((kind) => kind.id === filter);

  return (
    <View style={styles.root}>
      <ScreenHeader
        title="Our Achievements"
        subtitle={`${COUNTS.milestone} milestones · ${COUNTS.meeting} meetings & representations`}>
        <FilterChips options={FILTERS} value={filter} onChange={setFilter} />
      </ScreenHeader>

      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + spacing.xxl }]}
        showsVerticalScrollIndicator={false}>
        {filter === 'all' ? <Hero /> : null}

        {kinds.map((kind) => {
          const items = ACHIEVEMENTS.filter((item) => item.kind === kind.id);
          return (
            <View key={kind.id} style={styles.group}>
              <View style={styles.groupHeader}>
                <Icon name={kind.icon} size={18} color={colors.primary} />
                <AppText variant="overline" color="primary">
                  {kind.label}
                </AppText>
              </View>
              <View>
                {items.map((item, index) => (
                  <AchievementCard
                    key={item.id}
                    item={item}
                    last={index === items.length - 1}
                    onOpenPhoto={setViewing}
                  />
                ))}
              </View>
            </View>
          );
        })}

        <AppText variant="caption" color="textMuted" align="center" style={styles.footer}>
          Working together for the dignity and rights of differently abled employees.
        </AppText>
      </ScrollView>

      <PhotoViewer source={viewing} onClose={() => setViewing(null)} />
    </View>
  );
}

function Hero() {
  return (
    <View style={styles.hero}>
      <GradientFill colors={HERO_GRADIENT} />
      <View style={styles.heroRing} />
      <View style={styles.heroBadge}>
        <Icon name="award" size={22} color={colors.hero} />
      </View>
      <AppText variant="title" color="onPrimary" style={styles.serif}>
        What our advocacy has delivered
      </AppText>
      <AppText variant="small" color="onPrimaryMuted" style={styles.reading}>
        Every meeting, representation and order below was pursued on behalf of differently abled employees
        across the AP power utilities.
      </AppText>
      <View style={styles.heroStats}>
        {ACHIEVEMENT_KINDS.map((kind) => (
          <View key={kind.id} style={styles.heroStat}>
            <AppText variant="display" style={[styles.serif, styles.goldText]}>
              {COUNTS[kind.id]}
            </AppText>
            <AppText variant="caption" color="onPrimaryMuted">
              {kind.label}
            </AppText>
          </View>
        ))}
      </View>
    </View>
  );
}

function AchievementCard({
  item,
  last,
  onOpenPhoto,
}: {
  item: Achievement;
  last: boolean;
  onOpenPhoto: (photo: ImageSourcePropType) => void;
}) {
  const tone = tones[item.tone];
  return (
    <View style={styles.row}>
      <View style={styles.rail}>
        <View style={[styles.dot, { backgroundColor: tone.solid }]}>
          <Icon name={item.icon} size={16} color={colors.onPrimary} />
        </View>
        {last ? null : <View style={styles.line} />}
      </View>

      <View style={[styles.card, { borderTopColor: tone.solid }]}>
        <View style={styles.cardTop}>
          <View style={[styles.orgPill, { backgroundColor: tone.from }]}>
            <AppText variant="caption" numberOfLines={1} style={[styles.bold, { color: tone.fg }]}>
              {item.org}
            </AppText>
          </View>
          {item.when ? (
            <View style={styles.when}>
              <Icon name="calendar" size={12} color={colors.textMuted} />
              <AppText variant="caption" color="textMuted">
                {item.when}
              </AppText>
            </View>
          ) : null}
        </View>

        <AppText variant="heading" style={styles.serif}>
          {item.title}
        </AppText>
        <AppText variant="small" color="textSecondary" style={styles.reading}>
          {item.text}
        </AppText>

        {item.stats ? (
          <View style={styles.stats}>
            {item.stats.map((stat) => (
              <View key={stat.label} style={[styles.stat, { backgroundColor: tone.from }]}>
                <AppText variant="title" style={[styles.serif, { color: tone.fg }]}>
                  {stat.value}
                </AppText>
                <AppText variant="caption" style={{ color: tone.fg }}>
                  {stat.label}
                </AppText>
              </View>
            ))}
          </View>
        ) : null}

        {item.photos?.length ? (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.photos}>
            {item.photos.map((photo, index) => (
              <Pressable
                key={index}
                accessibilityRole="imagebutton"
                accessibilityLabel={`Open photo ${index + 1} of ${item.title}`}
                onPress={() => onOpenPhoto(photo)}
                style={({ pressed }) => pressed && styles.pressed}>
                <Image source={photo} style={styles.thumb} resizeMode="cover" />
              </Pressable>
            ))}
          </ScrollView>
        ) : null}

        {item.pdfPath ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Download ${item.title} PDF`}
            onPress={() => void downloadDocument(item.pdfPath!)}
            style={({ pressed }) => [styles.pdf, pressed && styles.pressed]}>
            <Icon name="download" size={16} color={colors.primary} />
            <AppText variant="label" color="primary">
              Download order (PDF)
            </AppText>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

function PhotoViewer({ source, onClose }: { source: ImageSourcePropType | null; onClose: () => void }) {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  return (
    <Modal visible={source !== null} transparent animationType="fade" onRequestClose={onClose} statusBarTranslucent>
      <View style={styles.viewer}>
        {source ? (
          <Image source={source} style={{ width, height: height * 0.8 }} resizeMode="contain" />
        ) : null}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close photo"
          onPress={onClose}
          hitSlop={spacing.sm}
          style={({ pressed }) => [styles.viewerClose, { top: insets.top + spacing.md }, pressed && styles.pressed]}>
          <Icon name="close" color={colors.onPrimary} />
        </Pressable>
      </View>
    </Modal>
  );
}

const PAGE = spacing.xl;
const DOT = 32;
const THUMB = 96;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    width: '100%',
    maxWidth: sizes.maxContentWidth + PAGE * 2,
    alignSelf: 'center',
    padding: PAGE,
    paddingTop: spacing.lg,
    gap: spacing.lg,
  },
  serif: {
    fontFamily: fontFamilies.serif,
  },
  reading: {
    lineHeight: 20,
  },
  bold: {
    fontWeight: '700',
  },
  goldText: {
    color: tones.gold.solid,
  },
  pressed: {
    opacity: 0.7,
  },

  // Hero
  hero: {
    borderRadius: radius.lg,
    overflow: 'hidden',
    padding: spacing.xl,
    gap: spacing.sm,
    borderTopWidth: 3,
    borderTopColor: tones.gold.solid,
  },
  heroRing: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: radius.pill,
    borderWidth: 24,
    borderColor: colors.heroDecor,
    top: -70,
    right: -60,
  },
  heroBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: tones.gold.solid,
    marginBottom: spacing.xs,
  },
  heroStats: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.sm,
  },
  heroStat: {
    flex: 1,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: 'rgba(255, 255, 255, 0.10)',
  },

  // Groups and timeline
  group: {
    gap: spacing.md,
  },
  groupHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  rail: {
    width: DOT,
    alignItems: 'center',
  },
  dot: {
    width: DOT,
    height: DOT,
    borderRadius: DOT / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  line: {
    flex: 1,
    width: 2,
    backgroundColor: colors.border,
  },
  card: {
    ...cardStyle,
    flex: 1,
    gap: spacing.xs,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderTopWidth: 3,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
    marginBottom: spacing.xs,
  },
  orgPill: {
    flexShrink: 1,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  when: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  stats: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  stat: {
    flexGrow: 1,
    flexBasis: 90,
    padding: spacing.sm,
    borderRadius: radius.md,
  },
  photos: {
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  thumb: {
    width: THUMB,
    height: THUMB,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceMuted,
  },
  pdf: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: spacing.xs,
    marginTop: spacing.sm,
    paddingVertical: spacing.xs,
  },
  footer: {
    marginTop: spacing.sm,
  },

  // Photo viewer
  viewer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.92)',
  },
  viewerClose: {
    position: 'absolute',
    right: spacing.lg,
    width: sizes.minTouchTarget,
    height: sizes.minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
