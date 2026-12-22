import { useRef, useState, type ReactNode } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
  type ScrollViewInstance,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Avatar } from "@/components/avatar";
import { Icon } from "@/components/icon";
import {
  AppText,
  FilterChips,
  ScreenHeader,
  SectionLabel,
} from "@/components/ui";
import {
  ASSOCIATION,
  COMPANY_BODY,
  companyFilledCount,
  memberTone,
  OTHER_MEMBERS,
  STATE_BODY,
  UTILITIES,
  type Member,
  type NamedMember,
  type Utility,
} from "@/features/organisation/data";
import { colors, radius, sizes, spacing, tones, typography } from "@/theme";

type Filter = "all" | Utility;
type SectionId = "state" | "company" | "other";

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  ...UTILITIES.map((utility) => ({ id: utility.id, label: utility.id })),
];

const PER_ROW = 3;

function toRows<T>(items: T[]): (T | null)[][] {
  const rows: (T | null)[][] = [];
  for (let i = 0; i < items.length; i += PER_ROW) {
    const row: (T | null)[] = items.slice(i, i + PER_ROW);
    while (row.length < PER_ROW) row.push(null);
    rows.push(row);
  }
  return rows;
}

function matchesQuery(
  position: { name?: string; role: string; utility?: Utility },
  query: string,
) {
  if (!query) return true;
  return `${position.name ?? ""} ${position.role} ${position.utility ?? ""}`
    .toLowerCase()
    .includes(query);
}

export default function OrganisationScreen() {
  const insets = useSafeAreaInsets();
  const scrollRef = useRef<ScrollViewInstance>(null);
  const sectionY = useRef<Partial<Record<SectionId, number>>>({});
  const [filter, setFilter] = useState<Filter>("all");
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();

  const utilities = UTILITIES.filter(
    (utility) => filter === "all" || filter === utility.id,
  );
  const bearers =
    filter === "all"
      ? STATE_BODY.filter((member) => matchesQuery(member, query))
      : [];

  const groupsFor = (positionsOf: (utility: Utility) => Member[]) =>
    utilities
      .map((utility) => ({
        utility,
        positions: positionsOf(utility.id).filter((p) =>
          matchesQuery(p, query),
        ),
      }))
      .filter((group) => group.positions.length > 0);

  const companyGroups = groupsFor((id) => COMPANY_BODY[id]);
  const otherGroups = groupsFor((id) =>
    OTHER_MEMBERS.filter((member) => member.utility === id),
  );
  const nothingFound =
    bearers.length + companyGroups.length + otherGroups.length === 0;

  const jumpTo = (section: SectionId) => {
    const y = sectionY.current[section];
    if (y !== undefined)
      scrollRef.current?.scrollTo({ y: y - spacing.md, animated: true });
  };

  return (
    <View style={styles.root}>
      <ScreenHeader
        title="Our Organisation"
        subtitle={`${ASSOCIATION.shortName} · ${ASSOCIATION.registration}`}
      >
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
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: insets.bottom + spacing.xxl },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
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

        <OrgStructure
          filter={filter}
          onSelectUtility={setFilter}
          onSelectSection={jumpTo}
        />

        {bearers.length > 0 ? (
          <Section
            number={1}
            title="State Body"
            subtitle="State office bearers of the association"
            onLayoutY={(y) => (sectionY.current.state = y)}
          >
            <OfficeBearers members={bearers} />
          </Section>
        ) : null}

        {companyGroups.length > 0 ? (
          <Section
            number={2}
            title="Company Body"
            subtitle="Office bearers of each power utility"
            onLayoutY={(y) => (sectionY.current.company = y)}
          >
            {companyGroups.map((group) => (
              <UtilityCard
                key={group.utility.id}
                utility={group.utility.id}
                members={group.positions}
              />
            ))}
          </Section>
        ) : null}

        {otherGroups.length > 0 ? (
          <Section
            number={3}
            title="Other Members"
            subtitle="Vice Presidents, Joint Secretaries and Executive Members"
            onLayoutY={(y) => (sectionY.current.other = y)}
          >
            {otherGroups.map((group) => (
              <UtilityCard
                key={group.utility.id}
                utility={group.utility.id}
                members={group.positions}
              />
            ))}
          </Section>
        ) : null}

        {nothingFound ? (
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
          Names and photos will be updated as they are announced
        </AppText>
      </ScrollView>
    </View>
  );
}

/** APEDAEWA → State Body and Company Body, each spanning the five power utilities. */
function OrgStructure({
  filter,
  onSelectUtility,
  onSelectSection,
}: {
  filter: Filter;
  onSelectUtility: (filter: Filter) => void;
  onSelectSection: (section: SectionId) => void;
}) {
  const company = companyFilledCount();

  return (
    <View style={styles.structureCard}>
      <AppText variant="overline" color="primary">
        Organisation structure
      </AppText>

      <View style={styles.rootNode}>
        <AppText variant="label" style={styles.onAccent}>
          {ASSOCIATION.shortName}
        </AppText>
      </View>

      <StructureTier
        number={1}
        title="State Body"
        roles={STATE_BODY.map((member) => member.role)}
        filledLabel={`${STATE_BODY.length} members`}
        variant="state"
        filter={filter}
        onSelectUtility={onSelectUtility}
        onPress={() => onSelectSection("state")}
      />
      <StructureTier
        number={2}
        title="Company Body"
        roles={["President", "Vice President", "Secretary", "Joint Secretary", "Treasurer"]}
        filledLabel={`${company.filled}/${company.total} filled`}
        variant="company"
        filter={filter}
        onSelectUtility={onSelectUtility}
        onPress={() => onSelectSection("company")}
      />
    </View>
  );
}

function StructureTier({
  number,
  title,
  roles,
  filledLabel,
  variant,
  filter,
  onSelectUtility,
  onPress,
}: {
  number: number;
  title: string;
  roles: readonly string[];
  filledLabel: string;
  variant: "state" | "company";
  filter: Filter;
  onSelectUtility: (filter: Filter) => void;
  onPress: () => void;
}) {
  const dark = variant === "state";
  return (
    <View style={styles.tierWrap}>
      <View style={styles.connector} />
      <View style={[styles.tier, dark ? styles.tierState : styles.tierCompany]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`${title}: ${roles.join(", ")}. Jump to section`}
          onPress={onPress}
          style={({ pressed }) => [styles.tierHead, pressed && styles.pressed]}
        >
          <View style={[styles.tierStep, !dark && styles.tierStepLight]}>
            <AppText
              variant="label"
              style={dark ? styles.onAccent : styles.onPrimary}
            >
              {number}
            </AppText>
          </View>
          <View style={styles.flex}>
            <AppText
              variant="bodyStrong"
              style={dark ? styles.onPrimary : undefined}
            >
              {title}
            </AppText>
            <AppText
              variant="caption"
              style={dark ? styles.tierSubtitle : styles.tierSubtitleLight}
            >
              {roles.join(" · ")}
            </AppText>
          </View>
          <AppText
            variant="caption"
            style={dark ? styles.tierSubtitle : styles.tierSubtitleLight}
          >
            {filledLabel}
          </AppText>
        </Pressable>

        {variant === "company" ? (
          <View style={styles.utilityRow}>
            {UTILITIES.map((utility) => {
              const palette = tones[utility.tone];
              const selected = filter === utility.id;
              return (
                <Pressable
                  key={utility.id}
                  accessibilityRole="button"
                  accessibilityLabel={`${title}, ${utility.id}. Show only ${utility.id}`}
                  accessibilityState={{ selected }}
                  onPress={() => onSelectUtility(selected ? "all" : utility.id)}
                  style={({ pressed }) => [
                    styles.utility,
                    {
                      backgroundColor: selected ? palette.solid : palette.from,
                      borderColor: palette.to,
                    },
                    pressed && styles.pressed,
                  ]}
                >
                  <AppText
                    variant="caption"
                    style={[
                      styles.utilityName,
                      { color: selected ? colors.onPrimary : palette.fg },
                    ]}
                  >
                    {utility.id}
                  </AppText>
                </Pressable>
              );
            })}
          </View>
        ) : null}
      </View>
    </View>
  );
}

function Section({
  number,
  title,
  subtitle,
  onLayoutY,
  children,
}: {
  number: number;
  title: string;
  subtitle: string;
  onLayoutY: (y: number) => void;
  children: ReactNode;
}) {
  return (
    <View
      style={styles.section}
      onLayout={(event) => onLayoutY(event.nativeEvent.layout.y)}
    >
      <View style={styles.sectionHeader}>
        <View style={styles.sectionNumber}>
          <AppText variant="label" style={styles.onAccent}>
            {number}
          </AppText>
        </View>
        <View style={styles.flex}>
          <AppText variant="title" accessibilityRole="header">
            {title}
          </AppText>
          <AppText variant="caption" color="textSecondary">
            {subtitle}
          </AppText>
        </View>
      </View>
      {children}
    </View>
  );
}

/** President featured, then the remaining association bearers side by side. */
function OfficeBearers({ members }: { members: NamedMember[] }) {
  const president = members.find((member) => member.role === "State President");
  const others = members.filter((member) => member !== president);
  return (
    <View style={styles.group}>
      <SectionLabel label="State Office Bearers" />
      {president ? <FeaturedBearer member={president} /> : null}
      {toRows(others).map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((member, index) =>
            member ? (
              <BearerCard key={member.id} member={member} />
            ) : (
              <View key={index} style={styles.flex} />
            ),
          )}
        </View>
      ))}
    </View>
  );
}

/** One utility's positions under a coloured band. */
function UtilityCard({
  utility,
  members,
}: {
  utility: Utility;
  members: Member[];
}) {
  const info = UTILITIES.find((item) => item.id === utility)!;
  const palette = tones[info.tone];
  return (
    <View style={styles.utilityCard}>
      <View style={[styles.utilityBand, { backgroundColor: palette.solid }]}>
        <AppText variant="bodyStrong" color="onPrimary">
          {utility}
        </AppText>
        <AppText variant="caption" style={styles.bandName} numberOfLines={1}>
          {info.name}
        </AppText>
      </View>
      <View style={styles.utilityGrid}>
        {toRows(members).map((row, rowIndex) => (
          <View key={rowIndex} style={styles.row}>
            {row.map((position, index) =>
              position ? (
                <PositionTile key={position.id} position={position} />
              ) : (
                <View key={index} style={styles.flex} />
              ),
            )}
          </View>
        ))}
      </View>
    </View>
  );
}

function PositionTile({ position }: { position: Member }) {
  if (!position.name) {
    return (
      <View
        style={[styles.tile, styles.tileEmpty]}
        accessible
        accessibilityLabel={`${position.role}: to be updated`}
      >
        <View style={styles.emptyPhoto}>
          <Icon name="user" size={28} color={colors.textDisabled} />
        </View>
        <View style={styles.tileText}>
          <AppText variant="caption" style={styles.roleText} numberOfLines={2}>
            {position.role}
          </AppText>
          <AppText variant="caption" color="textMuted">
            To be updated
          </AppText>
        </View>
      </View>
    );
  }
  return (
    <View
      style={styles.tile}
      accessible
      accessibilityLabel={`${position.name}, ${position.role}`}
    >
      <Avatar
        name={position.name}
        tone={memberTone(position)}
        photo={position.photo}
        initialsSize={22}
        style={styles.photo}
      />
      <View style={styles.tileText}>
        <AppText variant="caption" style={styles.roleText} numberOfLines={2}>
          {position.role}
        </AppText>
        <AppText variant="label" numberOfLines={2} style={styles.name}>
          {position.name}
        </AppText>
      </View>
    </View>
  );
}

function FeaturedBearer({ member }: { member: NamedMember }) {
  return (
    <View
      style={styles.featured}
      accessible
      accessibilityLabel={`${member.name}, ${member.role}`}
    >
      <Avatar
        name={member.name}
        tone="gold"
        photo={member.photo}
        initialsSize={30}
        style={styles.featuredPhoto}
      />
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
          {ASSOCIATION.shortName}
        </AppText>
      </View>
    </View>
  );
}

function BearerCard({ member }: { member: NamedMember }) {
  return (
    <View
      style={styles.bearer}
      accessible
      accessibilityLabel={`${member.name}, ${member.role}`}
    >
      <Avatar
        name={member.name}
        tone={memberTone(member)}
        photo={member.photo}
        initialsSize={26}
        style={styles.bearerPhoto}
      />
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

const PAGE = spacing.xl;
const GAP = spacing.sm;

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
    flexDirection: "row",
    alignItems: "center",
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
    width: "100%",
    maxWidth: sizes.maxContentWidth + PAGE * 2,
    alignSelf: "center",
    padding: PAGE,
    gap: spacing.xxl,
  },

  intro: {
    backgroundColor: colors.hero,
    borderRadius: radius.xl,
    padding: spacing.xl,
    gap: spacing.xs,
    overflow: "hidden",
  },
  introDecor: {
    position: "absolute",
    width: 180,
    height: 180,
    top: -80,
    right: -60,
    borderRadius: radius.pill,
    backgroundColor: colors.heroDecor,
  },
  introMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    marginTop: spacing.xs,
  },

  structureCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: sizes.borderWidth,
    borderColor: colors.border,
    padding: spacing.lg,
    alignItems: "center",
  },
  rootNode: {
    marginTop: spacing.md,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    backgroundColor: colors.accent,
  },
  tierWrap: {
    width: "100%",
    alignItems: "center",
  },
  connector: {
    width: 2,
    height: spacing.lg,
    backgroundColor: colors.accent,
  },
  tier: {
    width: "100%",
    borderRadius: radius.lg,
    padding: spacing.md,
    gap: spacing.md,
  },
  tierState: {
    backgroundColor: colors.primary,
  },
  tierCompany: {
    backgroundColor: colors.accentSoft,
    borderWidth: sizes.borderWidth,
    borderColor: colors.accentBorder,
  },
  tierHead: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  tierStep: {
    width: 28,
    height: 28,
    borderRadius: radius.pill,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  tierStepLight: {
    backgroundColor: colors.primary,
  },
  tierSubtitle: {
    color: colors.onPrimaryMuted,
  },
  tierSubtitleLight: {
    color: colors.textSecondary,
  },
  utilityRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: spacing.xs,
  },
  utility: {
    minHeight: 30,
    justifyContent: "center",
    paddingHorizontal: spacing.sm,
    borderRadius: radius.pill,
    borderWidth: sizes.borderWidth,
  },
  utilityName: {
    fontWeight: "700",
    fontSize: 11,
  },

  section: {
    gap: spacing.lg,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  sectionNumber: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  group: {
    gap: spacing.md,
  },
  row: {
    flexDirection: "row",
    gap: GAP,
  },

  utilityCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: sizes.borderWidth,
    borderColor: colors.border,
    overflow: "hidden",
  },
  utilityBand: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  bandName: {
    color: "rgba(255, 255, 255, 0.85)",
  },
  utilityGrid: {
    padding: spacing.sm,
    gap: GAP,
  },

  tile: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: sizes.borderWidth,
    borderColor: colors.border,
    overflow: "hidden",
  },
  tileEmpty: {
    backgroundColor: colors.surfaceMuted,
    borderStyle: "dashed",
    borderColor: colors.borderStrong,
  },
  photo: {
    width: "100%",
    aspectRatio: 4 / 5,
  },
  emptyPhoto: {
    width: "100%",
    aspectRatio: 4 / 5,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.background,
  },
  tileText: {
    padding: spacing.sm,
    gap: spacing.xxs,
  },
  roleText: {
    color: colors.primary,
    fontWeight: "700",
  },
  name: {
    fontSize: 13,
    lineHeight: 17,
  },

  featured: {
    flexDirection: "row",
    alignItems: "center",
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
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radius.pill,
    backgroundColor: colors.accent,
  },
  rolePillText: {
    color: colors.onAccent,
    fontWeight: "700",
    letterSpacing: 0.6,
  },
  bearer: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: sizes.borderWidth,
    borderColor: colors.border,
    overflow: "hidden",
  },
  bearerPhoto: {
    width: "100%",
    aspectRatio: 1,
  },
  empty: {
    paddingVertical: spacing.huge,
    gap: spacing.xs,
  },
});
