import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { NOTE_CONTENT_MAX_LENGTH } from '../notes.constants.js';

export class UpsertNoteDto {
  @ApiProperty({ example: 'Team meeting at 10am. Submit the quarterly report.', maxLength: NOTE_CONTENT_MAX_LENGTH })
  @Transform(({ value }: { value: unknown }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty()
  @MaxLength(NOTE_CONTENT_MAX_LENGTH)
  content: string;
}
