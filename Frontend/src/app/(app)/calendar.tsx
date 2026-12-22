import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon } from '@/components/icon';
import { AppText, ArrowLink, ErrorMessage, FilterChips, LoadingIndicator, ScreenHeader } from '@/components/ui';
import { MonthCalendar } from '@/features/holidays';
import {
  formatShortDate,
  initialMonth,
  MONTH_NAMES,
  NOTES_YEAR,
  NoteEditorSheet,
  todayKey,
  useNotes,
} from '@/features/notes';
import { cardStyle, colors, radius, sizes, spacing } from '@/theme';

const MONTH_OPTIONS = MONTH_NAMES.map((name, index) => ({ id: String(index), label: name.slice(0, 3) }));

/** My Diary: a private note for any day of the year. */
export default function DiaryScreen() {
  const insets = useSafeAreaInsets();
  const [today] = useState(todayKey);
  const [month, setMonth] = useState(() => initialMonth(today));
  const [openDate, setOpenDate] = useState<string | null>(null);
  const { notes, isLoading, loadError, reload, refreshNote, saveNote, deleteNote } = useNotes();

  const monthPrefix = `${NOTES_YEAR}-${String(month + 1).padStart(2, '0')}-`;
  const monthNotes = Object.values(notes)
    .filter((note) => note.date.startsWith(monthPrefix))
    .sort((a, b) => a.date.localeCompare(b.date));
  const monthShort = MONTH_NAMES[month].slice(0, 3).toUpperCase();

  return (
    <View style={styles.root}>
      <ScreenHeader title={`My Diary ${NOTES_YEAR}`} subtitle="Tap a date to write or read your note">
        <FilterChips options={MONTH_OPTIONS} value={String(month)} onChange={(id) => setMonth(Number(id))} />
      </ScreenHeader>

      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + spacing.xxl }]}
        showsVerticalScrollIndicator={false}>
        <MonthCalendar
          month={month}
          onChangeMonth={setMonth}
          today={today}
          onPressDay={setOpenDate}
          hasNote={(dateKey) => Boolean(notes[dateKey])}
          headerExtra={`${monthNotes.length} ${monthNotes.length === 1 ? 'note' : 'notes'}`}
        />

        <View style={styles.linkCard}>
          <Icon name="calendar" size={20} color={colors.primary} />
          <AppText variant="small" color="textSecondary" style={styles.flex}>
            Holiday list and PDF are in the APTRANSCO Calendar.
          </AppText>
          <ArrowLink label="Open" onPress={() => router.push('/aptransco-calendar')} />
        </View>

        <AppText variant="heading" style={styles.sectionTitle}>
          My notes in {MONTH_NAMES[month]}
        </AppText>
        {isLoading ? (
          <LoadingIndicator message="Loading your notes…" />
        ) : loadError ? (
          <ErrorMessage message={loadError} actionLabel="Try again" onAction={reload} />
        ) : monthNotes.length === 0 ? (
          <View style={styles.empty}>
            <View style={styles.emptyIcon}>
              <Icon name="pencil" size={22} color={colors.primary} />
            </View>
            <AppText variant="bodyStrong" align="center">
              No notes yet
            </AppText>
            <AppText variant="small" color="textSecondary" align="center">
              Tap any date above to write your first note for {MONTH_NAMES[month]}. Only you can see your notes.
            </AppText>
          </View>
        ) : (
          monthNotes.map((note) => (
            <Pressable
              key={note.date}
              accessibilityRole="button"
              accessibilityLabel={`Open note for ${formatShortDate(note.date)}`}
              onPress={() => setOpenDate(note.date)}
              style={({ pressed }) => [styles.noteCard, pressed && styles.pressed]}>
              <View style={styles.noteBadge}>
                <AppText variant="title" color="onPrimary">
                  {Number(note.date.slice(8, 10))}
                </AppText>
                <AppText variant="caption" style={styles.noteMonth}>
                  {monthShort}
                </AppText>
              </View>
              <View style={styles.flex}>
                <AppText variant="label" color="primary">
                  {formatShortDate(note.date)}
                </AppText>
                <AppText variant="small" color="textSecondary" numberOfLines={2}>
                  {note.content}
                </AppText>
              </View>
              <Icon name="chevronRight" size={18} color={colors.textMuted} />
            </Pressable>
          ))
        )}
      </ScrollView>

      <NoteEditorSheet
        date={openDate}
        cachedNote={openDate ? notes[openDate] : undefined}
        onClose={() => setOpenDate(null)}
        refreshNote={refreshNote}
        saveNote={saveNote}
        deleteNote={deleteNote}
      />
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
  pressed: {
    opacity: 0.7,
  },
  scroll: {
    width: '100%',
    maxWidth: sizes.maxContentWidth + PAGE * 2,
    alignSelf: 'center',
    padding: PAGE,
    paddingTop: spacing.lg,
    gap: spacing.md,
  },
  linkCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft,
  },
  sectionTitle: {
    marginTop: spacing.sm,
  },
  empty: {
    ...cardStyle,
    alignItems: 'center',
    gap: spacing.sm,
  },
  emptyIcon: {
    width: 48,
    height: 48,
    borderRadius: radius.pill,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  noteCard: {
    ...cardStyle,
    padding: spacing.md,
    borderRadius: radius.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  noteBadge: {
    width: 52,
    height: 56,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  noteMonth: {
    color: colors.accent,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
});
