import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState, type ReactNode } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppDrawer } from '@/components/app-drawer';
import { Avatar } from '@/components/avatar';
import { BrandLogo } from '@/components/brand-logo';
import { Icon, type IconName } from '@/components/icon';
import { CampusIllustration } from '@/components/illustrations';
import { AppButton, AppText, ArrowLink, SectionLabel, Tag } from '@/components/ui';
import { useAuth } from '@/features/auth';
import { upcomingGeneralHolidays } from '@/features/holidays';
import { formatShortDate, MONTH_NAMES, todayKey } from '@/features/notes';
import {
  ANNOUNCEMENTS,
  BANNERS,
  DEPARTMENTS,
  MISSION,
  TRAININGS,
} from '@/features/content/data';
import { COMPANY_BODY, isNamed, memberTone, STATE_BODY, type NamedMember } from '@/features/organisation/data';
import { cardStyle, colors, radius, sizes, spacing } from '@/theme';

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function greetingFor(date: Date) {
  const hour = date.getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

/** President and Secretary of APEDAEWA. */
const LEADERS = STATE_BODY.slice(0, 2);
/** Company Body bearers whose names are known. */
const HEADS = Object.values(COMPANY_BODY).flat().filter(isNamed);
const NEXT_TRAINING = TRAININGS[0];

export default function HomeScreen() {
  const { user } = useAuth();
  const insets = useSafeAreaInsets();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [now] = useState(() => new Date());
  const name = user?.name ?? 'there';
  const firstName = name.trim().split(/\s+/)[0];

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />

      <View style={[styles.topBar, { paddingTop: insets.top + spacing.sm }]}>
        <View style={styles.topBarInner}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Open menu"
            onPress={() => setIsDrawerOpen(true)}
            style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}>
            <Icon name="menu" />
          </Pressable>
          <View style={styles.brand}>
            <View style={styles.brandTile}>
              <BrandLogo size={sizes.brandMark - spacing.md} gapColor={colors.primary} />
            </View>
            <AppText variant="heading">E-Diary</AppText>
          </View>
          <View style={styles.flex} />
          <View style={styles.iconButton} accessibilityLabel="Notifications, new items" accessibilityRole="image">
            <Icon name="bell" />
            <View style={styles.bellDot} />
          </View>
          <Pressable accessibilityRole="button" accessibilityLabel="Open profile menu" onPress={() => setIsDrawerOpen(true)}>
            <Avatar name={name} tone="maroon" initialsSize={13} style={styles.topAvatar} />
          </Pressable>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + spacing.xxl }]}
        showsVerticalScrollIndicator={false}>
        <View style={styles.greeting}>
          <AppText variant="small" color="textSecondary">
            {DAYS[now.getDay()]}, {now.getDate()} {MONTHS[now.getMonth()]}
          </AppText>
          <AppText variant="title" accessibilityRole="header">
            {greetingFor(now)}, {firstName}
          </AppText>
        </View>

        <BannerCarousel />

        {/* Our Organisation */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <AppText variant="heading" style={styles.sectionTitle}>
              Our Organisation
            </AppText>
            <Pressable accessibilityRole="link" hitSlop={spacing.sm} onPress={() => router.push('/organisation')}>
              <AppText variant="link">View all</AppText>
            </Pressable>
          </View>

          <SectionLabel label="State Body" rule={false} />
          <View style={styles.leaderRow}>
            {LEADERS.map((person) => (
              <LeaderCard key={person.id} person={person} />
            ))}
          </View>

          <SectionLabel label="Company Body" rule={false} />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.bleed}
            contentContainerStyle={styles.headRow}>
            {HEADS.map((person) => (
              <HeadCard key={person.id} person={person} />
            ))}
          </ScrollView>

          <AppButton
            variant="secondary"
            title="View full organisation"
            onPress={() => router.push('/organisation')}
          />
        </View>

        {/* Explore */}
        <View style={styles.section}>
          <AppText variant="heading" style={styles.sectionTitle}>
            Explore
          </AppText>

          <Pressable onPress={() => router.push('/mission')} style={styles.missionCard} accessibilityRole="button">
            <View style={[styles.missionRing, styles.missionRingOuter]} />
            <View style={[styles.missionRing, styles.missionRingInner]} />
            <AppText variant="overline" color="onPrimaryMuted">
              Our mission
            </AppText>
            <AppText variant="heading" color="onPrimary" style={styles.missionText}>
              {MISSION.statement}
            </AppText>
            <ArrowLink onPress={() => router.push('/mission')} color={colors.onPrimary} />
          </Pressable>

          <ExploreCard icon="graduation" title="Our Trainings" meta={`${TRAININGS.length} programmes`}>
            <View style={styles.trainingRow}>
              <View style={styles.dateBlock}>
                <AppText variant="caption" color="primary" style={styles.bold}>
                  {NEXT_TRAINING.start.month}
                </AppText>
                <AppText variant="title" color="primary">
                  {NEXT_TRAINING.start.day}
                </AppText>
              </View>
              <View style={styles.flex}>
                <AppText variant="label" numberOfLines={2}>
                  {NEXT_TRAINING.title}
                </AppText>
                <AppText variant="caption" color="textSecondary" numberOfLines={1}>
                  {NEXT_TRAINING.schedule.split(' · ')[0]} · {NEXT_TRAINING.venue}
                </AppText>
              </View>
            </View>
            <ArrowLink onPress={() => router.push('/trainings')} />
          </ExploreCard>

          <ExploreCard icon="building" title="Departments" meta={`${DEPARTMENTS.length} departments`}>
            <AppText variant="small" color="textSecondary">
              {DEPARTMENTS.map((department) => department.name.split(' ')[0]).join(', ')} — contacts and resources in
              one place.
            </AppText>
            <ArrowLink onPress={() => router.push('/departments')} />
          </ExploreCard>

          <ExploreCard
            icon="fileText"
            title="GOs & Announcements"
            right={<Tag label={`${ANNOUNCEMENTS.length} new`} tone="danger" />}>
            {ANNOUNCEMENTS.map((item, index) => (
              <View key={item.id} style={[styles.announcement, index > 0 && styles.announcementBorder]}>
                <AppText variant="overline" color="primary">
                  {item.meta}
                </AppText>
                <AppText variant="label">{item.title}</AppText>
              </View>
            ))}
          </ExploreCard>

          <ExploreCard icon="book" title="My Diary 2027" right={<Tag label="Private" tone="primary" />}>
            <AppText variant="small" color="textSecondary">
              Pick any date in 2027 to write a note. Only you can see what you save.
            </AppText>
            <ArrowLink label="Open my diary" onPress={() => router.push('/calendar')} />
          </ExploreCard>

          <ExploreCard
            icon="calendar"
            title="APTRANSCO Calendar"
            right={<ArrowLink label="View all" onPress={() => router.push('/aptransco-calendar')} />}>
            <View style={styles.holidayRow}>
              {nextHolidays().map((holiday, index) => {
                const featured = index === 0;
                return (
                  <View key={holiday.id} style={[styles.holiday, featured && styles.holidayFeatured]}>
                    <AppText variant="overline" color={featured ? 'onPrimaryMuted' : 'primary'}>
                      {holiday.label}
                    </AppText>
                    <AppText variant="title" color={featured ? 'onPrimary' : 'primary'}>
                      {holiday.date}
                    </AppText>
                    <AppText variant="caption" color={featured ? 'onPrimaryMuted' : 'textSecondary'}>
                      {holiday.name}
                    </AppText>
                  </View>
                );
              })}
            </View>
          </ExploreCard>
        </View>

        <AppText variant="caption" color="textMuted" align="center">
          Sample content · managed by your organisation
        </AppText>
      </ScrollView>

      <AppDrawer visible={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
    </View>
  );
}

/** Next two general holidays from the 2027 GO, shaped for the home card. */
function nextHolidays() {
  return upcomingGeneralHolidays(todayKey(), 2).map((holiday, index) => {
    const [weekday] = formatShortDate(holiday.date).split(' · ');
    return {
      id: holiday.date,
      label: index === 0 ? `Next · ${weekday}` : weekday,
      date: `${Number(holiday.date.slice(8, 10))} ${MONTH_NAMES[Number(holiday.date.slice(5, 7)) - 1].slice(0, 3)}`,
      name: holiday.name,
    };
  });
}

function BannerCarousel() {
  const [width, setWidth] = useState(0);
  const [index, setIndex] = useState(0);

  const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (!width) return;
    const next = Math.round(event.nativeEvent.contentOffset.x / width);
    if (next !== index) setIndex(next);
  };

  return (
    <View style={styles.banner} onLayout={(event) => setWidth(event.nativeEvent.layout.width)}>
      {width > 0 ? (
        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={onScroll}
          scrollEventThrottle={16}>
          {BANNERS.map((banner) => (
            <View key={banner.id} style={[styles.slide, { width }]} accessible accessibilityLabel={`${banner.tag}: ${banner.title}`}>
              <CampusIllustration tone={banner.tone} />
              <View style={styles.slideText}>
                <View style={styles.slideTag}>
                  <AppText variant="overline" color="onPrimary">
                    {banner.tag}
                  </AppText>
                </View>
                <AppText variant="heading" color="onPrimary" numberOfLines={2}>
                  {banner.title}
                </AppText>
              </View>
            </View>
          ))}
        </ScrollView>
      ) : null}
      <View style={styles.dots} pointerEvents="none">
        {BANNERS.map((banner, dotIndex) => (
          <View key={banner.id} style={[styles.dot, dotIndex === index && styles.dotActive]} />
        ))}
      </View>
    </View>
  );
}

function LeaderCard({ person }: { person: NamedMember }) {
  return (
    <View style={styles.leaderCard}>
      <Avatar name={person.name} tone={memberTone(person)} photo={person.photo} initialsSize={34} style={styles.leaderPhoto} />
      <View style={styles.leaderInfo}>
        <AppText variant="label" numberOfLines={2}>
          {person.name}
        </AppText>
        <AppText variant="caption" color="textSecondary" numberOfLines={1}>
          {person.role}
        </AppText>
      </View>
    </View>
  );
}

function HeadCard({ person }: { person: NamedMember }) {
  return (
    <View style={styles.headCard}>
      <Avatar name={person.name} tone={memberTone(person)} photo={person.photo} initialsSize={18} style={styles.headPhoto} />
      <AppText variant="label" align="center" numberOfLines={1}>
        {person.name}
      </AppText>
      <AppText variant="caption" color="textSecondary" align="center" numberOfLines={2}>
        {person.role} · {person.utility}
      </AppText>
    </View>
  );
}

function ExploreCard({
  icon,
  title,
  meta,
  right,
  children,
}: {
  icon: IconName;
  title: string;
  meta?: string;
  right?: ReactNode;
  children: ReactNode;
}) {
  return (
    <View style={styles.exploreCard}>
      <View style={styles.exploreHeader}>
        <View style={styles.exploreIcon}>
          <Icon name={icon} size={20} color={colors.primary} />
        </View>
        <AppText variant="bodyStrong" style={styles.flex}>
          {title}
        </AppText>
        {meta ? (
          <AppText variant="caption" color="textSecondary">
            {meta}
          </AppText>
        ) : null}
        {right}
      </View>
      {children}
    </View>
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
  bold: {
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.6,
  },
  topBar: {
    backgroundColor: colors.surface,
    borderBottomWidth: sizes.borderWidth,
    borderBottomColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm,
  },
  topBarInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    width: '100%',
    maxWidth: sizes.maxContentWidth + PAGE * 2,
    alignSelf: 'center',
  },
  iconButton: {
    width: sizes.minTouchTarget,
    height: sizes.minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  brandTile: {
    width: sizes.brandMark,
    height: sizes.brandMark,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bellDot: {
    position: 'absolute',
    top: 10,
    right: 11,
    width: 9,
    height: 9,
    borderRadius: radius.pill,
    backgroundColor: colors.danger,
    borderWidth: 1.5,
    borderColor: colors.surface,
  },
  topAvatar: {
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    marginLeft: spacing.xs,
  },
  scroll: {
    width: '100%',
    maxWidth: sizes.maxContentWidth + PAGE * 2,
    alignSelf: 'center',
    paddingHorizontal: PAGE,
    paddingTop: spacing.lg,
    gap: spacing.xxl,
  },
  greeting: {
    gap: spacing.xxs,
    marginBottom: -spacing.sm,
  },
  banner: {
    height: 180,
    borderRadius: radius.lg,
    overflow: 'hidden',
    backgroundColor: colors.primarySoft,
  },
  slide: {
    height: '100%',
    justifyContent: 'flex-end',
  },
  slideText: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
    gap: spacing.xs,
  },
  slideTag: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radius.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  dots: {
    position: 'absolute',
    bottom: spacing.sm,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
  dotActive: {
    width: 18,
    backgroundColor: colors.accent,
  },
  section: {
    gap: spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    fontWeight: '700',
  },
  leaderRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  leaderCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: sizes.borderWidth,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  leaderPhoto: {
    width: '100%',
    aspectRatio: 4 / 3,
  },
  leaderInfo: {
    padding: spacing.md,
    gap: spacing.xxs,
  },
  bleed: {
    marginHorizontal: -PAGE,
  },
  headRow: {
    paddingHorizontal: PAGE,
    gap: spacing.md,
  },
  headCard: {
    width: 132,
    alignItems: 'center',
    gap: spacing.xxs,
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: sizes.borderWidth,
    borderColor: colors.border,
  },
  headPhoto: {
    width: 56,
    height: 56,
    borderRadius: radius.pill,
    marginBottom: spacing.xs,
  },
  missionCard: {
    backgroundColor: colors.hero,
    borderRadius: radius.lg,
    padding: spacing.xl,
    gap: spacing.sm,
    overflow: 'hidden',
  },
  missionRing: {
    position: 'absolute',
    borderRadius: radius.pill,
    borderWidth: 14,
    borderColor: colors.heroDecor,
  },
  missionRingOuter: {
    width: 150,
    height: 150,
    top: -50,
    right: -50,
  },
  missionRingInner: {
    width: 80,
    height: 80,
    top: -15,
    right: -15,
  },
  missionText: {
    fontWeight: '700',
  },
  exploreCard: {
    ...cardStyle,
    padding: spacing.lg,
    borderRadius: radius.lg,
    gap: spacing.md,
  },
  exploreHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  exploreIcon: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    backgroundColor: colors.infoSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  trainingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.background,
  },
  dateBlock: {
    alignItems: 'center',
    minWidth: 40,
  },
  announcement: {
    gap: spacing.xxs,
    paddingVertical: spacing.xs,
  },
  announcementBorder: {
    borderTopWidth: sizes.borderWidth,
    borderTopColor: colors.border,
    paddingTop: spacing.md,
  },
  holidayRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  holiday: {
    flex: 1,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.infoSoft,
  },
  holidayFeatured: {
    backgroundColor: colors.primary,
  },
});
