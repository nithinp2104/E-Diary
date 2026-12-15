import { useRef, useState, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View, type ScrollViewInstance } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Avatar } from '@/components/avatar';
import { Icon } from '@/components/icon';
import { AppText, FilterChips, ScreenHeader, SectionLabel } from '@/components/ui';
import {
  ASSOCIATION,
  BODIES,
  MEMBERS,
  memberTone,
  UTILITIES,
  type Body,
  type Member,
  type Utility,
} from '@/features/organisation/data';
import { colors, radius, sizes, spacing, tones, typography } from '@/theme';

type Filter = 'all' | Utility;

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  ...UTILITIES.map((utility) => ({ id: utility.id, label: utility.id })),
];

const PER_ROW = 3;

/** Splits members into rows of three, padding the last row so tiles keep equal widths. */
function toRows(members: Member[]): (Member | null)[][] {
  const rows: (Member | null)[][] = [];
  for (let i = 0; i < members.length; i += PER_ROW) {
    const row: (Member | null)[] = members.slice(i, i + PER_ROW);
    while (row.length < PER_ROW) row.push(null);
    rows.push(row);
  }
  return rows;
}

function matches(member: Member, filter: Filter, query: string) {
  if (filter !== 'all' && member.utility !== filter) return false;
  if (!query) return true;
  return `${member.name} ${member.role} ${member.utility ?? ''}`.toLowerCase().includes(query);
}

const countIn = (body: Body) => MEMBERS.filter((member) => member.body === body).length;

export default function OrganisationScreen() {
  const insets = useSafeAreaInsets();
  const scrollRef = useRef<ScrollViewInstance>(null);
  const sectionY = useRef<Partial<Record<Body, number>>>({});
  const [filter, setFilter] = useState<Filter>('all');
  const [search, setSearch] = useState('');
  const query = search.trim().toLowerCase();

  const visible = MEMBERS.filter((member) => matches(member, filter, query));
  const officeBearers = visible.filter((member) => member.officeBearer);
  const president = officeBearers.find((member) => member.id === 'president');
  const otherBearers = officeBearers.filter((member) => member.id !== 'president');
  const byBody = (body: Body) => visible.filter((member) => member.body === body && !member.officeBearer);

  const jumpTo = (body: Body) => {
    const y = sectionY.current[body];
    if (y !== undefined) scrollRef.current?.scrollTo({ y: y - spacing.md, animated: true });
  };

  return (
    <View style={styles.root}>
      <ScreenHeader title="Our Organisation" subtitle={`${ASSOCIATION.shortName} · ${ASSOCIATION.registration}`}>
        <View style={styles.search}>
          <Icon name="search" size={20} color={colors.textMuted} />
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search by name, role or utility"
            placeholderTextColor={colors.textMuted}
            style={styles.searchInput}
            returnKeyType="search"
            autoCorrect={false}
            accessibilityLabel="Search members"
          />
        </View>
        <FilterChips options={FILTERS} value={filter} onChange={setFilter} />
      </ScreenHeader>

      <ScrollView
        ref={scrollRef}
        contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + spacing.xxl }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <View style={styles.intro}>
          <View style={styles.introDecor} />
          <AppText variant="overline" color="onPrimaryMuted">
            {ASSOCIATION.shortName} · {ASSOCIATION.registration}
          </AppText>
          <AppText variant="heading" color="onPrimary">
            {ASSOCIATION.name}
          </AppText>
          <View style={styles.introMeta}>
            <Icon name="mapPin" size={14} color={colors.accent} />
            <AppText variant="caption" color="onPrimaryMuted">
              {ASSOCIATION.place}
            </AppText>
          </View>
        </View>

        <OrgStructure onSelectBody={jumpTo} filter={filter} onSelectUtility={setFilter} />

        {/* Central body */}
        <BodySection body="central" onLayoutY={(y) => (sectionY.current.central = y)}>
          {officeBearers.length > 0 ? (
            <View style={styles.group}>
              <SectionLabel label="Office Bearers" />
              {president ? <FeaturedBearer member={president} /> : null}
              {otherBearers.length > 0 ? (
                <View style={styles.row}>
                  {otherBearers.map((member) => (
                    <BearerCard key={member.id} member={member} />
                  ))}
                  {otherBearers.length === 1 ? <View style={styles.flex} /> : null}
                </View>
              ) : null}
            </View>
          ) : null}
          <MemberGroup label="Vice Presidents" members={byBody('central')} />
        </BodySection>

        <BodySection body="state" onLayoutY={(y) => (sectionY.current.state = y)}>
          <MemberGroup label="Joint Secretaries" members={byBody('state')} />
        </BodySection>

        <BodySection body="local" onLayoutY={(y) => (sectionY.current.local = y)}>
          <MemberGroup label="Executive Members" members={byBody('local')} />
        </BodySection>

        {visible.length === 0 ? (
          <View style={styles.empty}>
            <AppText variant="bodyStrong" align="center">
              No one matches “{search.trim() || filter}”
            </AppText>
            <AppText variant="small" color="textSecondary" align="center">
              Try a different name, role or utility.
            </AppText>
          </View>
        ) : null}

        <AppText variant="caption" color="textMuted" align="center">
          As per the {ASSOCIATION.shortName} letterhead dated 23.10.2026 · photos to be added
        </AppText>
      </ScrollView>
    </View>
  );
}

/** Three-tier chart: Central → State → Local body, then the utilities the bearers come from. */
function OrgStructure({
  onSelectBody,
  filter,
  onSelectUtility,
}: {
  onSelectBody: (body: Body) => void;
  filter: Filter;
  onSelectUtility: (filter: Filter) => void;
}) {
  return (
    <View style={styles.structureCard}>
      <AppText variant="overline" color="primary">
        Organisation structure
      </AppText>

      <View style={styles.tiers}>
        {BODIES.map((body, index) => (
          <View key={body.id} style={styles.tierWrap}>
            {index > 0 ? <View style={styles.connector} /> : null}
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`${body.title}: ${body.subtitle}. Jump to section`}
              onPress={() => onSelectBody(body.id)}
              style={({ pressed }) => [styles.tier, styles[`tier_${body.id}`], pressed && styles.pressed]}>
              <View style={[styles.tierStep, body.id === 'central' && styles.tierStepCentral]}>
                <AppText variant="label" style={body.id === 'central' ? styles.onAccent : styles.onPrimary}>
                  {index + 1}
                </AppText>
              </View>
              <View style={styles.flex}>
                <AppText variant="bodyStrong" style={body.id === 'local' ? undefined : styles.onPrimary}>
                  {body.title}
                </AppText>
                <AppText variant="caption" style={body.id === 'local' ? styles.tierSubtitleLight : styles.tierSubtitle}>
                  {body.subtitle}
                </AppText>
              </View>
              <View style={[styles.countPill, body.id === 'local' && styles.countPillLight]}>
                <AppText variant="caption" style={[styles.countText, body.id === 'local' && styles.countTextLight]}>
                  {countIn(body.id)}
                </AppText>
              </View>
            </Pressable>
          </View>
        ))}
      </View>

      <View style={styles.utilityBlock}>
        <AppText variant="caption" color="textSecondary" align="center">
          State body bearers of {ASSOCIATION.shortName} from
        </AppText>
        <View style={styles.utilityRow}>
          {UTILITIES.map((utility) => {
            const palette = tones[utility.tone];
            const selected = filter === utility.id;
            const count = MEMBERS.filter((member) => member.utility === utility.id).length;
            return (
              <Pressable
                key={utility.id}
                accessibilityRole="button"
                accessibilityLabel={`${utility.id}, ${utility.name}, ${count} members. Show only ${utility.id}`}
                accessibilityState={{ selected }}
                onPress={() => onSelectUtility(selected ? 'all' : utility.id)}
                style={({ pressed }) => [
                  styles.utility,
                  { backgroundColor: selected ? palette.solid : palette.from, borderColor: palette.to },
                  pressed && styles.pressed,
                ]}>
                <AppText variant="caption" style={[styles.utilityName, { color: selected ? colors.onPrimary : palette.fg }]}>
                  {utility.id}
                </AppText>
                <AppText variant="caption" style={{ color: selected ? colors.onPrimary : palette.fg }}>
                  {count}
                </AppText>
              </Pressable>
            );
          })}
        </View>
      </View>
    </View>
  );
}

function BodySection({
  body,
  onLayoutY,
  children,
}: {
  body: Body;
  onLayoutY: (y: number) => void;
  children: ReactNode;
}) {
  const info = BODIES.find((item) => item.id === body)!;
  const index = BODIES.indexOf(info);
  return (
    <View style={styles.bodySection} onLayout={(event) => onLayoutY(event.nativeEvent.layout.y)}>
      <View style={styles.bodyHeader}>
        <View style={styles.bodyNumber}>
          <AppText variant="label" style={styles.onAccent}>
            {index + 1}
          </AppText>
        </View>
        <View style={styles.flex}>
          <AppText variant="title" accessibilityRole="header">
            {info.title}
          </AppText>
          <AppText variant="caption" color="textSecondary">
            {info.subtitle}
          </AppText>
        </View>
      </View>
      {children}
    </View>
  );
}

function MemberGroup({ label, members }: { label: string; members: Member[] }) {
  if (members.length === 0) return null;
  return (
    <View style={styles.group}>
      <SectionLabel label={`${label} · ${members.length}`} />
      <View style={styles.grid}>
        {toRows(members).map((row) => (
          <View key={row.map((member) => member?.id ?? 'gap').join('-')} style={styles.row}>
            {row.map((member, index) =>
              member ? <MemberTile key={member.id} member={member} /> : <View key={index} style={styles.flex} />,
            )}
          </View>
        ))}
      </View>
    </View>
  );
}

function UtilityTag({ utility }: { utility: Utility }) {
  const palette = tones[UTILITIES.find((item) => item.id === utility)!.tone];
  return (
    <View style={[styles.tag, { backgroundColor: palette.from }]}>
      <AppText variant="caption" style={[styles.tagText, { color: palette.fg }]}>
        {utility}
      </AppText>
    </View>
  );
}

function FeaturedBearer({ member }: { member: Member }) {
  return (
    <View style={styles.featured} accessible accessibilityLabel={`${member.name}, ${member.role}`}>
      <Avatar name={member.name} tone="gold" photo={member.photo} initialsSize={30} style={styles.featuredPhoto} />
      <View style={styles.featuredText}>
        <View style={styles.rolePill}>
          <Icon name="userCheck" size={14} color={colors.onAccent} />
          <AppText variant="caption" style={styles.rolePillText}>
            {member.role.toUpperCase()}
          </AppText>
        </View>
        <AppText variant="heading" color="onPrimary">
          {member.name}
        </AppText>
        <AppText variant="caption" color="onPrimaryMuted">
          State President · {ASSOCIATION.shortName}
        </AppText>
      </View>
    </View>
  );
}

function BearerCard({ member }: { member: Member }) {
  return (
    <View style={styles.bearer} accessible accessibilityLabel={`${member.name}, ${member.role}`}>
      <Avatar name={member.name} tone={memberTone(member)} photo={member.photo} initialsSize={26} style={styles.bearerPhoto} />
      <View style={styles.tileText}>
        <AppText variant="overline" color="primary">
          {member.role}
        </AppText>
        <AppText variant="label" numberOfLines={2}>
          {member.name}
        </AppText>
      </View>
    </View>
  );
}

function MemberTile({ member }: { member: Member }) {
  return (
    <View style={styles.tile} accessible accessibilityLabel={`${member.name}, ${member.role}, ${member.utility ?? ''}`}>
      <Avatar name={member.name} tone={memberTone(member)} photo={member.photo} initialsSize={24} style={styles.photo} />
      <View style={styles.tileText}>
        <AppText variant="label" numberOfLines={2} style={styles.name}>
          {member.name}
        </AppText>
        <AppText variant="caption" color="textSecondary" numberOfLines={1}>
          {member.role}
        </AppText>
        {member.utility ? <UtilityTag utility={member.utility} /> : null}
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
  flex: {
    flex: 1,
  },
  pressed: {
    opacity: 0.75,
  },
  onPrimary: {
    color: colors.onPrimary,
  },
  onAccent: {
    color: colors.onAccent,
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

  intro: {
    backgroundColor: colors.hero,
    borderRadius: radius.xl,
    padding: spacing.xl,
    gap: spacing.xs,
    overflow: 'hidden',
  },
  introDecor: {
    position: 'absolute',
    width: 180,
    height: 180,
    top: -80,
    right: -60,
    borderRadius: radius.pill,
    backgroundColor: colors.heroDecor,
  },
  introMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.xs,
  },

  structureCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: sizes.borderWidth,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: spacing.md,
  },
  tiers: {
    alignItems: 'center',
  },
  tierWrap: {
    width: '100%',
    alignItems: 'center',
  },
  connector: {
    width: 2,
    height: spacing.lg,
    backgroundColor: colors.accent,
  },
  tier: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.lg,
  },
  tier_central: {
    width: '100%',
    backgroundColor: colors.heroDeep,
  },
  tier_state: {
    width: '92%',
    backgroundColor: colors.primary,
  },
  tier_local: {
    width: '84%',
    backgroundColor: colors.accentSoft,
    borderWidth: sizes.borderWidth,
    borderColor: colors.accentBorder,
  },
  tierStep: {
    width: 28,
    height: 28,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tierStepCentral: {
    backgroundColor: colors.accent,
  },
  tierSubtitle: {
    color: colors.onPrimaryMuted,
  },
  tierSubtitleLight: {
    color: colors.textSecondary,
  },
  countPill: {
    minWidth: 28,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radius.pill,
    backgroundColor: colors.accent,
    alignItems: 'center',
  },
  countPillLight: {
    backgroundColor: colors.primary,
  },
  countText: {
    color: colors.onAccent,
    fontWeight: '700',
  },
  countTextLight: {
    color: colors.onPrimary,
  },
  utilityBlock: {
    gap: spacing.sm,
    paddingTop: spacing.md,
    borderTopWidth: sizes.borderWidth,
    borderTopColor: colors.border,
  },
  utilityRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  utility: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    minHeight: 32,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    borderWidth: sizes.borderWidth,
  },
  utilityName: {
    fontWeight: '700',
  },

  bodySection: {
    gap: spacing.lg,
  },
  bodyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  bodyNumber: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  group: {
    gap: spacing.md,
  },
  grid: {
    gap: GAP,
  },
  row: {
    flexDirection: 'row',
    gap: GAP,
  },

  featured: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    padding: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.primary,
  },
  featuredPhoto: {
    width: 88,
    height: 104,
    borderRadius: radius.md,
    borderWidth: 3,
    borderColor: colors.accent,
  },
  featuredText: {
    flex: 1,
    gap: spacing.xs,
  },
  rolePill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radius.pill,
    backgroundColor: colors.accent,
  },
  rolePillText: {
    color: colors.onAccent,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  bearer: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: sizes.borderWidth,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  bearerPhoto: {
    width: '100%',
    aspectRatio: 1,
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
  tag: {
    alignSelf: 'flex-start',
    marginTop: spacing.xxs,
    paddingHorizontal: spacing.xs + 2,
    paddingVertical: 1,
    borderRadius: radius.sm,
  },
  tagText: {
    fontSize: 10,
    lineHeight: 14,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  empty: {
    paddingVertical: spacing.huge,
    gap: spacing.xs,
  },
});
