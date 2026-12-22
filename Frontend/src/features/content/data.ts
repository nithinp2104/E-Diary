/**
 * Sample E-Diary content (fictional people and programmes) from the screen pack.
 * Replace with API data once the backend exposes these sections.
 */
import type { IconName } from '@/components/icon';
import type { Tone } from '@/theme';

export const ORGANISATION_NAME = 'Deccan Public Services Institute';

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

// ─── Mission ─────────────────────────────────────────────────────────────────

export const MISSION = {
  statement: 'Building a capable, citizen-first public service through learning and integrity.',
  quote: 'To build a capable, ethical and citizen-first public service through continuous learning.',
  body:
    'We prepare officers and staff at every level to deliver services efficiently and fairly. Through ' +
    'structured training, accessible information and a culture of accountability, we help every employee ' +
    'do their best work for the people they serve.',
  vision: 'A responsive public institution where every employee is skilled, informed and trusted by citizens.',
  values: [
    { icon: 'shieldCheck', title: 'Integrity', text: 'Honest, transparent conduct in every decision.' },
    { icon: 'users', title: 'Citizen first', text: "Services designed around people's needs." },
    { icon: 'graduation', title: 'Lifelong learning', text: 'Skills that keep pace with change.' },
    { icon: 'squareCheck', title: 'Accountability', text: 'Ownership of outcomes, not just process.' },
  ] satisfies { icon: IconName; title: string; text: string }[],
  objectives: [
    'Train every employee at least twice a year in role-relevant skills.',
    'Make orders, circulars and policies available to all staff within a day of issue.',
    'Move all internal file work to a paperless e-Office system.',
  ],
};

// ─── Home highlights ─────────────────────────────────────────────────────────

export const BANNERS: { id: string; tag: string; title: string; tone: Tone }[] = [
  { id: 'foundation', tag: 'Campus', title: 'Foundation Day — 18 November, Main Auditorium', tone: 'sand' },
  { id: 'rti', tag: 'Webinar', title: 'RTI Act webinar on 25 November, 2:30 PM', tone: 'gold' },
];

export const ANNOUNCEMENTS = [
  { id: 'go142', meta: 'G.O. MS No. 142 · 10 Nov 2026', title: 'Revised travel allowance rates for official tours' },
  { id: 'fd', meta: 'Announcement · 9 Nov 2026', title: 'Foundation Day celebrations on 18 November' },
];

