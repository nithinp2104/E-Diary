import { BadRequestException, Injectable, type PipeTransform } from '@nestjs/common';
import { NOTE_DATE_PATTERN, NOTES_MESSAGES, NOTES_YEAR } from '../notes.constants.js';

/** True for a real calendar day (rejects 2027-02-30) inside the supported year. */
export function isValidNoteDate(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  const match = NOTE_DATE_PATTERN.exec(value);
  if (!match) return false;
  const [year, month, day] = match.slice(1).map(Number);
  if (year !== NOTES_YEAR) return false;
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

/** Validates the `:date` route parameter. */
@Injectable()
export class NoteDatePipe implements PipeTransform<unknown, string> {
  transform(value: unknown): string {
    if (!isValidNoteDate(value)) {
      throw new BadRequestException(NOTES_MESSAGES.invalidDate);
    }
    return value;
  }
}
