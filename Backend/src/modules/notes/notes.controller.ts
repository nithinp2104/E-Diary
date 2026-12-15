import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Put, UseGuards } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { BEARER_AUTH_NAME } from '../../common/constants/auth.constants.js';
import { CurrentUser } from '../../common/decorators/current-user.decorator.js';
import { ResponseMessage } from '../../common/decorators/response-message.decorator.js';
import { ApiEmptyResponseDto, ApiErrorResponseDto } from '../../common/dto/api-response.dto.js';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard.js';
import type { AuthenticatedUser } from '../../common/interfaces/authenticated-user.interface.js';
import { DiaryNoteDto, DiaryNoteListResponseDto, DiaryNoteResponseDto } from './dto/note-response.dto.js';
import { UpsertNoteDto } from './dto/upsert-note.dto.js';
import { NOTES_YEAR } from './notes.constants.js';
import { NotesService } from './notes.service.js';
import { NoteDatePipe } from './pipes/note-date.pipe.js';

const DATE_PARAM = { name: 'date', example: `${NOTES_YEAR}-01-10`, description: `A day in ${NOTES_YEAR}, YYYY-MM-DD` };

/** Private day notes. Every route acts only on the signed-in user's own notes. */
@ApiTags('Notes')
@ApiBearerAuth(BEARER_AUTH_NAME)
@ApiUnauthorizedResponse({ description: 'Missing or invalid access token', type: ApiErrorResponseDto })
@UseGuards(JwtAuthGuard)
@Controller('notes')
export class NotesController {
  constructor(private readonly notesService: NotesService) {}

  @Get()
  @ResponseMessage('Notes retrieved')
  @ApiOperation({ summary: `List the current user's notes for ${NOTES_YEAR}` })
  @ApiOkResponse({ type: DiaryNoteListResponseDto })
  list(@CurrentUser() user: AuthenticatedUser): Promise<DiaryNoteDto[]> {
    return this.notesService.listNotes(user);
  }

  @Get(':date')
  @ResponseMessage('Note retrieved')
  @ApiOperation({ summary: 'Get the note for one day; data is null when there is none' })
  @ApiParam(DATE_PARAM)
  @ApiOkResponse({ type: DiaryNoteResponseDto })
  @ApiBadRequestResponse({ description: 'Invalid date', type: ApiErrorResponseDto })
  get(@CurrentUser() user: AuthenticatedUser, @Param('date', NoteDatePipe) date: string): Promise<DiaryNoteDto | null> {
    return this.notesService.getNote(user, date);
  }

  @Put(':date')
  @HttpCode(HttpStatus.OK)
  @ResponseMessage('Note saved')
  @ApiOperation({ summary: 'Create or replace the note for one day' })
  @ApiParam(DATE_PARAM)
  @ApiOkResponse({ type: DiaryNoteResponseDto })
  @ApiBadRequestResponse({ description: 'Invalid date or note text', type: ApiErrorResponseDto })
  save(
    @CurrentUser() user: AuthenticatedUser,
    @Param('date', NoteDatePipe) date: string,
    @Body() dto: UpsertNoteDto,
  ): Promise<DiaryNoteDto> {
    return this.notesService.saveNote(user, date, dto.content);
  }

  @Delete(':date')
  @HttpCode(HttpStatus.OK)
  @ResponseMessage('Note deleted')
  @ApiOperation({ summary: 'Delete the note for one day' })
  @ApiParam(DATE_PARAM)
  @ApiOkResponse({ type: ApiEmptyResponseDto })
  @ApiBadRequestResponse({ description: 'Invalid date', type: ApiErrorResponseDto })
  async remove(@CurrentUser() user: AuthenticatedUser, @Param('date', NoteDatePipe) date: string): Promise<void> {
    await this.notesService.deleteNote(user, date);
  }
}
