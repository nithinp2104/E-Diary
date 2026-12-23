import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import type { ReactNode } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { GradientFill } from '@/components/gradient-fill';
import { Icon } from '@/components/icon';
import { AppText } from '@/components/ui';
import { downloadDocument } from '@/features/gos/utils';
import { ACHIEVEMENTS, type Achievement } from '@/features/achievements/data';
import {
  CHALLENGES,
  CLOSING_STATEMENT,
  COMMITMENT,
  JUDGMENTS,
  LEGAL_GROUPS,
  LEGAL_NOTE,
  MISSION_HEADER,
  MISSION_SUMMARY,
  MISSION_UTILITIES,
  OBJECTIVE_GROUPS,
  OFFICIAL_LINKS,
  PURPOSE,
  PURPOSE_STATEMENT,
  type ObjectiveGroup,
} from '@/features/mission/data';
import { ASSOCIATION } from '@/features/organisation/data';
import { cardStyle, colors, fontFamilies, radius, sizes, spacing, tones } from '@/theme';

const DEEP_GRADIENT = [colors.hero, colors.splashBackground] as const;
const MILESTONES = ACHIEVEMENTS.filter((item) => item.kind === 'milestone');

export default function MissionScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <ScrollView
        contentContainerStyle={{ paddingBottom: insets.bottom + spacing.xxl }}
        showsVerticalScrollIndicator={false}>
        {/* ─── Hero ─────────────────────────────────────────────── */}
        <View style={[styles.hero, { paddingTop: insets.top + spacing.md }]}>
          <GradientFill colors={DEEP_GRADIENT} />
          <View style={[styles.ring, styles.ringLarge]} />
          <View style={[styles.ring, styles.ringSmall]} />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={() => (router.canGoBack() ? router.back() : router.replace('/home'))}
            style={({ pressed }) => [styles.back, pressed && styles.pressed]}>
            <Icon name="chevronLeft" />
          </Pressable>
          <View style={styles.heroText}>
            <AppText variant="overline" color="onPrimaryMuted">
              {ASSOCIATION.shortName}
            </AppText>
            <AppText variant="display" color="onPrimary" accessibilityRole="header" style={styles.heroTitle}>
              Our Mission
            </AppText>
            <AppText variant="body" color="onPrimary" style={styles.heroName}>
              {ASSOCIATION.name}
            </AppText>
            <View style={styles.heroBadge}>
              <AppText variant="caption" style={styles.heroBadgeText}>
                Established {MISSION_HEADER.established} · {MISSION_HEADER.place}
              </AppText>
            </View>
          </View>
        </View>

        <View style={styles.content}>
          {/* ─── Summary ──────────────────────────────────────── */}
          <View style={[styles.card, styles.summary]}>
            <View style={styles.summaryHead}>
              <View style={styles.goldBar} />
              <AppText variant="overline" color="primary">
                At a glance
              </AppText>
            </View>
            <AppText variant="body" style={styles.reading}>
              {MISSION_SUMMARY.text}
            </AppText>

            <View style={styles.stats}>
              {MISSION_SUMMARY.stats.map((stat, index) => (
                <View key={stat.label} style={[styles.stat, index > 0 && styles.statDivider]}>
                  <AppText variant="title" color="primary" style={styles.serif}>
                    {stat.value}
                  </AppText>
                  <AppText variant="caption" color="textMuted">
                    {stat.label}
                  </AppText>
                </View>
              ))}
            </View>

            <View style={styles.highlights}>
              {MISSION_SUMMARY.highlights.map((item) => (
                <View key={item} style={styles.highlight}>
                  <View style={styles.check}>
                    <Icon name="squareCheck" size={14} color={colors.onAccent} />
                  </View>
                  <AppText variant="small" style={styles.flex}>
                    {item}
                  </AppText>
                </View>
              ))}
            </View>
          </View>

          {/* ─── Core commitment ──────────────────────────────── */}
          <View style={styles.commitment}>
            <GradientFill colors={DEEP_GRADIENT} />
            <View style={[styles.ring, styles.ringCorner]} />
            <AppText variant="overline" color="onPrimaryMuted" align="center">
              Our commitment
            </AppText>
            {COMMITMENT.map((pair) => (
              <View key={pair.but} style={styles.pair}>
                <AppText variant="small" color="onPrimaryMuted" style={styles.pairNot}>
                  Not <AppText variant="small" color="onPrimaryMuted" style={styles.strike}>{pair.not}</AppText>
                </AppText>
                <Icon name="arrowRight" size={16} color={colors.accent} />
                <AppText variant="heading" style={styles.pairBut}>
                  {pair.but}
                </AppText>
              </View>
            ))}
          </View>

          {/* ─── 01 Purpose ───────────────────────────────────── */}
          <SectionHeader no="01" title="Why we exist" subtitle="Purpose of establishment" />

          <View style={styles.chips}>
            {CHALLENGES.map((item) => (
              <View key={item} style={styles.chip}>
                <AppText variant="caption" color="danger" style={styles.bold}>
                  {item}
                </AppText>
              </View>
            ))}
          </View>

          {PURPOSE.map((point) => (
            <View key={point.title} style={[styles.card, styles.purpose]}>
              <View style={styles.iconTile}>
                <Icon name={point.icon} color={colors.primary} />
              </View>
              <View style={styles.flex}>
                <AppText variant="bodyStrong">{point.title}</AppText>
                <AppText variant="small" color="textSecondary" style={styles.readingSmall}>
                  {point.text}
                </AppText>
              </View>
            </View>
          ))}

          <View style={styles.quoteCard}>
            <AppText style={styles.quoteMark}>“</AppText>
            <AppText variant="bodyStrong" style={[styles.reading, styles.serif]}>
              {PURPOSE_STATEMENT}
            </AppText>
          </View>

          <View style={styles.utilities}>
            {MISSION_UTILITIES.map((utility) => (
              <View key={utility} style={styles.utility}>
                <Icon name="building" size={14} color={colors.primary} />
                <AppText variant="caption" color="primary" style={styles.bold}>
                  {utility}
                </AppText>
              </View>
            ))}
          </View>

          {/* ─── 02 Objectives ────────────────────────────────── */}
          <SectionHeader no="02" title="Aims & objectives" subtitle="15 goals in four areas" />
          {OBJECTIVE_GROUPS.map((group) => (
            <ObjectiveCard key={group.id} group={group} />
          ))}

          {/* ─── 03 Legal foundation ──────────────────────────── */}
          <SectionHeader no="03" title="Legal foundation" subtitle="Laws and orders behind our demands" />
          {LEGAL_GROUPS.map((group) => (
            <View key={group.title} style={[styles.card, styles.legalCard]}>
              <AppText variant="label" color="primary" style={styles.legalTitle}>
                {group.title}
              </AppText>
              {group.items.map((item, index) => (
                <View key={item.ref} style={[styles.legalRow, index > 0 && styles.rowBorder]}>
                  <View style={styles.refPill}>
                    <AppText variant="caption" color="primary" style={styles.bold}>
                      {item.ref}
                    </AppText>
                  </View>
                  <AppText variant="small" color="textSecondary" style={styles.readingSmall}>
                    {item.text}
                  </AppText>
                </View>
              ))}
            </View>
          ))}

          <View style={[styles.card, styles.legalCard]}>
            <View style={styles.rowCenter}>
              <Icon name="book" size={18} color={colors.primary} />
              <AppText variant="label" color="primary" style={styles.legalTitle}>
                Supreme Court judgments
              </AppText>
            </View>
            {JUDGMENTS.map((item, index) => (
              <View key={item.ref} style={[styles.legalRow, index > 0 && styles.rowBorder]}>
                <AppText variant="bodyStrong" style={styles.italic}>
                  {item.ref}
                </AppText>
                <AppText variant="small" color="textSecondary">
                  {item.text}
                </AppText>
              </View>
            ))}
          </View>

          <View style={styles.note}>
            <Icon name="eye" size={18} color={colors.warning} />
            <AppText variant="small" color="textSecondary" style={styles.flex}>
              {LEGAL_NOTE}
            </AppText>
          </View>

          {OFFICIAL_LINKS.map((link) => (
            <Pressable
              key={link.url}
              accessibilityRole="link"
              accessibilityLabel={`Open ${link.label}`}
              onPress={() => void Linking.openURL(link.url)}
              style={({ pressed }) => [styles.card, styles.linkRow, pressed && styles.pressed]}>
              <View style={styles.iconTile}>
                <Icon name="fileText" size={20} color={colors.primary} />
              </View>
              <View style={styles.flex}>
                <AppText variant="label">{link.label}</AppText>
                <AppText variant="caption" color="textMuted">
                  Official source · {link.source}
                </AppText>
              </View>
              <Icon name="arrowRight" size={18} color={colors.primary} />
            </Pressable>
          ))}

          {/* ─── 04 Achievements ──────────────────────────────── */}
          <SectionHeader no="04" title="Achievements" subtitle="What our advocacy has delivered" />
          <Pressable
            accessibilityRole="link"
            onPress={() => router.push('/gos')}
            style={({ pressed }) => [styles.card, styles.linkRow, pressed && styles.pressed]}>
            <View style={styles.iconTile}>
              <Icon name="fileText" size={20} color={colors.primary} />
            </View>
            <View style={styles.flex}>
              <AppText variant="label">GOs, Acts & judgments</AppText>
              <AppText variant="caption" color="textMuted">
                Summaries and PDFs of every order we rely on
              </AppText>
            </View>
            <Icon name="arrowRight" size={18} color={colors.primary} />
          </Pressable>
          <View style={styles.timeline}>
            {MILESTONES.map((item, index) => (
              <AchievementItem key={item.id} item={item} last={index === MILESTONES.length - 1} />
            ))}
          </View>
          <Pressable
            accessibilityRole="link"
            onPress={() => router.push('/achievements')}
            style={({ pressed }) => [styles.card, styles.linkRow, pressed && styles.pressed]}>
            <View style={styles.iconTile}>
              <Icon name="award" size={20} color={colors.primary} />
            </View>
            <View style={styles.flex}>
              <AppText variant="label">View all {ACHIEVEMENTS.length} achievements</AppText>
              <AppText variant="caption" color="textMuted">
                Milestones, meetings and representations
              </AppText>
            </View>
            <Icon name="arrowRight" size={18} color={colors.primary} />
          </Pressable>

          {/* ─── Closing ──────────────────────────────────────── */}
          <View style={styles.closing}>
            <GradientFill colors={DEEP_GRADIENT} />
            <View style={[styles.ring, styles.ringCorner]} />
            <Icon name="target" size={28} color={colors.accent} />
            <AppText variant="overline" color="onPrimaryMuted" align="center">
              Our objective
            </AppText>
            <AppText variant="bodyStrong" color="onPrimary" align="center" style={[styles.reading, styles.serif]}>
              {CLOSING_STATEMENT}
            </AppText>
          </View>

          <AppText variant="caption" color="textMuted" align="center">
            {ASSOCIATION.shortName} · Established {MISSION_HEADER.established}
          </AppText>
        </View>
      </ScrollView>
    </View>
  );
}

function SectionHeader({ no, title, subtitle }: { no: string; title: string; subtitle: string }): ReactNode {
  return (
    <View style={styles.sectionHeader}>
      <AppText style={styles.sectionNo}>{no}</AppText>
      <View style={styles.flex}>
        <AppText variant="title" accessibilityRole="header" style={styles.serif}>
          {title}
        </AppText>
        <AppText variant="small" color="textMuted">
          {subtitle}
        </AppText>
      </View>
    </View>
  );
}

function AchievementItem({ item, last }: { item: Achievement; last: boolean }) {
  const tone = tones[item.tone];
  return (
    <View style={styles.timelineRow}>
      <View style={styles.timelineRail}>
        <View style={[styles.timelineDot, { backgroundColor: tone.solid }]}>
          <Icon name={item.icon} size={16} color={colors.onPrimary} />
        </View>
        {last ? null : <View style={styles.timelineLine} />}
      </View>
      <View style={[styles.card, styles.achievement]}>
        <AppText variant="overline" style={{ color: tone.solidDeep }}>
          {item.when}
        </AppText>
        <AppText variant="heading" style={styles.serif}>
          {item.title}
        </AppText>
        <AppText variant="small" color="textSecondary" style={styles.readingSmall}>
          {item.text}
        </AppText>
        {item.stats ? (
          <View style={styles.achievementStats}>
            {item.stats.map((stat) => (
              <View key={stat.label} style={[styles.achievementStat, { backgroundColor: tone.from }]}>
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
        {item.pdfPath ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Download ${item.title} PDF`}
            onPress={() => void downloadDocument(item.pdfPath!)}
            style={({ pressed }) => [styles.achievementPdf, pressed && styles.pressed]}>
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

function ObjectiveCard({ group }: { group: ObjectiveGroup }) {
  const tone = tones[group.tone];
  return (
    <View style={[styles.card, styles.objectiveCard]}>
      <View style={[styles.objectiveHead, { backgroundColor: tone.from }]}>
        <View style={[styles.objectiveIcon, { backgroundColor: tone.solid }]}>
          <Icon name={group.icon} size={18} color={colors.onPrimary} />
        </View>
        <AppText variant="bodyStrong" style={[styles.flex, { color: tone.fg }]}>
          {group.title}
        </AppText>
        <AppText variant="caption" style={[styles.bold, { color: tone.fg }]}>
          {group.items.length}
        </AppText>
      </View>
      {group.items.map((item, index) => (
        <View key={item.no} style={[styles.objective, index > 0 && styles.rowBorder]}>
          <View style={[styles.number, { borderColor: tone.solid }]}>
            <AppText variant="caption" style={[styles.bold, { color: tone.solid }]}>
              {item.no}
            </AppText>
          </View>
          <View style={styles.flex}>
            <AppText variant="label">{item.title}</AppText>
            <AppText variant="small" color="textSecondary" style={styles.readingSmall}>
              {item.text}
            </AppText>
          </View>
        </View>
      ))}
    </View>
  );
}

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
  italic: {
    fontStyle: 'italic',
  },
  serif: {
    fontFamily: fontFamilies.serif,
  },
  pressed: {
    opacity: 0.7,
  },
  rowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  rowBorder: {
    borderTopWidth: sizes.borderWidth,
    borderTopColor: colors.border,
  },

  // Hero
  hero: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.huge + spacing.xxl,
    overflow: 'hidden',
  },
  ring: {
    position: 'absolute',
    borderRadius: radius.pill,
    borderColor: 'rgba(245, 180, 0, 0.22)',
  },
  ringLarge: {
    width: 280,
    height: 280,
    borderWidth: 36,
    right: -110,
    top: -70,
  },
  ringSmall: {
    width: 120,
    height: 120,
    borderWidth: 14,
    left: -40,
    bottom: -30,
  },
  ringCorner: {
    width: 160,
    height: 160,
    borderWidth: 22,
    right: -60,
    top: -60,
  },
  back: {
    width: sizes.minTouchTarget,
    height: sizes.minTouchTarget,
    borderRadius: radius.md,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroText: {
    gap: spacing.sm,
    marginTop: spacing.xxxl,
  },
  heroTitle: {
    fontFamily: fontFamilies.serif,
    fontSize: 34,
    lineHeight: 40,
  },
  heroName: {
    opacity: 0.92,
    lineHeight: 22,
  },
  heroBadge: {
    alignSelf: 'flex-start',
    marginTop: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    backgroundColor: colors.accent,
  },
  heroBadgeText: {
    color: colors.onAccent,
    fontWeight: '700',
  },

  content: {
    width: '100%',
    maxWidth: sizes.maxContentWidth + spacing.xl * 2,
    alignSelf: 'center',
    paddingHorizontal: spacing.xl,
    gap: spacing.lg,
  },
  card: {
    ...cardStyle,
    padding: spacing.lg,
    borderRadius: radius.lg,
  },
  reading: {
    lineHeight: 24,
  },
  readingSmall: {
    lineHeight: 20,
  },

  // Summary
  summary: {
    marginTop: -spacing.huge,
    gap: spacing.lg,
    borderTopWidth: 4,
    borderTopColor: colors.accent,
  },
  summaryHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  goldBar: {
    width: 18,
    height: 3,
    borderRadius: 2,
    backgroundColor: colors.accent,
  },
  stats: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceMuted,
    borderRadius: radius.md,
    borderWidth: sizes.borderWidth,
    borderColor: colors.border,
    paddingVertical: spacing.md,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    borderLeftWidth: sizes.borderWidth,
    borderLeftColor: colors.border,
  },
  highlights: {
    gap: spacing.sm,
  },
  highlight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  check: {
    width: 22,
    height: 22,
    borderRadius: radius.pill,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Commitment
  commitment: {
    borderRadius: radius.lg,
    overflow: 'hidden',
    padding: spacing.xl,
    gap: spacing.md,
  },
  pair: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    backgroundColor: 'rgba(255, 255, 255, 0.07)',
    borderWidth: sizes.borderWidth,
    borderColor: 'rgba(245, 180, 0, 0.18)',
  },
  pairNot: {
    flex: 1,
    textAlign: 'right',
  },
  strike: {
    textDecorationLine: 'line-through',
  },
  pairBut: {
    flex: 1,
    color: colors.accent,
    fontFamily: fontFamilies.serif,
    fontWeight: '700',
  },

  // Section header
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginTop: spacing.lg,
  },
  sectionNo: {
    fontFamily: fontFamilies.serif,
    fontSize: 36,
    lineHeight: 40,
    fontWeight: '700',
    color: colors.accent,
  },

  // Purpose
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderRadius: radius.pill,
    backgroundColor: colors.dangerSoft,
    borderWidth: sizes.borderWidth,
    borderColor: colors.dangerBorder,
  },
  purpose: {
    flexDirection: 'row',
    gap: spacing.lg,
  },
  iconTile: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quoteCard: {
    backgroundColor: colors.accentSoft,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
    borderRadius: radius.md,
    padding: spacing.lg,
    paddingTop: spacing.sm,
  },
  quoteMark: {
    fontFamily: fontFamilies.serif,
    fontSize: 48,
    lineHeight: 52,
    color: colors.primary,
    opacity: 0.35,
  },
  utilities: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    justifyContent: 'center',
  },
  utility: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderRadius: radius.pill,
    backgroundColor: colors.primarySoft,
  },

  // Objectives
  objectiveCard: {
    padding: 0,
    overflow: 'hidden',
  },
  objectiveHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  objectiveIcon: {
    width: 34,
    height: 34,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  objective: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  number: {
    width: 28,
    height: 28,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.xxs,
  },

  // Legal
  legalCard: {
    gap: spacing.xs,
  },
  legalTitle: {
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: spacing.xs,
  },
  legalRow: {
    gap: spacing.xs,
    paddingVertical: spacing.sm,
  },
  refPill: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radius.sm,
    backgroundColor: colors.primarySoft,
  },
  note: {
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.lg,
    borderRadius: radius.md,
    backgroundColor: colors.warningSoft,
    borderWidth: sizes.borderWidth,
    borderColor: colors.accentBorder,
  },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },

  // Achievements
  timeline: {
    gap: 0,
  },
  timelineRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  timelineRail: {
    width: 32,
    alignItems: 'center',
  },
  timelineDot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timelineLine: {
    flex: 1,
    width: 2,
    backgroundColor: colors.border,
  },
  achievement: {
    flex: 1,
    gap: spacing.xs,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  achievementStats: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  achievementStat: {
    flexGrow: 1,
    flexBasis: 90,
    padding: spacing.sm,
    borderRadius: radius.md,
  },
  achievementPdf: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: spacing.xs,
    marginTop: spacing.sm,
    paddingVertical: spacing.xs,
  },
  // Closing
  closing: {
    marginTop: spacing.lg,
    borderRadius: radius.lg,
    overflow: 'hidden',
    padding: spacing.xxl,
    alignItems: 'center',
    gap: spacing.sm,
  },
});
