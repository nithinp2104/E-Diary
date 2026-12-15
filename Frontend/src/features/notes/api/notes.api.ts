import { apiClient } from '@/lib/api/client';
import { ApiError, unwrapData } from '@/lib/api/errors';
import type { ApiSuccessResponse } from '@/lib/api/types';

import { NOTES_ENDPOINTS } from '../constants';
import type { DiaryNote } from '../types';

function isDiaryNote(value: unknown): value is DiaryNote {
  if (typeof value !== 'object' || value === null) return false;
  const note = value as Record<string, unknown>;
  return typeof note.date === 'string' && typeof note.content === 'string' && typeof note.updatedAt === 'string';
}

function isDiaryNoteList(value: unknown): value is DiaryNote[] {
  return Array.isArray(value) && value.every(isDiaryNote);
}

/**
 * The signed-in user's private day notes. The backend identifies the owner from the access
 * token alone, so these calls can only ever reach the current user's notes.
 */
export const notesApi = {
  async list(): Promise<DiaryNote[]> {
    const { data } = await apiClient.get<ApiSuccessResponse<DiaryNote[]>>(NOTES_ENDPOINTS.list);
    return unwrapData(data, isDiaryNoteList);
  },

  /** Resolves to null when there is no note for that day. */
  async get(date: string): Promise<DiaryNote | null> {
    const { data } = await apiClient.get<ApiSuccessResponse<DiaryNote>>(NOTES_ENDPOINTS.byDate(date));
    if (data?.success === true && data.data === null) return null;
    return unwrapData(data, isDiaryNote);
  },

  async save(date: string, content: string): Promise<DiaryNote> {
    const { data } = await apiClient.put<ApiSuccessResponse<DiaryNote>>(NOTES_ENDPOINTS.byDate(date), { content });
    return unwrapData(data, isDiaryNote);
  },

  async remove(date: string): Promise<void> {
    const { data } = await apiClient.delete<ApiSuccessResponse<null>>(NOTES_ENDPOINTS.byDate(date));
    if (data?.success !== true) {
      throw new ApiError('invalid_response', 'Received an unexpected response from the server.');
    }
  },
};
