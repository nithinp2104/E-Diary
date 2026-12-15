/** The diary calendar currently covers a single year. */
export const NOTES_YEAR = 2027;

/** Upper bound on a single day's note, in characters. */
export const NOTE_CONTENT_MAX_LENGTH = 5000;

/** Calendar date in ISO form, e.g. 2027-01-10. */
export const NOTE_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

export const NOTES_MESSAGES = {
  invalidDate: `Date must be a real calendar day in ${NOTES_YEAR}, formatted YYYY-MM-DD`,
} as const;
