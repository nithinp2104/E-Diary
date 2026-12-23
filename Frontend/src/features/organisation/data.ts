/**
 * Andhra Pradesh Electricity Differently Abled Employees Welfare Association (APEDAEWA).
 *
 * Structure:
 *   State Body   → the association's state office bearers
 *   Company Body → each power utility's President, Secretary and Treasurer
 *
 * Positions without a `name` show "To be updated". For a photo, put a JPG/PNG in
 * `assets/images/members/` and set `photo: require('@/../assets/images/members/<file>.jpg')`.
 */
import type { Tone } from '@/theme';

export const ASSOCIATION = {
  shortName: 'APEDAEWA',
  name: 'Andhra Pradesh Electricity Differently Abled Employees Welfare Association',
  registration: 'Reg. No. 319/2016',
  place: 'Nellore, Andhra Pradesh',
} as const;

export type Utility = 'APTRANSCO' | 'APSPDCL' | 'APEPDCL' | 'APCPDCL' | 'APGENCO';

export const UTILITIES: { id: Utility; name: string; tone: Tone }[] = [
  { id: 'APTRANSCO', name: 'Transmission Corporation of Andhra Pradesh', tone: 'maroon' },
  { id: 'APSPDCL', name: 'Southern Power Distribution Company of AP', tone: 'peach' },
  { id: 'APEPDCL', name: 'Eastern Power Distribution Company of AP', tone: 'wine' },
  { id: 'APCPDCL', name: 'Central Power Distribution Company of AP', tone: 'olive' },
  { id: 'APGENCO', name: 'Andhra Pradesh Power Generation Corporation', tone: 'gold' },
];

/** A role and the person holding it. `name` is empty until the person is announced. */
export interface Member {
  id: string;
  role: string;
  name?: string;
  utility?: Utility;
  /** `require()`d bundled image or a remote URL. */
  photo?: number | string;
}

/** A member whose name is known. */
export type NamedMember = Member & { name: string };

export const isNamed = (member: Member): member is NamedMember => Boolean(member.name);

/** Smt. AGVS. Durga Devi is State Treasurer and APTRANSCO Secretary & Treasurer. */
const DURGA_DEVI_PHOTO = require('@/assets/images/members/durga-devi.jpg');

/** State office bearers of the association. */
export const STATE_BODY: NamedMember[] = [
  {
    id: 'state-president',
    name: 'Sri K. Hamza Nawaz Khan',
    role: 'State President',
    photo: require('@/assets/images/members/hamza-nawaz-khan.jpg'),
  },
  {
    id: 'state-general-secretary',
    name: 'Sri M. Sai Babu Garu',
    role: 'State General Secretary',
    photo: require('@/assets/images/members/sai-babu.jpg'),
  },
  {
    id: 'state-treasurer',
    name: 'Smt. AGVS. Durga Devi',
    role: 'State Treasurer',
    photo: DURGA_DEVI_PHOTO,
  },
  {
    id: 'state-vice-president',
    name: 'Sri K.V.V. Nageswara Rao',
    role: 'Vice President',
    photo: require('@/assets/images/members/nageswara-rao.jpg'),
  },
  { id: 'state-vice-president-srinivas', name: 'Sri V. Srinivas', role: 'Vice President' },
];

/** Sri P. Ravi Sankar holds posts in both APTRANSCO and APEPDCL. */
const RAVI_SANKAR_PHOTO = require('@/assets/images/members/ravi-sankar.jpg');

/** Office bearers of each power utility: President, Vice President, Secretaries and Treasurer. */
export const COMPANY_BODY: Record<Utility, Member[]> = {
  APTRANSCO: [
    { id: 'aptransco-president', role: 'President', name: 'Sri T. Kamalakar', utility: 'APTRANSCO' },
    { id: 'aptransco-vice-president', role: 'Vice President', name: 'V. Manoj Naidu', utility: 'APTRANSCO' },
    {
      id: 'aptransco-vice-president-ravi-sankar',
      role: 'Vice President',
      name: 'Sri P. Ravi Sankar',
      utility: 'APTRANSCO',
      photo: RAVI_SANKAR_PHOTO,
    },
    {
      id: 'aptransco-secretary-treasurer',
      role: 'Secretary & Treasurer',
      name: 'Smt. AGVS. Durga Devi',
      utility: 'APTRANSCO',
      photo: DURGA_DEVI_PHOTO,
    },
    { id: 'aptransco-joint-secretary', role: 'Joint Secretary', name: 'Bepar Mahboob Basha', utility: 'APTRANSCO' },
  ],
  APSPDCL: [
    { id: 'apspdcl-president', role: 'President', name: 'Sri Sekhar', utility: 'APSPDCL' },
    { id: 'apspdcl-secretary', role: 'Secretary', name: 'Sri B. Sudhakar', utility: 'APSPDCL' },
    { id: 'apspdcl-joint-secretary', role: 'Joint Secretary', name: 'G. Krishna Veni', utility: 'APSPDCL' },
    { id: 'apspdcl-treasurer', role: 'Treasurer', name: 'Kum. Y. Santhi', utility: 'APSPDCL' },
  ],
  APEPDCL: [
    { id: 'apepdcl-president', role: 'President', utility: 'APEPDCL' },
    {
      id: 'apepdcl-general-secretary',
      role: 'General Secretary',
      name: 'Sri P. Ravi Sankar',
      utility: 'APEPDCL',
      photo: RAVI_SANKAR_PHOTO,
    },
    { id: 'apepdcl-treasurer', role: 'Treasurer', utility: 'APEPDCL' },
  ],
  APCPDCL: [
    {
      id: 'apcpdcl-president',
      role: 'President',
      name: 'Sri B. Sai Srinivasulu',
      utility: 'APCPDCL',
      photo: require('@/assets/images/members/sai-srinivasulu.jpg'),
    },
    { id: 'apcpdcl-secretary', role: 'Secretary', name: 'Sri K. Gopi', utility: 'APCPDCL' },
    { id: 'apcpdcl-treasurer', role: 'Treasurer', name: 'Sri V. Siva Shanmukha Rao', utility: 'APCPDCL' },
  ],
  APGENCO: [
    { id: 'apgenco-president', role: 'President', name: 'Sri Sudha Rani', utility: 'APGENCO' },
    { id: 'apgenco-vice-president', role: 'Vice President', name: 'R. Hemadri', utility: 'APGENCO' },
    { id: 'apgenco-general-secretary', role: 'General Secretary', name: 'Sri Srinivas', utility: 'APGENCO' },
    { id: 'apgenco-joint-secretary', role: 'Joint Secretary', name: 'V. Srinivasa Rao', utility: 'APGENCO' },
    { id: 'apgenco-treasurer', role: 'Treasurer', name: 'Sri A. Govindaiah', utility: 'APGENCO' },
  ],
};

/**
 * Other bearers from the letterhead dated 23.10.2026 who do not hold a State or Company Body
 * role above, shown by utility.
 */
export const OTHER_MEMBERS: NamedMember[] = [
  { id: 'vp-srinivasa-rao-y', name: 'Y. Srinivasa Rao', role: 'Vice President', utility: 'APEPDCL' },
  { id: 'vp-roja-kumar', name: 'B. Roja Kumar', role: 'Vice President', utility: 'APEPDCL' },
  { id: 'js-siva-rama-krishna', name: 'K.V.V. Siva Rama Krishna', role: 'Joint Secretary', utility: 'APEPDCL' },
  {
    id: 'js-sivarama-krishna',
    name: 'M. Sivarama Krishna',
    role: 'Joint Secretary',
    utility: 'APEPDCL',
    photo: require('@/assets/images/members/sivarama-krishna.jpg'),
  },
  { id: 'em-lakshmi-sai', name: 'K. Lakshmi Sai', role: 'Executive Member', utility: 'APEPDCL' },

  { id: 'em-mythili', name: 'P. Mythili', role: 'Executive Member', utility: 'APCPDCL' },
];

export const UTILITY_TONE: Record<Utility, Tone> = Object.fromEntries(
  UTILITIES.map((utility) => [utility.id, utility.tone]),
) as Record<Utility, Tone>;

/** Avatar tint: the member's utility colour, maroon for state bearers. */
export function memberTone(member: { utility?: Utility }): Tone {
  return member.utility ? UTILITY_TONE[member.utility] : 'maroon';
}

/** Filled positions out of all Company Body positions. */
export function companyFilledCount(): { filled: number; total: number } {
  const positions = Object.values(COMPANY_BODY).flat();
  return { filled: positions.filter(isNamed).length, total: positions.length };
}
