import { Injectable } from '@nestjs/common';
import type { AuthenticatedUser } from '../../common/interfaces/authenticated-user.interface.js';
import type { DiaryNoteDto } from './dto/note-response.dto.js';
import { NOTES_YEAR } from './notes.constants.js';
import { DiaryNotesRepository } from './repositories/diary-notes.repository.js';

/** The owner is always the authenticated user; it is never taken from the request body or URL. */
@Injectable()
export class NotesService {
  constructor(private readonly notesRepository: DiaryNotesRepository) {}

  listNotes(user: AuthenticatedUser): Promise<DiaryNoteDto[]> {
    return this.notesRepository.findNotesInRange(user.userId, `${NOTES_YEAR}-01-01`, `${NOTES_YEAR}-12-31`);
  }

  /** Returns null when the user has not written anything for that day. */
  getNote(user: AuthenticatedUser, date: string): Promise<DiaryNoteDto | null> {
    return this.notesRepository.findNote(user.userId, date);
  }

  saveNote(user: AuthenticatedUser, date: string, content: string): Promise<DiaryNoteDto> {
    return this.notesRepository.upsertNote(user.userId, date, content);
  }

  /** Idempotent: deleting a day without a note succeeds too. */
  async deleteNote(user: AuthenticatedUser, date: string): Promise<void> {
    await this.notesRepository.deleteNote(user.userId, date);
  }
}
