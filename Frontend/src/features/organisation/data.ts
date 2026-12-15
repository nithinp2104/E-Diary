/**
 * Andhra Pradesh Electricity Differently Abled Employees Welfare Association (APEDAEWA),
 * office bearers as listed on the association letterhead dated 23.10.2026.
 *
 * Photos: put a square-ish JPG/PNG in `assets/images/members/` and set `photo` on the member,
 * e.g. `photo: require('@/../assets/images/members/sai-baba.jpg')`. Initials show until then.
 */
import type { Tone } from '@/theme';

export const ASSOCIATION = {
  shortName: 'APEDAEWA',
  name: 'Andhra Pradesh Electricity Differently Abled Employees Welfare Association',
  registration: 'Reg. No. 319/2016',
  place: 'Nellore, Andhra Pradesh',
} as const;

export type Utility = 'APTRANSCO' | 'APGENCO' | 'APEPDCL' | 'APCPDCL' | 'APSPDCL';

export const UTILITIES: { id: Utility; name: string; tone: Tone }[] = [
  { id: 'APTRANSCO', name: 'Transmission Corporation of AP', tone: 'maroon' },
  { id: 'APGENCO', name: 'AP Power Generation Corporation', tone: 'gold' },
  { id: 'APEPDCL', name: 'Eastern Power Distribution Co.', tone: 'wine' },
  { id: 'APCPDCL', name: 'Central Power Distribution Co.', tone: 'olive' },
  { id: 'APSPDCL', name: 'Southern Power Distribution Co.', tone: 'peach' },
];

export type Body = 'central' | 'state' | 'local';

export interface Member {
  id: string;
  name: string;
  role: string;
  body: Body;
  /** Power utility the member works in; office bearers are listed without one. */
  utility?: Utility;
  /** Office bearers get the larger featured cards. */
  officeBearer?: boolean;
  /** `require()`d bundled image or a remote URL. */
  photo?: number | string;
}

export const BODIES: { id: Body; title: string; subtitle: string }[] = [
  { id: 'central', title: 'Central Body', subtitle: 'President, Secretary, Treasurer and Vice Presidents' },
  { id: 'state', title: 'State Body', subtitle: 'Joint Secretaries' },
  { id: 'local', title: 'Local Body', subtitle: 'Executive Members' },
];

export const MEMBERS: Member[] = [
  // Central body: office bearers
  { id: 'president', name: 'Khazipur Hamza Nawaz Khan', role: 'President', body: 'central', officeBearer: true },
  { id: 'secretary', name: 'M. Sai Baba', role: 'Secretary', body: 'central', officeBearer: true },
  { id: 'treasurer', name: 'AGVS. DurgaDevi', role: 'Treasurer', body: 'central', officeBearer: true },

  // Central body: vice presidents
  { id: 'vp-manoj-naidu', name: 'V. Manoj Naidu', role: 'Vice President', body: 'central', utility: 'APTRANSCO' },
  { id: 'vp-ravi-sankar', name: 'P. Ravi Sankar', role: 'Vice President', body: 'central', utility: 'APTRANSCO' },
  { id: 'vp-srinivasa-rao-y', name: 'Y. Srinivasa Rao', role: 'Vice President', body: 'central', utility: 'APEPDCL' },
  { id: 'vp-nageswara-rao', name: 'K.V.V. Nageswara Rao', role: 'Vice President', body: 'central', utility: 'APEPDCL' },
  { id: 'vp-roja-kumar', name: 'B. Roja Kumar', role: 'Vice President', body: 'central', utility: 'APEPDCL' },
  { id: 'vp-shanmukha-rao', name: 'V. Shanmukha Rao', role: 'Vice President', body: 'central', utility: 'APCPDCL' },
  { id: 'vp-hemadri', name: 'R. Hemadri', role: 'Vice President', body: 'central', utility: 'APGENCO' },

  // State body: joint secretaries
  { id: 'js-krishna-veni', name: 'G. Krishna Veni', role: 'Joint Secretary', body: 'state', utility: 'APSPDCL' },
  { id: 'js-mahboob-basha', name: 'Bepar Mahboob Basha', role: 'Joint Secretary', body: 'state', utility: 'APTRANSCO' },
  { id: 'js-siva-rama-krishna', name: 'K.V.V. Siva Rama Krishna', role: 'Joint Secretary', body: 'state', utility: 'APEPDCL' },
  { id: 'js-sivarama-krishna', name: 'M. Sivarama Krishna', role: 'Joint Secretary', body: 'state', utility: 'APEPDCL' },
  { id: 'js-srinivasa-rao-v', name: 'V. Srinivasa Rao', role: 'Joint Secretary', body: 'state', utility: 'APGENCO' },
  { id: 'js-gopi', name: 'K. Gopi', role: 'Joint Secretary', body: 'state', utility: 'APCPDCL' },

  // Local body: executive members
  { id: 'em-mythili', name: 'P. Mythili', role: 'Executive Member', body: 'local', utility: 'APCPDCL' },
  { id: 'em-lakshmi-sai', name: 'K. Lakshmi Sai', role: 'Executive Member', body: 'local', utility: 'APEPDCL' },
  { id: 'em-shanthi', name: 'Y. Shanthi', role: 'Executive Member', body: 'local', utility: 'APSPDCL' },
];

export const UTILITY_TONE: Record<Utility, Tone> = Object.fromEntries(
  UTILITIES.map((utility) => [utility.id, utility.tone]),
) as Record<Utility, Tone>;

/** Avatar tint: the member's utility colour, maroon for office bearers. */
export function memberTone(member: Member): Tone {
  return member.utility ? UTILITY_TONE[member.utility] : 'maroon';
}
