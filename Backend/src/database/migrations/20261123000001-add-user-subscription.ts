import { DataTypes } from 'sequelize';
import type { Migration } from './migration-context.js';

/** Adds the end of the user's paid access window. NULL means the user never subscribed. */
export const addUserSubscription: Migration = {
  name: '20261123000001-add-user-subscription',

  async up({ context: { queryInterface } }) {
    await queryInterface.addColumn('users', 'subscription_expires_at', {
      type: DataTypes.DATE,
      allowNull: true,
    });
  },

  async down({ context: { queryInterface } }) {
    await queryInterface.removeColumn('users', 'subscription_expires_at');
  },
};
