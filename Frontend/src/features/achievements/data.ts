/**
 * APEDAEWA achievements: milestones the association secured, and the meetings and representations
 * through which it pursued members' issues.
 *
 * Photos are bundled with the app: put them in `assets/images/achievements/` and list them on the
 * entry, e.g. `photos: [require('@/assets/images/achievements/apspdcl-cmd-1.jpg')]`.
 */
import type { ImageSourcePropType } from 'react-native';

import type { IconName } from '@/components/icon';
import type { Tone } from '@/theme';

export type AchievementKind = 'milestone' | 'meeting';

export const ACHIEVEMENT_KINDS: { id: AchievementKind; label: string; icon: IconName }[] = [
  { id: 'milestone', label: 'Milestones', icon: 'award' },
  { id: 'meeting', label: 'Meetings & representations', icon: 'handshake' },
];

export interface Achievement {
  id: string;
  kind: AchievementKind;
  /** Display date, e.g. "16 Nov 2026". Omitted when the date is not recorded. */
  when?: string;
  /** Organisation or office concerned, e.g. "APSPDCL". */
  org: string;
  icon: IconName;
  tone: Tone;
  title: string;
  text: string;
  /** Optional figures to highlight. */
  stats?: { value: string; label: string }[];
  /** Public PDF served under `/files/`, if the document can be shared. */
  pdfPath?: string;
  /** Photos bundled with the app. */
  photos?: ImageSourcePropType[];
}

export const ACHIEVEMENTS: Achievement[] = [
  // ─── Milestones ────────────────────────────────────────────────────────────
  {
    id: 'liaison-officer',
    kind: 'milestone',
    when: '16 Nov 2026',
    org: 'APGENCO',
    icon: 'userCheck',
    tone: 'gold',
    title: 'Liaison Officer recognised by APGENCO',
    text:
      'Following the State President’s representation of 24-08-2026, APGENCO formally permitted ' +
      'Sri K.Ch. Aravind Kumar, Executive Engineer, Dr.NTTPS, to act as the association’s Liaison Officer ' +
      'for the 4% PH reservation for PwD employees, for 2026 and 2027.',
    pdfPath: '/files/gos/apgenco-liaison-officer-2026.pdf',
  },
  {
    id: 'member-support',
    kind: 'milestone',
    when: 'Sep 2026',
    org: 'APSPDCL',
    icon: 'building',
    tone: 'olive',
    title: 'Workplace accommodation secured for a member',
    text:
      'With the State President’s intervention, a member with 89% disability in the MRT Division, Madanapalle, ' +
      'was allotted a suitable office room, a practical case of reasonable accommodation under Sec. 20(2) of the RPwD Act.',
  },
  {
    id: 'rti-campaign',
    kind: 'milestone',
    when: 'Jul–Aug 2024',
    org: 'APGENCO · APTRANSCO · APEPDCL',
    icon: 'search',
    tone: 'maroon',
    title: 'RTI campaign for data on PwD employees',
    text:
      'The Discoms Secretary filed RTI applications with APTRANSCO, APGENCO and APEPDCL seeking data on PwD ' +
      'employees and the PH allowance. APGENCO stations replied station by station, giving the association its ' +
      'first picture of PwD representation. APTRANSCO and APEPDCL declined, which shows why a formal data ' +
      'channel with each utility is needed.',
    stats: [
      { value: '45', label: 'PwD employees at Dr.NTTPS' },
      { value: '10+', label: 'APGENCO stations replied' },
      { value: '3', label: 'Utilities approached' },
    ],
  },

  // ─── Meetings & representations ────────────────────────────────────────────
  {
    id: 'disabled-corp-nellore',
    kind: 'meeting',
    when: 'Aug 2026',
    org: 'AP Disabled Corporation · Nellore',
    icon: 'handshake',
    tone: 'maroon',
    title: 'Met the Chairman, AP Disabled Corporation, at Nellore',
    text:
      'APEDAEWA met the Chairman of the AP Disabled Corporation during the Chairman’s visit to Nellore and ' +
      'presented the issues faced by differently abled employees.',
  },
  {
    id: 'disabled-corp-tirupati',
    kind: 'meeting',
    when: 'Aug 2026',
    org: 'AP Disabled Corporation · Tirupati',
    icon: 'handshake',
    tone: 'maroon',
    title: 'Met the Chairman, AP Disabled Corporation, at Tirupati',
    text:
      'During the Chairman’s visit to Tirupati, the association met the Chairman again to follow up on the ' +
      'issues of differently abled employees.',
  },
  {
    id: 'apspdcl-cmd',
    kind: 'meeting',
    org: 'APSPDCL',
    icon: 'handshake',
    tone: 'gold',
    title: 'Met APSPDCL CMD Sri Siva Sankar Lotheti, IAS',
    text:
      'The association discussed its issues with the CMD, who assured us that he would convene a meeting ' +
      'with the AD (Disabled), APEDAEWA and the P&G staff.',
  },
  {
    id: 'state-commissioner',
    kind: 'meeting',
    org: 'State Commissioner for Disabled & Senior Citizens',
    icon: 'shieldCheck',
    tone: 'wine',
    title: 'Met the former State Commissioner for Disabled & Senior Citizens',
    text: 'The association met the former State Commissioner for Disabled & Senior Citizens to discuss its issues.',
  },
  {
    id: 'cgm-hrd',
    kind: 'meeting',
    org: 'APSPDCL',
    icon: 'handshake',
    tone: 'olive',
    title: 'Met the CGM (HRD), APSPDCL',
    text: 'The association met the CGM (HRD) to discuss its pending issues.',
  },
  {
    id: 'cgm-ea-joining',
    kind: 'meeting',
    when: 'Feb 2026',
    org: 'APSPDCL',
    icon: 'users',
    tone: 'sand',
    title: 'Greeted the CGM (EA), APSPDCL, on joining',
    text: 'On behalf of APEDAEWA, the association met the then CGM (EA), APSPDCL, on his joining.',
  },
  {
    id: 'director-projects',
    kind: 'meeting',
    org: 'APSPDCL',
    icon: 'users',
    tone: 'sand',
    title: 'Welcomed Director (Projects) Sri Ayyub Khan garu',
    text: 'On behalf of APEDAEWA, the association met Sri Ayyub Khan garu on his joining APSPDCL as Director (Projects).',
  },
  {
    id: 'gen-secretary-transfer',
    kind: 'meeting',
    org: 'APSPDCL',
    icon: 'fileText',
    tone: 'peach',
    title: 'Representation for the General Secretary’s transfer',
    text:
      'The association requested Smt. Ramana Devi garu, then CGM (HRD), to transfer Sri B. Sudhakar, ' +
      'General Secretary (APSPDCL), from Naidupet to Erraguntla.',
  },
  {
    id: 'ex-cmd-facilities',
    kind: 'meeting',
    org: 'APSPDCL',
    icon: 'fileText',
    tone: 'gold',
    title: 'Representation on facilities to Sri Santosh Rao garu',
    text:
      'The association met Sri Santosh Rao garu, then CMD of APSPDCL, and submitted a representation asking ' +
      'for facilities for differently abled employees.',
    photos: [require('@/assets/images/achievements/ex-cmd-facilities-1.jpg')],
  },
  {
    id: 'cgm-projects',
    kind: 'meeting',
    org: 'APSPDCL',
    icon: 'handshake',
    tone: 'olive',
    title: 'Met CGM (Projects) Smt. Ramana Devi garu',
    text: 'The association met Smt. Ramana Devi garu, CGM (Projects), APSPDCL.',
    photos: [require('@/assets/images/achievements/cgm-projects-1.jpg')],
  },
  {
    id: 'ex-cgm-hrd',
    kind: 'meeting',
    org: 'APSPDCL',
    icon: 'handshake',
    tone: 'wine',
    title: 'Met Smt. Shobha Valentine garu, former CGM (HRD)',
    text: 'The association met Smt. Shobha Valentine garu, former CGM (HRD), APSPDCL.',
    photos: [require('@/assets/images/achievements/ex-cgm-hrd-1.jpg')],
  },
];
