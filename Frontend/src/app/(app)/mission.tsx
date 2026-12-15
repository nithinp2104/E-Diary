import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon } from '@/components/icon';
import { CampusIllustration } from '@/components/illustrations';
import { AppText } from '@/components/ui';
import { MISSION, ORGANISATION_NAME } from '@/features/content/data';
import { cardStyle, colors, radius, sizes, spacing } from '@/theme';

export default function MissionScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <ScrollView
        contentContainerStyle={{ paddingBottom: insets.bottom + spacing.xxl }}
        showsVerticalScrollIndicator={false}>
        <View style={[styles.hero, { paddingTop: insets.top + spacing.md }]}>
          <CampusIllustration tone="maroon" />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={() => (router.canGoBack() ? router.back() : router.replace('/home'))}
            style={({ pressed }) => [styles.back, pressed && styles.pressed]}>
            <Icon name="chevronLeft" />
          </Pressable>
          <View style={styles.heroText}>
            <AppText variant="overline" color="onPrimaryMuted">
              {ORGANISATION_NAME}
            </AppText>
            <AppText variant="display" color="onPrimary" accessibilityRole="header">
              Our Mission
            </AppText>
          </View>
        </View>

        <View style={styles.content}>
          <AppText variant="title" color="primary" style={styles.quote}>
            “{MISSION.quote}”
          </AppText>
          <AppText variant="body" color="textSecondary" style={styles.reading}>
            {MISSION.body}
          </AppText>

          <View style={[styles.card, styles.vision]}>
            <View style={styles.iconTile}>
              <Icon name="eye" color={colors.primary} />
            </View>
            <View style={styles.flex}>
              <AppText variant="bodyStrong">Vision</AppText>
              <AppText variant="body" color="textSecondary" style={styles.reading}>
                {MISSION.vision}
              </AppText>
            </View>
          </View>

          <AppText variant="heading" style={styles.sectionTitle}>
            Our values
          </AppText>
          <View style={styles.values}>
            {MISSION.values.map((value) => (
              <View key={value.title} style={[styles.card, styles.valueCard]}>
                <Icon name={value.icon} color={colors.primary} />
                <AppText variant="bodyStrong">{value.title}</AppText>
                <AppText variant="small" color="textSecondary">
                  {value.text}
                </AppText>
              </View>
            ))}
          </View>

          <AppText variant="heading" style={styles.sectionTitle}>
            Objectives
          </AppText>
          <View style={[styles.card, styles.objectives]}>
            {MISSION.objectives.map((objective, index) => (
              <View key={objective} style={[styles.objective, index > 0 && styles.objectiveBorder]}>
                <View style={styles.number}>
                  <AppText variant="caption" color="onPrimary" style={styles.bold}>
                    {index + 1}
                  </AppText>
                </View>
                <AppText variant="body" style={styles.flex}>
                  {objective}
                </AppText>
              </View>
            ))}
          </View>

          <AppText variant="caption" color="textMuted" align="center">
            Sample content · managed by your organisation
          </AppText>
        </View>
      </ScrollView>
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
  pressed: {
    opacity: 0.7,
  },
  hero: {
    minHeight: 260,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xl,
    justifyContent: 'space-between',
    overflow: 'hidden',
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
    gap: spacing.xs,
    marginTop: spacing.huge,
  },
  content: {
    width: '100%',
    maxWidth: sizes.maxContentWidth + spacing.xl * 2,
    alignSelf: 'center',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xxl,
    gap: spacing.lg,
  },
  quote: {
    fontWeight: '800',
  },
  reading: {
    lineHeight: 23,
  },
  card: {
    ...cardStyle,
    padding: spacing.lg,
    borderRadius: radius.lg,
  },
  vision: {
    flexDirection: 'row',
    gap: spacing.lg,
    marginVertical: spacing.sm,
  },
  iconTile: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.infoSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: {
    fontWeight: '700',
    marginTop: spacing.sm,
  },
  values: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  valueCard: {
    flexBasis: '45%',
    flexGrow: 1,
    gap: spacing.sm,
  },
  objectives: {
    paddingVertical: spacing.xs,
  },
  objective: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    paddingVertical: spacing.md,
  },
  objectiveBorder: {
    borderTopWidth: sizes.borderWidth,
    borderTopColor: colors.border,
  },
  number: {
    width: 26,
    height: 26,
    borderRadius: radius.sm,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.xxs,
  },
});
