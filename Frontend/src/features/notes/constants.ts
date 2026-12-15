/** Mirrors backend `modules/notes/notes.constants.ts`. */
export const NOTES_YEAR = 2027;
export const NOTE_CONTENT_MAX_LENGTH = 5000;

export const NOTES_ENDPOINTS = {
  list: '/notes',
  byDate: (date: string) => `/notes/${date}`,
} as const;
