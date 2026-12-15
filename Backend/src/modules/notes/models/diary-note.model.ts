import type { Optional } from 'sequelize';
import {
  AllowNull,
  AutoIncrement,
  BelongsTo,
  Column,
  CreatedAt,
  DataType,
  ForeignKey,
  Model,
  PrimaryKey,
  Table,
  Unique,
  UpdatedAt,
} from 'sequelize-typescript';
import type { Relation } from '../../../common/types/relation.type.js';
import { User } from '../../users/models/user.model.js';

export interface DiaryNoteAttributes {
  id: number;
  userId: number;
  /** Calendar day as YYYY-MM-DD (no time zone). */
  noteDate: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}

export type DiaryNoteCreationAttributes = Optional<DiaryNoteAttributes, 'id' | 'createdAt' | 'updatedAt'>;

/** One private note per user per calendar day. */
@Table({ tableName: 'diary_notes', underscored: true, timestamps: true })
export class DiaryNote extends Model<DiaryNoteAttributes, DiaryNoteCreationAttributes> {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  override id: number;

  @ForeignKey(() => User)
  @AllowNull(false)
  @Unique('diary_notes_user_id_note_date_key')
  @Column(DataType.INTEGER)
  userId: number;

  @AllowNull(false)
  @Unique('diary_notes_user_id_note_date_key')
  @Column(DataType.DATEONLY)
  noteDate: string;

  @AllowNull(false)
  @Column(DataType.TEXT)
  content: string;

  @CreatedAt
  @Column(DataType.DATE)
  override createdAt: Date;

  @UpdatedAt
  @Column(DataType.DATE)
  override updatedAt: Date;

  @BelongsTo(() => User, { foreignKey: 'userId', onDelete: 'CASCADE' })
  user?: Relation<User>;
}
