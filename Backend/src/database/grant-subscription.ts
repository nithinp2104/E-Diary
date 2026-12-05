/**
 * TESTING/ADMIN TOOL: grants (or revokes) subscription access for one user until a
 * payment gateway exists.
 *
 *   npm run subscription:grant -- <email> [days]   default 30 days from now
 *   npm run subscription:grant -- <email> 0        revoke (expires now)
 */
import 'reflect-metadata';
import { QueryTypes, Sequelize } from 'sequelize';
import { toDatabaseConfig } from '../config/database.config.js';
import { validateDatabaseEnv } from '../config/env.validation.js';
import { buildSequelizeOptions } from './sequelize.config.js';

const DEFAULT_DAYS = 30;

async function main(): Promise<void> {
  const [rawEmail, rawDays] = process.argv.slice(2);
  const email = rawEmail?.trim().toLowerCase();
  const days = rawDays === undefined ? DEFAULT_DAYS : Number(rawDays);
  if (!email || !Number.isInteger(days) || days < 0) {
    console.error('Usage: npm run subscription:grant -- <email> [days >= 0]');
    process.exitCode = 1;
    return;
  }

  const env = validateDatabaseEnv(process.env);
  const sequelize = new Sequelize(buildSequelizeOptions(toDatabaseConfig((key) => env[key])));
  try {
    const expiresAt = new Date(Date.now() + days * 24 * 60 * 60 * 1000);
    const rows = await sequelize.query<{ id: number; email: string }>(
      'UPDATE users SET subscription_expires_at = :expiresAt, updated_at = NOW() WHERE email = :email RETURNING id, email',
      { replacements: { expiresAt, email }, type: QueryTypes.SELECT },
    );
    if (rows.length === 0) {
      console.error(`No user found with email ${email}`);
      process.exitCode = 1;
      return;
    }
    console.log(
      days === 0
        ? `Subscription revoked for ${email}`
        : `Subscription active for ${email} until ${expiresAt.toISOString()}`,
    );
  } finally {
    await sequelize.close();
  }
}

await main();
