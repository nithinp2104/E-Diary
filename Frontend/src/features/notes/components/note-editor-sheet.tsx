import { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Modal, Platform, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon } from '@/components/icon';
import { AppButton, AppText, ErrorMessage, IconButton, LoadingIndicator } from '@/components/ui';
import { getHoliday, HOLIDAY_GO, HOLIDAY_KIND_COLORS, HOLIDAY_KIND_LABEL, weeklyOffLabel } from '@/features/holidays';
import { toApiError } from '@/lib/api/errors';
import { colors, radius, sizes, spacing, typography } from '@/theme';

import { NOTE_CONTENT_MAX_LENGTH } from '../constants';
import type { DiaryNote } from '../types';
import { formatLongDate } from '../utils/calendar';

export interface NoteEditorSheetProps {
  /** Day being edited (YYYY-MM-DD); the sheet is hidden when null. */
  date: string | null;
  /** Locally known note for the day, shown immediately while the latest copy loads. */
  cachedNote: DiaryNote | undefined;
  onClose: () => void;
  refreshNote: (date: string) => Promise<DiaryNote | null>;
  saveNote: (date: string, content: string) => Promise<DiaryNote>;
  deleteNote: (date: string) => Promise<void>;
}

/** Bottom sheet for writing, editing and deleting one day's private note. */
export function NoteEditorSheet({ date, ...rest }: NoteEditorSheetProps) {
  return (
    <Modal visible={date !== null} transparent animationType="slide" onRequestClose={rest.onClose} statusBarTranslucent>
      {/* Keyed by date so every opened day starts from a clean editor state. */}
      {date ? <Editor key={date} date={date} {...rest} /> : null}
    </Modal>
  );
}

function Editor({ date, cachedNote, onClose, refreshNote, saveNote, deleteNote }: NoteEditorSheetProps & { date: string }) {
  const insets = useSafeAreaInsets();
  const [savedContent, setSavedContent] = useState(cachedNote?.content ?? '');
  const [text, setText] = useState(cachedNote?.content ?? '');
  const [isFetching, setIsFetching] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [justSaved, setJustSaved] = useState(false);

  // Always show the latest server copy when a day is opened.
  useEffect(() => {
    let active = true;
    refreshNote(date)
      .then((note) => {
        if (!active) return;
        setSavedContent(note?.content ?? '');
        setText(note?.content ?? '');
      })
      .catch((caught: unknown) => {
        if (active) setError(toApiError(caught).message);
      })
      .finally(() => {
        if (active) setIsFetching(false);
      });
    return () => {
      active = false;
    };
  }, [date, refreshNote]);

  const hasNote = savedContent.length > 0;
  const trimmed = text.trim();
  const isDirty = trimmed !== savedContent;
  const isBusy = isSaving || isDeleting;
  const canSave = !isFetching && !isBusy && trimmed.length > 0 && isDirty;

  const onChangeText = (value: string) => {
    setText(value);
    setJustSaved(false);
    setConfirmDelete(false);
  };

  const save = async () => {
    setIsSaving(true);
    setError(null);
    try {
      const note = await saveNote(date, trimmed);
      setSavedContent(note.content);
      setText(note.content);
      setJustSaved(true);
    } catch (caught) {
      setError(toApiError(caught).message);
    } finally {
      setIsSaving(false);
    }
  };

  const remove = async () => {
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }
    setIsDeleting(true);
    setError(null);
    try {
      await deleteNote(date);
      onClose();
    } catch (caught) {
      setError(toApiError(caught).message);
      setIsDeleting(false);
      setConfirmDelete(false);
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.root}>
      <Pressable style={styles.backdrop} accessibilityLabel="Close note" onPress={onClose} />

      <View style={[styles.sheet, { paddingBottom: insets.bottom + spacing.xl }]}>
        <View style={styles.handle} />

        <View style={styles.header}>
          <View style={styles.dateBadge}>
            <Icon name="pencil" size={18} color={colors.onAccent} />
          </View>
          <View style={styles.flex}>
            <AppText variant="overline" color="primary">
              {hasNote ? 'Your note' : 'New note'}
            </AppText>
            <AppText variant="heading" accessibilityRole="header">
              {formatLongDate(date)}
            </AppText>
          </View>
          <IconButton icon="close" label="Close note" onPress={onClose} color={colors.textSecondary} />
        </View>

        <DayInfo date={date} />

        <View style={styles.privacy}>
          <Icon name="lock" size={14} color={colors.textMuted} />
          <AppText variant="caption" color="textMuted">
            Private · only you can see this note
          </AppText>
        </View>

        {isFetching && !cachedNote ? (
          <LoadingIndicator message="Opening your note…" />
        ) : (
          <View style={styles.field}>
            <TextInput
              value={text}
              onChangeText={onChangeText}
              placeholder="Write about your day, a reminder, or anything you want to remember…"
              placeholderTextColor={colors.textDisabled}
              multiline
              textAlignVertical="top"
              maxLength={NOTE_CONTENT_MAX_LENGTH}
              editable={!isBusy}
              autoFocus={!hasNote}
              accessibilityLabel={`Note for ${formatLongDate(date)}`}
              style={styles.input}
            />
            <AppText variant="caption" color="textMuted" align="right">
              {text.length}/{NOTE_CONTENT_MAX_LENGTH}
            </AppText>
          </View>
        )}

        <ErrorMessage message={error} />
        <ErrorMessage tone="success" message={justSaved && !isDirty ? 'Note saved.' : null} />

        <View style={styles.actions}>
          <AppButton title={hasNote ? 'Save changes' : 'Save note'} onPress={() => void save()} loading={isSaving} disabled={!canSave} />
          {hasNote ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={confirmDelete ? 'Confirm delete note' : 'Delete note'}
              onPress={() => void remove()}
              disabled={isBusy}
              style={({ pressed }) => [styles.delete, confirmDelete && styles.deleteConfirm, pressed && styles.pressed]}>
              <Icon name="trash" size={18} color={colors.danger} />
              <AppText variant="label" color="danger">
                {isDeleting ? 'Deleting…' : confirmDelete ? 'Tap again to delete' : 'Delete note'}
              </AppText>
            </Pressable>
          ) : null}
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

/** Why the day is off: a GO holiday, or a Sunday / second Saturday. Renders nothing on working days. */
function DayInfo({ date }: { date: string }) {
  const holiday = getHoliday(date);
  const weeklyOff = weeklyOffLabel(date);
  if (!holiday && !weeklyOff) return null;

  if (!holiday) {
    return (
      <View style={[styles.banner, styles.weeklyOffBanner]}>
        <Icon name="calendar" size={18} color={colors.primary} />
        <AppText variant="small" color="primary" style={styles.flex}>
          {weeklyOff} · State Government offices are closed
        </AppText>
      </View>
    );
  }

  const palette = HOLIDAY_KIND_COLORS[holiday.kind];
  return (
    <View style={[styles.banner, { backgroundColor: palette.soft, borderColor: palette.border }]}>
      <View style={[styles.bannerIcon, { backgroundColor: palette.fg }]}>
        <Icon name="calendar" size={16} color={colors.onPrimary} />
      </View>
      <View style={styles.flex}>
        <AppText variant="overline" style={{ color: palette.fg }}>
          {HOLIDAY_KIND_LABEL[holiday.kind]}
          {weeklyOff ? ` · ${weeklyOff}` : ''}
        </AppText>
        <AppText variant="bodyStrong">{holiday.name}</AppText>
        <AppText variant="caption" color="textSecondary">
          {holiday.kind === 'optional'
            ? `Employees may take up to ${HOLIDAY_GO.maxOptionalHolidays} optional holidays a year, with prior permission.`
            : 'State Government offices are closed.'}
          {holiday.moonDependent ? ' Date may change as per moon sighting.' : ''}
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: sizes.borderWidth,
  },
  bannerIcon: {
    width: 32,
    height: 32,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  weeklyOffBanner: {
    alignItems: 'center',
    backgroundColor: colors.primarySoft,
    borderColor: colors.primarySoft,
  },
  root: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  flex: {
    flex: 1,
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: colors.backdrop,
  },
  sheet: {
    width: '100%',
    maxWidth: sizes.maxContentWidth + spacing.xl * 2,
    alignSelf: 'center',
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
    gap: spacing.md,
    maxHeight: '90%',
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: radius.pill,
    backgroundColor: colors.borderStrong,
    marginBottom: spacing.sm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  dateBadge: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  privacy: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  field: {
    gap: spacing.xs,
  },
  input: {
    ...typography.body,
    color: colors.text,
    minHeight: 180,
    maxHeight: 320,
    padding: spacing.lg,
    borderRadius: radius.md,
    borderWidth: sizes.borderWidthFocus,
    borderColor: colors.accentBorder,
    backgroundColor: colors.accentSoft,
  },
  actions: {
    gap: spacing.sm,
  },
  delete: {
    minHeight: sizes.minTouchTarget,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    borderRadius: radius.md,
  },
  deleteConfirm: {
    backgroundColor: colors.dangerSoft,
  },
  pressed: {
    opacity: 0.6,
  },
});
