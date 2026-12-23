/** Shared content helpers and the home screen highlight banners. */
import type { Tone } from '@/theme';

// ─── People ───────────────────────────────────────────────────────────────────

export function getInitials(name: string): string {
  const parts = name
    .replace(/^(dr|mr|mrs|ms|prof|sri|smt|kum)\.?\s+/i, '')
    .replace(/\s+garu$/i, '')
    .split(/\s+/)
    .filter(Boolean);
  const first = parts[0]?.charAt(0) ?? '';
  const last = parts.length > 1 ? parts[parts.length - 1].charAt(0) : '';
  return (first + last).toUpperCase();
}

// ─── Home highlights ─────────────────────────────────────────────────────────

export const BANNERS: { id: string; tag: string; title: string; tone: Tone }[] = [
  { id: 'liaison', tag: 'Achievement', title: 'APEDAEWA Liaison Officer recognised by APGENCO for 2026–27', tone: 'gold' },
  { id: 'reservation', tag: 'Know your rights', title: '4% reservation in appointments and promotions — G.O.Ms.No.4', tone: 'sand' },
];

