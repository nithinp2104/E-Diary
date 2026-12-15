import { useCallback, useEffect, useState } from 'react';

import { toApiError } from '@/lib/api/errors';

import { notesApi } from '../api/notes.api';
import type { DiaryNote } from '../types';

type NotesByDate = Record<string, DiaryNote>;

/**
 * Loads the signed-in user's notes for the diary year and keeps them in sync as they are
 * saved or deleted. State lives in the screen that uses it, so nothing is kept after sign-out.
 */
export function useNotes() {
  const [notes, setNotes] = useState<NotesByDate>({});
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [loadCount, setLoadCount] = useState(0);

  // Fetch on mount and again whenever reload() bumps loadCount.
  useEffect(() => {
    let active = true;
    notesApi
      .list()
      .then((list) => {
        if (!active) return;
        setNotes(Object.fromEntries(list.map((note) => [note.date, note])));
        setLoadError(null);
      })
      .catch((error: unknown) => {
        if (active) setLoadError(toApiError(error).message);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [loadCount]);

  const reload = useCallback(() => {
    setIsLoading(true);
    setLoadCount((count) => count + 1);
  }, []);

  /** Fetches the latest copy of one day's note and updates the local map. */
  const refreshNote = useCallback(async (date: string) => {
    const note = await notesApi.get(date);
    setNotes((current) => {
      const next = { ...current };
      if (note) next[date] = note;
      else delete next[date];
      return next;
    });
    return note;
  }, []);

  const saveNote = useCallback(async (date: string, content: string) => {
    const note = await notesApi.save(date, content);
    setNotes((current) => ({ ...current, [date]: note }));
    return note;
  }, []);

  const deleteNote = useCallback(async (date: string) => {
    await notesApi.remove(date);
    setNotes((current) => {
      const next = { ...current };
      delete next[date];
      return next;
    });
  }, []);

  return { notes, isLoading, loadError, reload, refreshNote, saveNote, deleteNote };
}
