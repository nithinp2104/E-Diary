/**
 * APEDAEWA mission content: purpose, aims & objectives, legal basis and core commitment.
 * Text is condensed from the Association's official profile into plain language.
 */
import type { IconName } from '@/components/icon';
import type { Tone } from '@/theme';

export const MISSION_HEADER = {
  established: 2016,
  place: 'Andhra Pradesh',
  /** One-liner used on the Home "Our mission" card. */
  statement: 'Justice, equality and dignity for every differently abled employee in AP’s power sector.',
};

export const MISSION_SUMMARY = {
  text:
    'Founded in 2016, the Association stands up for every differently abled employee in the five power ' +
    'utilities of Andhra Pradesh. We make sure the rights promised by law and Government Orders actually ' +
    'reach the people they were written for — as a right, not as a favour.',
  highlights: [
    'Fair and uniform implementation of Government Orders',
    'Transfer preference and equal chances of promotion',
    'Accessible workplaces and reasonable accommodation',
    'Dignity at work, with zero tolerance for harassment',
  ],
  stats: [
    { value: '2016', label: 'Established' },
    { value: '5', label: 'Power utilities' },
    { value: '15', label: 'Objectives' },
  ],
};

export const MISSION_UTILITIES = ['APTRANSCO', 'APGENCO', 'APEPDCL', 'APCPDCL', 'APSPDCL'] as const;

export interface PurposePoint {
  icon: IconName;
  title: string;
  text: string;
}

export const PURPOSE: PurposePoint[] = [
  {
    icon: 'users',
    title: 'Who we are',
    text:
      'A common platform that protects the rights, dignity, welfare and service interests of all categories ' +
      'of differently abled employees in APTRANSCO, APGENCO, APEPDCL, APCPDCL and APSPDCL.',
  },
  {
    icon: 'fileText',
    title: 'The gap we address',
    text:
      'The Central and State Governments have issued many welfare orders for persons with disabilities, but ' +
      'they are not applied uniformly across the utilities. Complex, clause-heavy wording leads to different ' +
      'interpretations — and legitimate benefits get delayed or denied.',
  },
  {
    icon: 'mapPin',
    title: 'Fair transfers and postings',
    text:
      'Transfer exemptions and preferential postings must be applied as written: uniformly and objectively, ' +
      'with no extra conditions or individual assessments beyond what the law and the Government Orders prescribe.',
  },
  {
    icon: 'shieldCheck',
    title: 'Dignity at work',
    text:
      'Protection from humiliating language, discrimination and harassment — along with reasonable ' +
      'accommodation, accessible working conditions and equal opportunities for career growth.',
  },
];

/** Problems the Association was formed to fight. */
export const CHALLENGES = [
  'Discrimination',
  'Administrative injustice',
  'Denied Government benefits',
  'Transfer & promotion hurdles',
  'Workplace harassment',
  'Lack of accessible facilities',
];

export const PURPOSE_STATEMENT =
  'Every differently abled employee must receive justice, equality, dignity, reasonable accommodation and the ' +
  'benefits guaranteed by law — without having to depend on sympathy or individual discretion.';

export interface Objective {
  no: number;
  title: string;
  text: string;
}

export interface ObjectiveGroup {
  id: string;
  title: string;
  icon: IconName;
  tone: Tone;
  items: Objective[];
}

export const OBJECTIVE_GROUPS: ObjectiveGroup[] = [
  {
    id: 'rights',
    title: 'Rights & Government Orders',
    icon: 'fileText',
    tone: 'maroon',
    items: [
      {
        no: 1,
        title: 'Implement Government Orders',
        text: 'Proper, uniform implementation of all Central and AP Government Orders on transfers, promotions and welfare in all five utilities.',
      },
      {
        no: 2,
        title: 'Protect transfer preferences',
        text: 'Secure transfer exemptions and preferential postings for eligible employees, without arbitrary discrimination or unauthorised assessments.',
      },
      {
        no: 3,
        title: 'Equal opportunities in promotion',
        text: 'Protect promotional rights under Sections 20(3) and 34 of the RPwD Act, 2016 — disability must never be a reason to deny career growth.',
      },
      {
        no: 12,
        title: 'Equal Opportunity Policies',
        text: 'Get Equal Opportunity Policies and grievance redressal mechanisms framed and enforced in every utility (RPwD Act, Sections 21 and 23).',
      },
    ],
  },
  {
    id: 'workplace',
    title: 'Accessible Workplace',
    icon: 'monitor',
    tone: 'gold',
    items: [
      {
        no: 7,
        title: 'Reasonable accommodation',
        text: 'Suitable working environments, accessible infrastructure and assistive facilities, as required by Section 20(2) of the RPwD Act, 2016.',
      },
      {
        no: 8,
        title: 'Suitable computer work',
        text: 'Reduce excessive, continuous computer work where a disability requires it, with assistive technology and alternative work arrangements.',
      },
      {
        no: 9,
        title: 'Facial recognition attendance exemption',
        text: 'Exemption or alternative attendance for employees who cannot use FRBAS, per G.O.Ms.No.1 (20-01-2023), G.O.Ms.No.35 (07-08-2023) and Section 20(2).',
      },
    ],
  },
  {
    id: 'dignity',
    title: 'Dignity & Protection',
    icon: 'shieldCheck',
    tone: 'wine',
    items: [
      {
        no: 6,
        title: 'Anti-harassment cells',
        text: 'Disability Welfare and Anti-Harassment Cells in each utility to stop discrimination, insults, mental harassment and victimisation.',
      },
      {
        no: 13,
        title: 'Dignity and respect',
        text: 'Guard against degrading language, humiliation and unfair treatment, and build a respectful, inclusive workplace.',
      },
      {
        no: 10,
        title: 'Legal support and grievances',
        text: 'Represent affected employees before managements, Government and the State Commissioner for Persons with Disabilities, and take legal action where needed.',
      },
    ],
  },
  {
    id: 'voice',
    title: 'Voice & Unity',
    icon: 'users',
    tone: 'olive',
    items: [
      {
        no: 4,
        title: 'Recognition of the Association',
        text: 'Formal recognition in all five utilities, on par with other recognised employee associations.',
      },
      {
        no: 5,
        title: 'Liaison Officers',
        text: 'Dedicated Liaison / Nodal Officers in each utility to monitor disability-related orders and welfare measures.',
      },
      {
        no: 15,
        title: 'Collective representation',
        text: 'Submit representations, memorandums and policy proposals to the Government, Energy Department, GAD and all five managements.',
      },
      {
        no: 11,
        title: 'Awareness of rights',
        text: 'Explain Government Orders, the RPwD Act, 2016 and key court judgments in simple language to employees and officers.',
      },
      {
        no: 14,
        title: 'Unity and welfare',
        text: 'Unite all differently abled employees across the five utilities and support their growth, motivation and wellbeing.',
      },
    ],
  },
];

export interface LegalRef {
  ref: string;
  text: string;
}

export const LEGAL_GROUPS: { title: string; items: LegalRef[] }[] = [
  {
    title: 'Constitution of India',
    items: [{ ref: 'Art. 14, 16 & 21', text: 'Equality, equal opportunity in employment and the right to dignity.' }],
  },
  {
    title: 'RPwD Act, 2016',
    items: [
      { ref: 'Sec. 3', text: 'Equality and non-discrimination.' },
      { ref: 'Sec. 20(2)', text: 'Reasonable accommodation and a suitable working environment.' },
      { ref: 'Sec. 20(3)', text: 'No denial of promotion merely on the ground of disability.' },
      { ref: 'Sec. 20(5)', text: 'Government policies on posting and transfer of employees with disabilities.' },
      { ref: 'Sec. 21', text: 'Equal Opportunity Policy.' },
      { ref: 'Sec. 23', text: 'Grievance Redressal Officer.' },
      { ref: 'Sec. 34', text: 'Reservation in employment and promotion, as per Government instructions.' },
    ],
  },
  {
    title: 'Andhra Pradesh Government Orders',
    items: [
      {
        ref: 'G.O.Ms.No.4 · 09-02-2019',
        text: '4% reservation for persons with benchmark disabilities in appointments and promotions.',
      },
      {
        ref: 'G.O.Ms.No.42 · 19-10-2011',
        text: 'Reservation in promotions for differently abled employees, with carry-forward of unfilled vacancies.',
      },
      {
        ref: 'G.O.Ms.No.29 · 12-03-2024',
        text: 'Five more years for visually challenged employees to pass departmental tests, with full service benefits.',
      },
      {
        ref: 'G.O.Ms.No.23 · 15-05-2025',
        text: 'Transfer preference for visually challenged employees and those with 40% or more disability, subject to its conditions.',
      },
      {
        ref: 'G.O.Ms.No.1 · 20-01-2023',
        text: 'FRBAS exemption for visually impaired employees until accessibility is provided.',
      },
      {
        ref: 'G.O.Ms.No.35 · 07-08-2023',
        text: 'FRBAS exemption for specified employees with 90% or more permanent impairment of both upper limbs.',
      },
    ],
  },
];

export const JUDGMENTS: LegalRef[] = [
  {
    ref: 'Union of India v. National Federation of the Blind (2013)',
    text: 'Civil Appeal No. 9096/2013 — reservation is computed on total vacancies in the cadre strength.',
  },
  {
    ref: 'Vikash Kumar v. UPSC (2021)',
    text: 'Civil Appeal No. 273/2021 — reasonable accommodation and disability rights.',
  },
  {
    ref: 'State of Kerala v. Leesamma Joseph (2021)',
    text: 'Civil Appeal No. 59/2021 — principles of disability reservation in promotion.',
  },
];

export const LEGAL_NOTE =
  'How State transfer guidelines apply to each utility must also be checked against that utility’s service ' +
  'regulations and its rules for specialised operational systems.';

export const OFFICIAL_LINKS = [
  {
    label: 'Rights of Persons with Disabilities Act, 2016',
    source: 'India Code',
    url: 'https://www.indiacode.nic.in/handle/123456789/13684',
  },
  {
    label: 'AP G.O.Ms.No.23 (15-05-2025) — Transfer Guidelines',
    source: 'PDF',
    url: 'https://www.aputf.org/wp-content/uploads/2025/05/2025FIN_MS23_E-Dt.15.05.2025.pdf',
  },
];

/** "Not X – Y" pairs of the Association's core message. */
export const COMMITMENT = [
  { not: 'Sympathy', but: 'Justice' },
  { not: 'Favours', but: 'Equality' },
  { not: 'Discrimination', but: 'Dignity' },
  { not: 'Exclusion', but: 'Inclusion' },
];

export const CLOSING_STATEMENT =
  'To turn Government Orders into real benefits, statutory rights into practical protection, and ' +
  'administrative assurances into meaningful action — for every differently abled employee in the Andhra ' +
  'Pradesh electricity sector.';
