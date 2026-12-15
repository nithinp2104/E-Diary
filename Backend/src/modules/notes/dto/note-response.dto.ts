import { ApiProperty } from '@nestjs/swagger';

export class DiaryNoteDto {
  @ApiProperty({ example: '2027-01-10', description: 'Calendar day, YYYY-MM-DD.' })
  date: string;

  @ApiProperty({ example: 'Team meeting at 10am.' })
  content: string;

  @ApiProperty({ example: '2027-01-10T09:30:00.000Z' })
  updatedAt: Date;
}

export class DiaryNoteResponseDto {
  @ApiProperty({ example: true })
  success: true;

  @ApiProperty({ example: 'Note saved' })
  message: string;

  @ApiProperty({ type: DiaryNoteDto, nullable: true })
  data: DiaryNoteDto | null;
}

export class DiaryNoteListResponseDto {
  @ApiProperty({ example: true })
  success: true;

  @ApiProperty({ example: 'Notes retrieved' })
  message: string;

  @ApiProperty({ type: [DiaryNoteDto] })
  data: DiaryNoteDto[];
}
