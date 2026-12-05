import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText, IconTile, ScreenHeader } from '@/components/ui';
import { DEPARTMENTS, type Department } from '@/features/content/data';
import { cardStyle, colors, radius, sizes, spacing } from '@/theme';

const TOTAL_STAFF = DEPARTMENTS.reduce((sum, department) => sum + department.staffCount, 0);

export default function DepartmentsScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.root}>
      <ScreenHeader title="Departments" subtitle={`${DEPARTMENTS.length} departments · ${TOTAL_STAFF} employees`} />
      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + spacing.xxl }]}
        showsVerticalScrollIndicator={false}>
        {DEPARTMENTS.map((department) => (
          <DepartmentCard key={department.id} department={department} />
        ))}
      </ScrollView>
    </View>
  );
}

function DepartmentCard({ department }: { department: Department }) {
  return (
    <View style={styles.card}>
      <IconTile icon={department.icon} tone={department.tone} size={52} />
      <View style={styles.body}>
        <AppText variant="bodyStrong" style={styles.name}>
          {department.name}
        </AppText>
        <AppText variant="small" color="textSecondary">
          {department.description}
        </AppText>
        <AppText variant="caption" color="textMuted" style={styles.meta}>
          Head: {department.head} · {department.staffCount} staff
        </AppText>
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
  scroll: {
    width: '100%',
    maxWidth: sizes.maxContentWidth + PAGE * 2,
    alignSelf: 'center',
    padding: PAGE,
    gap: spacing.md,
  },
  card: {
    ...cardStyle,
    padding: spacing.lg,
    borderRadius: radius.lg,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.lg,
  },
  body: {
    flex: 1,
    gap: spacing.xxs,
  },
  name: {
    fontSize: 17,
    fontWeight: '700',
  },
  meta: {
    marginTop: spacing.xs,
  },
});
