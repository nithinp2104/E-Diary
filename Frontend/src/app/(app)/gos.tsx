import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon } from '@/components/icon';
import { AppText, FilterChips, ScreenHeader } from '@/components/ui';
import {
  ANNOUNCEMENTS,
  GO_CATEGORIES,
  GO_DOCUMENTS,
  type Announcement,
  type GoCategory,
  type GoDocument,
} from '@/features/gos/data';
import { downloadDocument, formatDocDate } from '@/features/gos/utils';
import { cardStyle, colors, fontFamilies, radius, sizes, spacing, tones } from '@/theme';

type Filter = 'all' | GoCategory;

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  ...GO_CATEGORIES.map((category) => ({ id: category.id, label: category.label })),
];

const CATEGORY_BY_ID = Object.fromEntries(GO_CATEGORIES.map((category) => [category.id, category])) as Record<
  GoCategory,
  (typeof GO_CATEGORIES)[number]
>;

const SORTED_DOCUMENTS = [...GO_DOCUMENTS].sort((a, b) => b.date.localeCompare(a.date));

/** Government Orders, Acts and judgments with summaries and PDF downloads, plus association announcements. */
export default function GosScreen() {
  const insets = useSafeAreaInsets();
  const [filter, setFilter] = useState<Filter>('all');
  const documents = filter === 'all' ? SORTED_DOCUMENTS : SORTED_DOCUMENTS.filter((doc) => doc.category === filter);

  return (
    <View style={styles.root}>
      <ScreenHeader
        title="GOs & Announcements"
        subtitle={`${GO_DOCUMENTS.length} documents · ${ANNOUNCEMENTS.length} announcements`}>
        <FilterChips options={FILTERS} value={filter} onChange={setFilter} />
      </ScreenHeader>

      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + spacing.xxl }]}
        showsVerticalScrollIndicator={false}>
        {filter === 'all' ? (
          <>
            <AppText variant="overline" color="primary">
              Latest announcements
            </AppText>
            {ANNOUNCEMENTS.map((item) => (
              <AnnouncementCard key={item.id} item={item} />
            ))}
            <AppText variant="overline" color="primary" style={styles.groupLabel}>
              Government Orders & legal documents
            </AppText>
          </>
        ) : null}

        {documents.map((doc) => (
          <DocumentCard key={doc.id} doc={doc} />
        ))}

        <AppText variant="caption" color="textMuted" align="center" style={styles.footer}>
          Summaries are for quick reference. The PDF is the authoritative text.
        </AppText>
      </ScrollView>
    </View>
  );
}

function AnnouncementCard({ item }: { item: Announcement }) {
  return (
    <View style={styles.announcement}>
      <View style={styles.announcementBadge}>
        <Icon name="bell" size={16} color={colors.onPrimary} />
      </View>
      <View style={styles.flex}>
        <AppText variant="overline" style={styles.goldText}>
          {item.meta}
        </AppText>
        <AppText variant="heading" color="onPrimary" style={styles.serif}>
          {item.title}
        </AppText>
        <AppText variant="small" color="onPrimaryMuted" style={styles.reading}>
          {item.summary}
        </AppText>
        {item.pdfPath ? <DownloadButton path={item.pdfPath} light /> : null}
      </View>
    </View>
  );
}

function DocumentCard({ doc }: { doc: GoDocument }) {
  const category = CATEGORY_BY_ID[doc.category];
  const tone = tones[category.tone];
  return (
    <View style={[styles.card, { borderLeftColor: tone.solid }]}>
      <View style={styles.cardTop}>
        <View style={[styles.categoryPill, { backgroundColor: tone.from }]}>
          <Icon name={category.icon} size={14} color={tone.fg} />
          <AppText variant="caption" style={[styles.bold, { color: tone.fg }]}>
            {category.label}
          </AppText>
        </View>
        <AppText variant="caption" color="textMuted">
          {formatDocDate(doc.date)}
        </AppText>
      </View>

      <AppText variant="overline" color="primary">
        {doc.number}
      </AppText>
      <AppText variant="heading" style={styles.serif}>
        {doc.title}
      </AppText>
      <AppText variant="small" color="textSecondary" style={styles.reading}>
        {doc.summary}
      </AppText>

      {doc.points.length > 0 ? (
        <View style={styles.points}>
          {doc.points.map((point) => (
            <View key={point} style={styles.point}>
              <View style={[styles.dot, { backgroundColor: tone.solid }]} />
              <AppText variant="small" style={[styles.flex, styles.reading]}>
                {point}
              </AppText>
            </View>
          ))}
        </View>
      ) : null}

      <View style={styles.cardBottom}>
        <AppText variant="caption" color="textMuted" style={styles.flex}>
          {doc.issuedBy}
        </AppText>
        <DownloadButton path={doc.pdfPath} />
      </View>
    </View>
  );
}

function DownloadButton({ path, light = false }: { path: string; light?: boolean }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Download PDF"
      onPress={() => void downloadDocument(path)}
      style={({ pressed }) => [styles.download, light && styles.downloadLight, pressed && styles.pressed]}>
      <Icon name="download" size={16} color={light ? colors.hero : colors.onPrimary} />
      <AppText variant="label" style={{ color: light ? colors.hero : colors.onPrimary }}>
        PDF
      </AppText>
    </Pressable>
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
  scroll: {
    width: '100%',
    maxWidth: sizes.maxContentWidth + PAGE * 2,
    alignSelf: 'center',
    padding: PAGE,
    paddingTop: spacing.lg,
    gap: spacing.md,
  },
  groupLabel: {
    marginTop: spacing.md,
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
  announcement: {
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.hero,
    borderTopWidth: 3,
    borderTopColor: tones.gold.solid,
  },
  announcementBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: tones.gold.solidDeep,
  },
  card: {
    ...cardStyle,
    gap: spacing.sm,
    padding: spacing.lg,
    borderLeftWidth: 4,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  categoryPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  points: {
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  point: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 7,
  },
  cardBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginTop: spacing.sm,
    paddingTop: spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  download: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
  },
  downloadLight: {
    marginTop: spacing.md,
    backgroundColor: tones.gold.solid,
  },
  pressed: {
    opacity: 0.8,
  },
  footer: {
    marginTop: spacing.md,
  },
});
