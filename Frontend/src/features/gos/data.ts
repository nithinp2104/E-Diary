import type { IconName } from '@/components/icon';
import type { Tone } from '@/theme';

/**
 * Government Orders, Acts, judgments and circulars relevant to differently abled employees.
 * Each PDF is served by the backend from `Backend/assets/public/gos/` under `/files/gos/`.
 */

export type GoCategory = 'reservation' | 'service' | 'benefits' | 'law';

export const GO_CATEGORIES: { id: GoCategory; label: string; icon: IconName; tone: Tone }[] = [
  { id: 'reservation', label: 'Reservation & roster', icon: 'userCheck', tone: 'maroon' },
  { id: 'service', label: 'Service matters', icon: 'graduation', tone: 'gold' },
  { id: 'benefits', label: 'Welfare & benefits', icon: 'card', tone: 'olive' },
  { id: 'law', label: 'Acts & judgments', icon: 'shieldCheck', tone: 'wine' },
];

export interface GoDocument {
  id: string;
  /** Short reference, e.g. "G.O.Ms.No.4". */
  number: string;
  /** ISO date (YYYY-MM-DD), used for sorting. */
  date: string;
  /** Issuing department or authority. */
  issuedBy: string;
  title: string;
  /** Plain-language summary shown under the heading. */
  summary: string;
  /** Key points, one line each. */
  points: string[];
  category: GoCategory;
  pdfPath: string;
}

export const GO_DOCUMENTS: GoDocument[] = [
  {
    id: 'go-ms-13-2026',
    number: 'G.O.Ms.No.13',
    date: '2026-04-17',
    issuedBy: 'WCDA&SC Department, Govt. of A.P.',
    title: 'Selection committee for the State Commissioner for Persons with Disabilities',
    summary:
      'Constitutes a Search-cum-Selection Committee to recommend a candidate for appointment as the ' +
      'Andhra Pradesh State Commissioner for Persons with Disabilities under the RPwD Act, 2016.',
    points: [
      'Committee shortlists and recommends a panel for the State Commissioner post.',
      'Strengthens the statutory grievance forum for persons with disabilities in the State.',
    ],
    category: 'law',
    pdfPath: '/files/gos/go-ms-13-2026.pdf',
  },
  {
    id: 'go-ms-29-2024',
    number: 'G.O.Ms.No.29',
    date: '2024-03-12',
    issuedBy: 'General Administration (Ser.C) Department',
    title: 'Five more years for visually challenged employees to pass departmental tests',
    summary:
      'Visually challenged employees get a further five years, or until departmental test books are available ' +
      'in Braille, to pass the departmental tests required after promotion. They keep full service benefits in the meantime.',
    points: [
      'Extension of 5 years, or until Braille books are available, whichever is later.',
      'Increments, regularisation of probation and AAS at 6, 12, 18 and 24 years are not withheld.',
    ],
    category: 'service',
    pdfPath: '/files/gos/go-ms-29-2024.pdf',
  },
  {
    id: 'go-ms-87-2022',
    number: 'G.O.Ms.No.87',
    date: '2022-09-02',
    issuedBy: 'General Administration (Ser.C) Department',
    title: 'One more chance for visually challenged employees to pass departmental tests',
    summary:
      'Gives visually challenged employees who were promoted one more year, as a last chance, to pass the ' +
      'departmental tests prescribed for the promoted post.',
    points: ['One-year extension granted as a last chance.', 'Later extended by five years through G.O.Ms.No.29 of 2024.'],
    category: 'service',
    pdfPath: '/files/gos/go-ms-87-2022.pdf',
  },
  {
    id: 'go-ms-4-2019',
    number: 'G.O.Ms.No.4',
    date: '2019-02-09',
    issuedBy: 'WCDA&SC Department, Govt. of A.P.',
    title: '4% reservation for persons with benchmark disabilities in appointments and promotions',
    summary:
      'Raises the reservation for persons with benchmark disabilities from 3% to 4% in direct recruitment and ' +
      'promotions, as required by Section 34 of the RPwD Act, 2016.',
    points: [
      '1% each for (a) blind and low vision, (b) deaf and hard of hearing, (c) locomotor disability.',
      '1% for (d) autism, intellectual disability, mental illness and (e) multiple disabilities.',
      'Adds a new roster point, 82, to the 100-point roster.',
    ],
    category: 'reservation',
    pdfPath: '/files/gos/go-ms-4-2019.pdf',
  },
  {
    id: 'go-ms-188-2017',
    number: 'G.O.Ms.No.188',
    date: '2017-12-18',
    issuedBy: 'General Administration (Ser.D) Department',
    title: 'Rule 22 amended to give promotion reservation to physically handicapped persons',
    summary:
      'Amends Rule 22 of the A.P. State and Subordinate Service Rules so that the reservation in promotions for ' +
      'physically handicapped persons is part of the service rules.',
    points: ['Takes effect retrospectively from 19-10-2011, the date of G.O.Ms.No.42.'],
    category: 'reservation',
    pdfPath: '/files/gos/go-ms-188-2017.pdf',
  },
  {
    id: 'go-ms-3-2015',
    number: 'G.O.Ms.No.3',
    date: '2015-02-12',
    issuedBy: 'General Administration (Ser.D) Department',
    title: 'Roster points for blind and low vision candidates revised',
    summary:
      'Changes the roster so that point 6 goes to Blind / Low Vision (Open) and point 106 to Blind / Low Vision (Women).',
    points: ['Clarifies how the visually challenged quota is filled in each roster cycle.'],
    category: 'reservation',
    pdfPath: '/files/gos/go-ms-3-2015.pdf',
  },
  {
    id: 'go-ms-99-2013',
    number: 'G.O.Ms.No.99',
    date: '2013-03-04',
    issuedBy: 'General Administration (Ser.D) Department',
    title: 'Roster points for differently abled persons fixed in Rule 22',
    summary:
      'Amends Rule 22 of the A.P. State and Subordinate Service Rules to fix the roster points, for women and open ' +
      'category, reserved for differently abled persons across three roster cycles.',
    points: ['Gives a clear, rule-based roster position for each disability category.'],
    category: 'reservation',
    pdfPath: '/files/gos/go-ms-99-2013.pdf',
  },
  {
    id: 'go-ms-42-2011',
    number: 'G.O.Ms.No.42',
    date: '2011-10-19',
    issuedBy: 'WCD&SC Department, Govt. of A.P.',
    title: '3% reservation in promotions for differently abled employees',
    summary:
      'Provides 3% reservation in promotions for differently abled employees in every cadre whose strength is more ' +
      'than five, using roster points 6, 31 and 56 in each cycle of 100.',
    points: [
      'Unfilled vacancies are carried forward.',
      'A post can be exempted only through the Inter-Departmental Committee, within 90 days.',
    ],
    category: 'reservation',
    pdfPath: '/files/gos/go-ms-42-2011.pdf',
  },
  {
    id: 'go-ms-32-2011',
    number: 'G.O.Ms.No.32',
    date: '2011-07-13',
    issuedBy: 'WCD&SC Department, Govt. of A.P.',
    title: '3% seats in coaching and training programmes of welfare departments',
    summary:
      'Reserves 3% of seats for persons with disabilities in all coaching and training programmes run by the ' +
      'welfare departments, irrespective of caste or religion.',
    points: ['Applies to every welfare department’s coaching and training scheme.'],
    category: 'benefits',
    pdfPath: '/files/gos/go-ms-32-2011.pdf',
  },
  {
    id: 'go-ms-23-2011',
    number: 'G.O.Ms.No.23',
    date: '2011-05-26',
    issuedBy: 'WCD&SC Department, Govt. of A.P.',
    title: '3% reservation in direct recruitment for persons with disabilities',
    summary:
      'Provides 3% reservation in direct recruitment: 1% each for blind / low vision, hearing impaired, and ' +
      'locomotor disability or cerebral palsy. Uses roster points 6, 31 and 56 in each cycle of 100.',
    points: [
      'Unfilled posts are carried forward and can be interchanged between categories.',
      'Exemptions only through the Inter-Departmental Committee.',
      'Effective retrospectively from 28-08-2004.',
    ],
    category: 'reservation',
    pdfPath: '/files/gos/go-ms-23-2011.pdf',
  },
  {
    id: 'tc-circular-2011',
    number: 'Circular Memo 4/1668/S/2009',
    date: '2011-01-29',
    issuedBy: 'Transport Commissioner, A.P.',
    title: 'Registration of altered vehicles and tax exemption for physically challenged persons',
    summary:
      'Lays down the procedure to register two- and four-wheelers modified for drivers with disabilities, after ' +
      'representations from differently abled employees that approved retro-fitment kits were not available.',
    points: [
      'Registering authorities may register suitably altered vehicles for persons with disabilities.',
      'Links to the motor vehicle tax exemption for physically challenged owners.',
    ],
    category: 'benefits',
    pdfPath: '/files/gos/tc-circular-vehicle-2011.pdf',
  },
  {
    id: 'go-ms-351-1978',
    number: 'G.O.Ms.No.351',
    date: '1978-08-29',
    issuedBy: 'Transport, Roads & Buildings Department',
    title: 'Motor vehicle tax exemption for physically handicapped persons',
    summary:
      'Exempts non-transport vehicles owned and driven by physically handicapped persons from motor vehicle tax.',
    points: ['The owner must hold a valid driving licence.', 'The vehicle must display the prescribed board in front.'],
    category: 'benefits',
    pdfPath: '/files/gos/go-ms-351-1978.pdf',
  },
  {
    id: 'sc-nfb-2013',
    number: 'Civil Appeal No.9096/2013',
    date: '2013-10-08',
    issuedBy: 'Supreme Court of India',
    title: 'Union of India v. National Federation of the Blind',
    summary:
      'The Supreme Court held that disability reservation must be computed on the total number of vacancies in ' +
      'the cadre strength, for Groups A, B, C and D alike.',
    points: [
      'Reservation is horizontal and is not counted within the 50% ceiling.',
      'It is vacancy-based, not limited to identified posts.',
      'Nodal officers are accountable for implementation.',
    ],
    category: 'law',
    pdfPath: '/files/gos/sc-uoi-vs-nfb-2013.pdf',
  },
  {
    id: 'rpwd-act-2016',
    number: 'Act No.49 of 2016',
    date: '2016-12-28',
    issuedBy: 'Parliament of India',
    title: 'Rights of Persons with Disabilities Act, 2016',
    summary:
      'The central law on disability rights: equality and non-discrimination, reasonable accommodation, ' +
      'reservation in employment and promotion, and grievance redressal.',
    points: [
      'Sec. 20 — non-discrimination in employment and promotion.',
      'Sec. 23 — Grievance Redressal Officer in every establishment.',
      'Sec. 34 — at least 4% reservation for persons with benchmark disabilities.',
    ],
    category: 'law',
    pdfPath: '/files/gos/rpwd-act-2016.pdf',
  },
];

export interface Announcement {
  id: string;
  date: string;
  /** Short line above the title, e.g. "APGENCO Memo · 16 Nov 2026". */
  meta: string;
  title: string;
  summary: string;
  pdfPath?: string;
}

export const ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'liaison-officer-2026',
    date: '2026-11-16',
    meta: 'APGENCO Memo · 16 Nov 2026',
    title: 'APEDAEWA Liaison Officer recognised in APGENCO',
    summary:
      'On the association’s request, APGENCO has permitted Sri K.Ch. Aravind Kumar, Executive Engineer, Dr.NTTPS, ' +
      'to act as Liaison Officer for the 4% PH reservation for PwD employees in APGENCO for 2026 and 2027.',
    pdfPath: '/files/gos/apgenco-liaison-officer-2026.pdf',
  },
  {
    id: 'go-ms-13-2026',
    date: '2026-04-17',
    meta: 'G.O.Ms.No.13 · 17 Apr 2026',
    title: 'Committee formed to select the State Commissioner for Persons with Disabilities',
    summary: 'A Search-cum-Selection Committee will recommend the new A.P. State Commissioner for Persons with Disabilities.',
    pdfPath: '/files/gos/go-ms-13-2026.pdf',
  },
];
