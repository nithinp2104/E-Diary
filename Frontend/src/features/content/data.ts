/**
 * Sample E-Diary content (fictional people and programmes) from the screen pack.
 * Replace with API data once the backend exposes these sections.
 */
import type { IconName } from '@/components/icon';
import type { Tone } from '@/theme';

export const ORGANISATION_NAME = 'Deccan Public Services Institute';

// ─── Organisation ────────────────────────────────────────────────────────────

export type PersonGroup = 'leadership' | 'hod' | 'staff';

export interface Person {
  id: string;
  name: string;
  role: string;
  department?: string;
  group: PersonGroup;
  tone: Tone;
  /** Remote or bundled photo. Initials are shown until one is supplied. */
  photo?: string;
}

export const PEOPLE: Person[] = [
  { id: 'mr', name: 'Dr. Meera Raghavan', role: 'Director General', group: 'leadership', tone: 'blue' },
  { id: 'ak', name: 'Arvind Kulkarni', role: 'Additional Director', group: 'leadership', tone: 'teal' },
  { id: 'fb', name: 'Farah Begum', role: 'Registrar', group: 'leadership', tone: 'sand' },
  { id: 'sv', name: 'Srinivas Varma', role: 'Joint Director', group: 'leadership', tone: 'lilac' },
  { id: 'ag', name: 'Anjali Gupta', role: 'Chief Vigilance Officer', group: 'leadership', tone: 'mint' },
  { id: 'hk', name: 'Harish Kumar', role: 'Chief Administrative Officer', group: 'leadership', tone: 'peach' },

  { id: 'sr', name: 'Sunita Reddy', role: 'Joint Director', department: 'Training', group: 'hod', tone: 'lilac' },
  { id: 'rm', name: 'Rahul Menon', role: 'Deputy Director', department: 'Administration', group: 'hod', tone: 'blue' },
  { id: 'pn', name: 'Priya Nair', role: 'Accounts Officer', department: 'Finance', group: 'hod', tone: 'mint' },
  { id: 'ki', name: 'Kavya Iyer', role: 'Assistant Director', department: 'HR', group: 'hod', tone: 'sand' },
  { id: 'is', name: 'Imran Shaikh', role: 'Systems Officer', department: 'IT', group: 'hod', tone: 'teal' },
  { id: 'dj', name: 'Deepa Joshi', role: 'Research Associate', department: 'Research', group: 'hod', tone: 'peach' },

  { id: 'vr', name: 'Vikram Rao', role: 'Section Officer', department: 'Administration', group: 'staff', tone: 'blue' },
  { id: 'nk', name: 'Nikhil Kapoor', role: 'Course Director', department: 'Training', group: 'staff', tone: 'teal' },
  { id: 'lt', name: 'Lakshmi Thomas', role: 'Training Coordinator', department: 'Training', group: 'staff', tone: 'sand' },
  { id: 'ap', name: 'Arjun Pillai', role: 'Senior Assistant', department: 'Finance', group: 'staff', tone: 'mint' },
  { id: 'ss', name: 'Sneha Shetty', role: 'Welfare Officer', department: 'HR', group: 'staff', tone: 'lilac' },
  { id: 'md', name: 'Manoj Das', role: 'Network Engineer', department: 'IT', group: 'staff', tone: 'peach' },
];

export const PERSON_GROUPS: { id: PersonGroup; label: string; filterLabel: string }[] = [
  { id: 'leadership', label: 'Leadership', filterLabel: 'Leadership' },
  { id: 'hod', label: 'Heads of Department', filterLabel: 'HoDs' },
  { id: 'staff', label: 'Staff', filterLabel: 'Staff' },
];

export function getInitials(name: string): string {
  const parts = name
    .replace(/^(dr|mr|mrs|ms|prof)\.?\s+/i, '')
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

// ─── Trainings ───────────────────────────────────────────────────────────────

export type TrainingMode = 'classroom' | 'online' | 'workshop';

export interface Training {
  id: string;
  title: string;
  summary: string;
  mode: TrainingMode;
  dateLabel: string;
  /** Short date for compact tiles, e.g. { month: 'NOV', day: '18' }. */
  start: { month: string; day: string };
  venue: string;
  schedule: string;
  tone: Tone;
  fewSeats?: boolean;
}

export const TRAINING_MODES: { id: TrainingMode; label: string }[] = [
  { id: 'classroom', label: 'Classroom' },
  { id: 'online', label: 'Online' },
  { id: 'workshop', label: 'Workshop' },
];

export const TRAININGS: Training[] = [
  {
    id: 'e-office',
    title: 'e-Office & Digital File Management',
    summary: 'Hands-on training on creating, routing and closing files in the e-Office system.',
    mode: 'classroom',
    dateLabel: '18–20 Nov',
    start: { month: 'NOV', day: '18' },
    venue: 'Training Hall B',
    schedule: '3 days · 10:00–4:30',
    tone: 'blue',
    fewSeats: true,
  },
  {
    id: 'rti',
    title: 'RTI Act: Handling Requests Well',
    summary: 'Timelines, exemptions and drafting clear replies to information requests.',
    mode: 'online',
    dateLabel: '25 Nov',
    start: { month: 'NOV', day: '25' },
    venue: 'Live webinar',
    schedule: '1 day · 2:30–5:00',
    tone: 'teal',
  },
  {
    id: 'leadership',
    title: 'Leadership for Section Officers',
    summary: 'Team management, delegation and handling grievances with empathy.',
    mode: 'workshop',
    dateLabel: '2–4 Dec',
    start: { month: 'DEC', day: '2' },
    venue: 'Conference Room 1',
    schedule: '3 days · residential',
    tone: 'lilac',
  },
  {
    id: 'noting',
    title: 'Noting & Drafting Essentials',
    summary: 'Writing clear notes, drafts and office memoranda that move files faster.',
    mode: 'classroom',
    dateLabel: '9–10 Dec',
    start: { month: 'DEC', day: '9' },
    venue: 'Training Hall A',
    schedule: '2 days · 10:00–4:30',
    tone: 'mint',
  },
];

export const TRAININGS_PERIOD = 'November – December 2026';

// ─── Departments ─────────────────────────────────────────────────────────────

export interface Department {
  id: string;
  name: string;
  description: string;
  head: string;
  staffCount: number;
  icon: IconName;
  tone: Tone;
}

export const DEPARTMENTS: Department[] = [
  {
    id: 'admin',
    name: 'Administration',
    description: 'Establishment, estates, records and general services.',
    head: 'Rahul Menon',
    staffCount: 48,
    icon: 'building',
    tone: 'blue',
  },
  {
    id: 'finance',
    name: 'Finance & Accounts',
    description: 'Budget, salaries, bills and audit compliance.',
    head: 'Priya Nair',
    staffCount: 32,
    icon: 'card',
    tone: 'mint',
  },
  {
    id: 'hr',
    name: 'Human Resources',
    description: 'Recruitment, leave, service records and welfare.',
    head: 'Kavya Iyer',
    staffCount: 26,
    icon: 'userCheck',
    tone: 'sand',
  },
  {
    id: 'training',
    name: 'Training & Capacity Building',
    description: 'Induction, refresher courses and faculty programmes.',
    head: 'Sunita Reddy',
    staffCount: 41,
    icon: 'graduation',
    tone: 'lilac',
  },
  {
    id: 'it',
    name: 'Information Technology',
    description: 'e-Office, networks, devices and user support.',
    head: 'Imran Shaikh',
    staffCount: 22,
    icon: 'monitor',
    tone: 'teal',
  },
  {
    id: 'research',
    name: 'Research & Publications',
    description: 'Policy studies, case studies and the quarterly journal.',
    head: 'Deepa Joshi',
    staffCount: 45,
    icon: 'book',
    tone: 'peach',
  },
];

// ─── Home highlights ─────────────────────────────────────────────────────────

export const BANNERS: { id: string; tag: string; title: string; tone: Tone }[] = [
  { id: 'foundation', tag: 'Campus', title: 'Foundation Day — 18 November, Main Auditorium', tone: 'sand' },
  { id: 'eoffice', tag: 'Training', title: 'e-Office training — few seats left for 18–20 Nov', tone: 'blue' },
  { id: 'rti', tag: 'Webinar', title: 'RTI Act webinar on 25 November, 2:30 PM', tone: 'teal' },
];

export const ANNOUNCEMENTS = [
  { id: 'go142', meta: 'G.O. MS No. 142 · 10 Nov 2026', title: 'Revised travel allowance rates for official tours' },
  { id: 'fd', meta: 'Announcement · 9 Nov 2026', title: 'Foundation Day celebrations on 18 November' },
];

export const HOLIDAYS = [
  { id: 'h1', label: 'Next · Sat', date: '28 Nov', name: 'Fourth Saturday' },
  { id: 'h2', label: 'Fri', date: '25 Dec', name: 'Christmas Day' },
];
