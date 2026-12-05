import { env } from '@/config/env';

import type { SubscriptionStatus, UserProfile } from '../types/auth.types';

/**
 * Derives subscription status from the server-provided profile only.
 * The result is held in memory and is never persisted, so a local flag can
 * never grant access. The backend remains the authority on protected data.
 *
 * The backend `UserProfileDto` (GET /auth/me) reports `subscriptionStatus`;
 * anything other than an explicit `active`/`expired` resolves to `unknown`,
 * which does not grant access.
 */
export function resolveSubscriptionStatus(user: UserProfile | null): SubscriptionStatus {
  // Development-only bypass (see env.devAssumeSubscription). Never active in production builds.
  if (env.devAssumeSubscription && user) return 'active';
  if (user?.subscriptionStatus === 'active') return 'active';
  if (user?.subscriptionStatus === 'expired') return 'expired';
  return 'unknown';
}
