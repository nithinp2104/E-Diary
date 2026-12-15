import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { DiaryNote } from './models/diary-note.model.js';
import { NotesController } from './notes.controller.js';
import { NotesService } from './notes.service.js';
import { DiaryNotesRepository } from './repositories/diary-notes.repository.js';

@Module({
  imports: [SequelizeModule.forFeature([DiaryNote])],
  controllers: [NotesController],
  providers: [NotesService, DiaryNotesRepository],
})
export class NotesModule {}
