import { router, usePathname, type Href } from 'expo-router';
import { useEffect, useState } from 'react';
import { Animated, Easing, Modal, Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Avatar } from '@/components/avatar';
import { Icon, type IconName } from '@/components/icon';
import { AppText } from '@/components/ui';
import { useAuth } from '@/features/auth';
import { ANNOUNCEMENTS } from '@/features/content/data';
import { colors, radius, sizes, spacing } from '@/theme';

interface MenuItem {
  label: string;
  icon: IconName;
  /** Screens without a route yet are listed as "Soon". */
  href?: Href;
  badge?: string;
}

const MENU: MenuItem[] = [
  { label: 'Home', icon: 'home', href: '/home' },
  { label: 'My Diary 2027', icon: 'book', href: '/calendar' },
  { label: 'Our Mission', icon: 'target', href: '/mission' },
  { label: 'Our Organisation', icon: 'users', href: '/organisation' },
  { label: 'Our Trainings', icon: 'graduation', href: '/trainings' },
  { label: 'Departments', icon: 'building', href: '/departments' },
  { label: 'GOs & Announcements', icon: 'fileText', badge: String(ANNOUNCEMENTS.length) },
  { label: 'APTRANSCO Calendar', icon: 'calendar', href: '/aptransco-calendar' },
];

const ANIMATION_MS = 220;
const MAX_WIDTH = 320;

/** Slide-in navigation drawer with the signed-in user's summary. */
export function AppDrawer({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const insets = useSafeAreaInsets();
  const { width: screenWidth } = useWindowDimensions();
  const width = Math.min(screenWidth * 0.82, MAX_WIDTH);
  const [progress] = useState(() => new Animated.Value(0));
  const [isMounted, setIsMounted] = useState(visible);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  // Mount immediately on open; unmount only after the close animation finishes.
  if (visible && !isMounted) setIsMounted(true);

  useEffect(() => {
    const animation = Animated.timing(progress, {
      toValue: visible ? 1 : 0,
      duration: ANIMATION_MS,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    });
    animation.start(({ finished }) => {
      if (finished && !visible) setIsMounted(false);
    });
    return () => animation.stop();
  }, [visible, progress]);

  const go = (href: Href) => {
    onClose();
    if (href !== pathname) router.navigate(href);
  };

  const signOut = async () => {
    setIsLoggingOut(true);
    onClose();
    await logout();
  };

  const name = user?.name ?? 'E-Diary user';

  return (
    <Modal visible={isMounted} transparent animationType="none" onRequestClose={onClose} statusBarTranslucent>
      <Animated.View style={[styles.backdrop, { opacity: progress }]}>
        <Pressable style={StyleSheet.absoluteFill} accessibilityLabel="Close menu" onPress={onClose} />
      </Animated.View>

      <Animated.View
        accessibilityViewIsModal
        style={[
          styles.panel,
          { width, transform: [{ translateX: progress.interpolate({ inputRange: [0, 1], outputRange: [-width, 0] }) }] },
        ]}>
        <View style={[styles.profile, { paddingTop: insets.top + spacing.xl }]}>
          <View style={styles.decor} />
          <View style={styles.profileTop}>
            <Avatar name={name} tone="maroon" initialsSize={22} style={styles.avatar} />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Close menu"
              onPress={onClose}
              hitSlop={spacing.sm}
              style={({ pressed }) => [styles.close, pressed && styles.pressed]}>
              <Icon name="close" color={colors.onPrimary} />
            </Pressable>
          </View>
          <AppText variant="title" color="onPrimary" numberOfLines={1}>
            {name}
          </AppText>
          {user?.email ? (
            <AppText variant="small" color="onPrimaryMuted" numberOfLines={1}>
              {user.email}
            </AppText>
          ) : null}
          <View style={styles.statusPill}>
            <AppText variant="caption" color="onPrimary" style={styles.bold}>
              Subscription active
            </AppText>
          </View>
        </View>

        <ScrollView contentContainerStyle={styles.menu}>
          {MENU.map((item) => {
            const active = item.href === pathname;
            const disabled = !item.href;
            return (
              <Pressable
                key={item.label}
                accessibilityRole="button"
                accessibilityState={{ selected: active, disabled }}
                disabled={disabled}
                onPress={() => item.href && go(item.href)}
                style={({ pressed }) => [styles.item, active && styles.itemActive, pressed && styles.itemPressed]}>
                <Icon name={item.icon} color={active ? colors.primary : colors.textSecondary} />
                <AppText
                  variant="body"
                  style={[styles.itemLabel, active && styles.itemLabelActive, disabled && styles.itemLabelDisabled]}>
                  {item.label}
                </AppText>
                {item.badge ? (
                  <View style={styles.badge}>
                    <AppText variant="caption" color="onPrimary" style={styles.bold}>
                      {item.badge}
                    </AppText>
                  </View>
                ) : null}
                {disabled ? (
                  <AppText variant="caption" color="textMuted">
                    Soon
                  </AppText>
                ) : null}
              </Pressable>
            );
          })}

          <View style={styles.divider} />

          <View style={styles.item}>
            <Icon name="card" color={colors.textSecondary} />
            <AppText variant="body" style={styles.itemLabel}>
              My Subscription
            </AppText>
            <AppText variant="label" color="success">
              Active
            </AppText>
          </View>
        </ScrollView>

        <View style={[styles.footer, { paddingBottom: insets.bottom + spacing.lg }]}>
          <Pressable
            accessibilityRole="button"
            disabled={isLoggingOut}
            onPress={() => void signOut()}
            style={({ pressed }) => [styles.logout, pressed && styles.pressed]}>
            <Icon name="logOut" color={colors.danger} />
            <AppText variant="bodyStrong" color="danger">
              Log out
            </AppText>
          </Pressable>
          <AppText variant="caption" color="textMuted">
            E-Diary v1.0.0
          </AppText>
        </View>
      </Animated.View>
    </Modal>
  );
}

const AVATAR_SIZE = 64;

const styles = StyleSheet.create({
  backdrop: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: colors.backdrop,
  },
  panel: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    backgroundColor: colors.surface,
    borderTopRightRadius: radius.xl,
    borderBottomRightRadius: radius.xl,
    overflow: 'hidden',
  },
  profile: {
    backgroundColor: colors.hero,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xl,
    gap: spacing.xs,
    overflow: 'hidden',
  },
  decor: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: radius.pill,
    backgroundColor: colors.heroDecor,
    top: -80,
    right: -70,
  },
  profileTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  avatar: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: radius.pill,
    borderWidth: 3,
    borderColor: colors.accent,
  },
  close: {
    width: sizes.minTouchTarget,
    height: sizes.minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: -spacing.sm,
  },
  statusPill: {
    alignSelf: 'flex-start',
    marginTop: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
  },
  bold: {
    fontWeight: '700',
  },
  menu: {
    padding: spacing.md,
    gap: spacing.xxs,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    minHeight: 52,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
  },
  itemActive: {
    backgroundColor: colors.infoSoft,
  },
  itemPressed: {
    backgroundColor: colors.surfaceMuted,
  },
  itemLabel: {
    flex: 1,
  },
  itemLabelActive: {
    color: colors.primary,
    fontWeight: '700',
  },
  itemLabelDisabled: {
    color: colors.textMuted,
  },
  badge: {
    minWidth: 22,
    height: 22,
    paddingHorizontal: spacing.xs,
    borderRadius: radius.pill,
    backgroundColor: colors.danger,
    alignItems: 'center',
    justifyContent: 'center',
  },
  divider: {
    height: sizes.borderWidth,
    backgroundColor: colors.border,
    marginVertical: spacing.sm,
    marginHorizontal: spacing.md,
  },
  footer: {
    borderTopWidth: sizes.borderWidth,
    borderTopColor: colors.border,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    gap: spacing.sm,
  },
  logout: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    minHeight: sizes.minTouchTarget,
  },
  pressed: {
    opacity: 0.6,
  },
});
