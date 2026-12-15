import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op } from 'sequelize';
import { DiaryNote, type DiaryNoteAttributes } from '../models/diary-note.model.js';

/** Plain view of a note. The owner id is deliberately left out: callers already know it. */
export interface DiaryNoteRecord {
  date: string;
  content: string;
  updatedAt: Date;
}

const NOTE_ATTRIBUTES = ['noteDate', 'content', 'updatedAt'] as const;
/** Columns of the diary_notes_user_id_note_date_key unique constraint. */
const UPSERT_CONFLICT_COLUMNS = ['user_id', 'note_date'];

/**
 * Every method takes the owner's id and scopes its query by it, so one user can never
 * read, overwrite or delete another user's notes, whatever date they ask for.
 */
@Injectable()
export class DiaryNotesRepository {
  constructor(@InjectModel(DiaryNote) private readonly noteModel: typeof DiaryNote) {}

  /** Notes of one user between two dates (inclusive), oldest first. */
  async findNotesInRange(userId: number, from: string, to: string): Promise<DiaryNoteRecord[]> {
    const notes = await this.noteModel.findAll({
      where: { userId, noteDate: { [Op.between]: [from, to] } },
      attributes: [...NOTE_ATTRIBUTES],
      order: [['noteDate', 'ASC']],
    });
    return notes.map(toRecord);
  }

  async findNote(userId: number, date: string): Promise<DiaryNoteRecord | null> {
    const note = await this.noteModel.findOne({
      where: { userId, noteDate: date },
      attributes: [...NOTE_ATTRIBUTES],
    });
    return note ? toRecord(note) : null;
  }

  /** Creates the note for that day, or replaces its text if one exists. */
  async upsertNote(userId: number, date: string, content: string): Promise<DiaryNoteRecord> {
    const [note] = await this.noteModel.upsert(
      { userId, noteDate: date, content },
      // Sequelize puts conflictFields into ON CONFLICT verbatim, so they must be column
      // names, although its typings ask for attribute names.
      { conflictFields: UPSERT_CONFLICT_COLUMNS as unknown as (keyof DiaryNoteAttributes)[], returning: true },
    );
    return toRecord(note);
  }

  /** Returns true when a note was deleted. */
  async deleteNote(userId: number, date: string): Promise<boolean> {
    const deleted = await this.noteModel.destroy({ where: { userId, noteDate: date } });
    return deleted > 0;
  }
}

function toRecord(note: DiaryNote): DiaryNoteRecord {
  return { date: note.noteDate, content: note.content, updatedAt: note.updatedAt };
}
