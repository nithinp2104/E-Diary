import { DataTypes } from 'sequelize';
import type { Migration } from './migration-context.js';

const TABLE = 'diary_notes';

/** Private day notes: at most one per user per calendar day. Deleted with their user. */
export const createDiaryNotesTable: Migration = {
  name: '20261215000001-create-diary-notes',

  async up({ context: { queryInterface, sequelize } }) {
    await sequelize.transaction(async (transaction) => {
      await queryInterface.createTable(
        TABLE,
        {
          id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true, allowNull: false },
          user_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: { model: 'users', key: 'id' },
            onDelete: 'CASCADE',
            onUpdate: 'CASCADE',
          },
          note_date: { type: DataTypes.DATEONLY, allowNull: false },
          content: { type: DataTypes.TEXT, allowNull: false },
          created_at: { type: DataTypes.DATE, allowNull: false, defaultValue: sequelize.fn('NOW') },
          updated_at: { type: DataTypes.DATE, allowNull: false, defaultValue: sequelize.fn('NOW') },
        },
        { transaction },
      );

      // Also serves the "notes of user X between two dates" query.
      await queryInterface.addConstraint(TABLE, {
        type: 'unique',
        name: 'diary_notes_user_id_note_date_key',
        fields: ['user_id', 'note_date'],
        transaction,
      });
    });
  },

  async down({ context: { queryInterface } }) {
    await queryInterface.dropTable(TABLE);
  },
};
