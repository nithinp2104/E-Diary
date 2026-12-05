import { useState } from 'react';
import { ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Avatar } from '@/components/avatar';
import { Icon } from '@/components/icon';
import { AppText, FilterChips, ScreenHeader, SectionLabel } from '@/components/ui';
import { PEOPLE, PERSON_GROUPS, type Person, type PersonGroup } from '@/features/content/data';
import { colors, radius, sizes, spacing, typography } from '@/theme';

type Filter = 'all' | PersonGroup;

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  ...PERSON_GROUPS.map((group) => ({ id: group.id, label: group.filterLabel })),
];

/** People shown per section. */
const PER_SECTION = 6;
const PER_ROW = 3;

/** Splits people into rows of three, padding the last row so tiles keep equal widths. */
function toRows(people: Person[]): (Person | null)[][] {
  const rows: (Person | null)[][] = [];
  for (let i = 0; i < people.length; i += PER_ROW) {
    const row: (Person | null)[] = people.slice(i, i + PER_ROW);
    while (row.length < PER_ROW) row.push(null);
    rows.push(row);
  }
  return rows;
}

function matches(person: Person, query: string) {
  if (!query) return true;
  const haystack = `${person.name} ${person.role} ${person.department ?? ''}`.toLowerCase();
  return haystack.includes(query);
}

export default function OrganisationScreen() {
  const insets = useSafeAreaInsets();
  const [filter, setFilter] = useState<Filter>('all');
  const [search, setSearch] = useState('');
  const query = search.trim().toLowerCase();

  const sections = PERSON_GROUPS.filter((group) => filter === 'all' || filter === group.id)
    .map((group) => ({
      ...group,
      people: PEOPLE.filter((person) => person.group === group.id && matches(person, query)).slice(0, PER_SECTION),
    }))
    .filter((section) => section.people.length > 0);

  return (
    <View style={styles.root}>
      <ScreenHeader title="Our Organisation">
        <View style={styles.search}>
          <Icon name="search" size={20} color={colors.textMuted} />
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search by name, role or department"
            placeholderTextColor={colors.textMuted}
            style={styles.searchInput}
            returnKeyType="search"
            autoCorrect={false}
            accessibilityLabel="Search people"
          />
        </View>
        <FilterChips options={FILTERS} value={filter} onChange={setFilter} />
      </ScreenHeader>

      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + spacing.xxl }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        {sections.map((section) => (
          <View key={section.id} style={styles.section}>
            <SectionLabel label={section.label} />
            <View style={styles.grid}>
              {toRows(section.people).map((row) => (
                <View key={row.map((person) => person?.id ?? 'gap').join('-')} style={styles.row}>
                  {row.map((person, index) =>
                    person ? <PersonTile key={person.id} person={person} /> : <View key={index} style={styles.flex} />,
                  )}
                </View>
              ))}
            </View>
          </View>
        ))}

        {sections.length === 0 ? (
          <View style={styles.empty}>
            <AppText variant="bodyStrong" align="center">
              No one matches “{search.trim()}”
            </AppText>
            <AppText variant="small" color="textSecondary" align="center">
              Try a different name, role or department.
            </AppText>
          </View>
        ) : null}

        <AppText variant="caption" color="textMuted" align="center">
          Fictional sample people · photos to be supplied
        </AppText>
      </ScrollView>
    </View>
  );
}

function PersonTile({ person }: { person: Person }) {
  return (
    <View style={styles.tile} accessible accessibilityLabel={`${person.name}, ${person.role}`}>
      <Avatar name={person.name} tone={person.tone} photo={person.photo} initialsSize={24} style={styles.photo} />
      <View style={styles.tileText}>
        <AppText variant="label" numberOfLines={2} style={styles.name}>
          {person.name}
        </AppText>
        <AppText variant="caption" color="textSecondary" numberOfLines={2}>
          {person.department ? `${person.role} · ${person.department}` : person.role}
        </AppText>
      </View>
    </View>
  );
}

const PAGE = spacing.xl;
const GAP = spacing.md;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    height: sizes.minTouchTarget + spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.background,
  },
  searchInput: {
    flex: 1,
    ...typography.body,
    color: colors.text,
    paddingVertical: 0,
  },
  scroll: {
    width: '100%',
    maxWidth: sizes.maxContentWidth + PAGE * 2,
    alignSelf: 'center',
    padding: PAGE,
    gap: spacing.xxl,
  },
  section: {
    gap: spacing.md,
  },
  flex: {
    flex: 1,
  },
  grid: {
    gap: GAP,
  },
  row: {
    flexDirection: 'row',
    gap: GAP,
  },
  tile: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: sizes.borderWidth,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  photo: {
    width: '100%',
    aspectRatio: 4 / 5,
  },
  tileText: {
    padding: spacing.sm,
    gap: spacing.xxs,
  },
  name: {
    fontSize: 13,
    lineHeight: 17,
  },
  empty: {
    paddingVertical: spacing.huge,
    gap: spacing.xs,
  },
});
