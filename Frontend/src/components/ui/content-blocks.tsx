import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon, type IconName } from '@/components/icon';
import { colors, radius, sizes, spacing, tones, type Tone } from '@/theme';

import { AppText } from './app-text';

/** White top bar with a back button, title and optional controls (search, chips) below. */
export function ScreenHeader({
  title,
  subtitle,
  onBack = () => (router.canGoBack() ? router.back() : router.replace('/home')),
  children,
}: {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  children?: ReactNode;
}) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.header, { paddingTop: insets.top + spacing.md }]}>
      <StatusBar style="dark" />
      <View style={styles.headerInner}>
        <View style={styles.headerRow}>
          <IconButton icon="chevronLeft" label="Go back" onPress={onBack} />
          <View style={styles.flex}>
            <AppText variant="title" accessibilityRole="header">
              {title}
            </AppText>
            {subtitle ? (
              <AppText variant="small" color="textSecondary">
                {subtitle}
              </AppText>
            ) : null}
          </View>
        </View>
        {children}
      </View>
    </View>
  );
}

export function IconButton({
  icon,
  label,
  onPress,
  color = colors.text,
}: {
  icon: IconName;
  label: string;
  onPress: () => void;
  color?: string;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      hitSlop={spacing.xs}
      style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}>
      <Icon name={icon} color={color} />
    </Pressable>
  );
}

/** Horizontal single-select filter pills ("All · Leadership · HoDs · Staff"). */
export function FilterChips<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { id: T; label: string }[];
  value: T;
  onChange: (id: T) => void;
}) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
      {options.map((option) => {
        const selected = option.id === value;
        return (
          <Pressable
            key={option.id}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            onPress={() => onChange(option.id)}
            style={({ pressed }) => [styles.chip, selected && styles.chipSelected, pressed && styles.pressed]}>
            <AppText variant="label" color={selected ? 'onPrimary' : 'textSecondary'}>
              {option.label}
            </AppText>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

/** Maroon overline with a hairline rule, e.g. "LEADERSHIP ────". */
export function SectionLabel({ label, rule = true }: { label: string; rule?: boolean }) {
  return (
    <View style={styles.sectionLabel}>
      <AppText variant="overline" color="primary">
        {label}
      </AppText>
      {rule ? <View style={styles.rule} /> : null}
    </View>
  );
}

/** Rounded tinted square holding an icon. */
export function IconTile({ icon, tone = 'maroon', size = 44 }: { icon: IconName; tone?: Tone; size?: number }) {
  const palette = tones[tone];
  return (
    <View style={[styles.iconTile, { width: size, height: size, backgroundColor: `${palette.from}` }]}>
      <Icon name={icon} size={size * 0.5} color={palette.fg} />
    </View>
  );
}

/** "Know more →" text action. */
export function ArrowLink({ label = 'Know more', onPress, color = colors.primary }: {
  label?: string;
  onPress: () => void;
  color?: string;
}) {
  return (
    <Pressable
      accessibilityRole="link"
      onPress={onPress}
      hitSlop={spacing.sm}
      style={({ pressed }) => [styles.arrowLink, pressed && styles.pressed]}>
      <AppText variant="link" style={{ color }}>
        {label}
      </AppText>
      <Icon name="arrowRight" size={16} color={color} />
    </Pressable>
  );
}

/** Small rounded label, e.g. "Training", "2 new", "Few seats left". */
export function Tag({ label, tone = 'neutral' }: { label: string; tone?: 'neutral' | 'primary' | 'danger' | 'warning' | 'success' }) {
  return (
    <View style={[styles.tag, tagStyles[tone]]}>
      <AppText variant="caption" style={[styles.tagText, { color: tagText[tone] }]}>
        {label}
      </AppText>
    </View>
  );
}

const tagText = {
  neutral: colors.textSecondary,
  primary: colors.primary,
  danger: colors.danger,
  warning: colors.warning,
  success: colors.success,
};

const tagStyles = StyleSheet.create({
  neutral: { backgroundColor: colors.surfaceMuted, borderWidth: sizes.borderWidth, borderColor: colors.border },
  primary: { backgroundColor: colors.infoSoft },
  danger: { backgroundColor: colors.dangerSoft },
  warning: { backgroundColor: colors.warningSoft },
  success: { backgroundColor: colors.successSoft },
});

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  pressed: {
    opacity: 0.6,
  },
  header: {
    backgroundColor: colors.surface,
    borderBottomWidth: sizes.borderWidth,
    borderBottomColor: colors.border,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.md,
  },
  headerInner: {
    width: '100%',
    maxWidth: sizes.maxContentWidth,
    alignSelf: 'center',
    gap: spacing.md,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  iconButton: {
    width: sizes.minTouchTarget,
    height: sizes.minTouchTarget,
    marginLeft: -spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chips: {
    gap: spacing.sm,
  },
  chip: {
    minHeight: 36,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.pill,
    borderWidth: sizes.borderWidth,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  sectionLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  rule: {
    flex: 1,
    height: sizes.borderWidth,
    backgroundColor: colors.border,
  },
  iconTile: {
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    alignSelf: 'flex-start',
    minHeight: sizes.minTouchTarget - spacing.md,
  },
  tag: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radius.sm,
  },
  tagText: {
    fontWeight: '600',
  },
});
