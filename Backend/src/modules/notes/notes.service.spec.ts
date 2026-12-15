import { BadRequestException } from '@nestjs/common';
import type { AuthenticatedUser } from '../../common/interfaces/authenticated-user.interface.js';
import { NotesService } from './notes.service.js';
import { isValidNoteDate, NoteDatePipe } from './pipes/note-date.pipe.js';
import type { DiaryNotesRepository } from './repositories/diary-notes.repository.js';

const alice: AuthenticatedUser = { userId: 1, sessionId: 'a' };
const bob: AuthenticatedUser = { userId: 2, sessionId: 'b' };

describe('NoteDatePipe', () => {
  it.each(['2027-01-10', '2027-02-28', '2027-12-31'])('accepts %s', (date) => {
    expect(new NoteDatePipe().transform(date)).toBe(date);
  });

  it.each(['2027-02-29', '2027-13-01', '2026-12-31', '2028-01-01', '2027-1-10', 'jan-10', '', undefined])(
    'rejects %s',
    (date) => {
      expect(isValidNoteDate(date)).toBe(false);
      expect(() => new NoteDatePipe().transform(date)).toThrow(BadRequestException);
    },
  );
});

describe('NotesService', () => {
  const repository = {
    findNotesInRange: vi.fn<DiaryNotesRepository['findNotesInRange']>(),
    findNote: vi.fn<DiaryNotesRepository['findNote']>(),
    upsertNote: vi.fn<DiaryNotesRepository['upsertNote']>(),
    deleteNote: vi.fn<DiaryNotesRepository['deleteNote']>(),
  };
  const service = new NotesService(repository as unknown as DiaryNotesRepository);

  beforeEach(() => vi.clearAllMocks());

  it('always scopes queries to the signed-in user', async () => {
    repository.findNotesInRange.mockResolvedValue([]);
    repository.findNote.mockResolvedValue(null);
    repository.upsertNote.mockResolvedValue({ date: '2027-01-10', content: 'x', updatedAt: new Date() });
    repository.deleteNote.mockResolvedValue(true);

    await service.listNotes(alice);
    await service.getNote(bob, '2027-01-10');
    await service.saveNote(alice, '2027-01-10', 'x');
    await service.deleteNote(bob, '2027-01-10');

    expect(repository.findNotesInRange).toHaveBeenCalledWith(1, '2027-01-01', '2027-12-31');
    expect(repository.findNote).toHaveBeenCalledWith(2, '2027-01-10');
    expect(repository.upsertNote).toHaveBeenCalledWith(1, '2027-01-10', 'x');
    expect(repository.deleteNote).toHaveBeenCalledWith(2, '2027-01-10');
  });

  it('returns null for a day without a note', async () => {
    repository.findNote.mockResolvedValue(null);
    await expect(service.getNote(alice, '2027-03-01')).resolves.toBeNull();
  });
});
