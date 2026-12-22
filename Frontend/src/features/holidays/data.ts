/**
 * Holidays for 2027 as adopted by APTRANSCO in T.O.O (Addl.Secy.-Per) Ms.No.4564, dated 04-12-2026,
 * which adopts Government of Andhra Pradesh G.O.Rt.No.2231, GA (Political.B) Department, dt. 30-11-2026.
 * Annexure-I lists general holidays; Annexure-II lists optional holidays.
 */
export type HolidayKind = 'general' | 'optional';

export interface Holiday {
  /** YYYY-MM-DD */
  date: string;
  name: string;
  kind: HolidayKind;
  /** Festival dates fixed by moon sighting; the GO says they may be changed by separate orders. */
  moonDependent?: boolean;
}

export const HOLIDAY_GO = {
  reference: 'APTRANSCO T.O.O (Addl.Secy.-Per) Ms.No.4564, dt. 04-12-2026',
  adopts: 'G.O.Rt.No.2231, GA (Political.B) Dept., dt. 30-11-2026',
  /** Served by the backend from Backend/assets/public. */
  pdfPath: '/files/aptransco-holidays-2027.pdf',
  maxOptionalHolidays: 5,
} as const;

export const HOLIDAYS_2027: Holiday[] = [
  // Annexure-I: General holidays
  { date: '2027-01-14', name: 'Bhogi', kind: 'general' },
  { date: '2027-01-15', name: 'Makara Sankranti', kind: 'general' },
  { date: '2027-01-16', name: 'Kanuma', kind: 'general' },
  { date: '2027-01-26', name: 'Republic Day', kind: 'general' },
  { date: '2027-03-06', name: 'Mahasivaratri', kind: 'general' },
  { date: '2027-03-10', name: 'Eid-ul-Fitr (Ramzan)', kind: 'general', moonDependent: true },
  { date: '2027-03-22', name: 'Holi', kind: 'general' },
  { date: '2027-03-26', name: 'Good Friday', kind: 'general' },
  { date: '2027-04-05', name: "Babu Jagjivan Ram's Birthday", kind: 'general' },
  { date: '2027-04-07', name: 'Ugadi', kind: 'general' },
  { date: '2027-04-14', name: "Dr. B.R. Ambedkar's Birthday", kind: 'general' },
  { date: '2027-04-15', name: 'Sri Rama Navami', kind: 'general' },
  { date: '2027-05-17', name: 'Eid-ul-Adha (Bakrid)', kind: 'general', moonDependent: true },
  { date: '2027-06-16', name: '10th Moharrum (Shahadat Imam Hussain RA)', kind: 'general', moonDependent: true },
  { date: '2027-08-13', name: 'Vara Lakshmi Vratham', kind: 'general' },
  {
    date: '2027-08-15',
    name: 'Independence Day / Milad-un-Nabi SAWS (1449 Hijri)',
    kind: 'general',
    moonDependent: true,
  },
  { date: '2027-08-24', name: 'Sri Krishna Ashtami', kind: 'general' },
  { date: '2027-09-04', name: 'Vinayaka Chavithi', kind: 'general' },
  { date: '2027-10-02', name: 'Mahatma Gandhi Jayanthi', kind: 'general' },
  { date: '2027-10-07', name: 'Durgashtami', kind: 'general' },
  { date: '2027-10-09', name: 'Vijaya Dasami', kind: 'general' },
  { date: '2027-10-29', name: 'Deepavali', kind: 'general' },
  { date: '2027-12-25', name: 'Christmas', kind: 'general' },

  // Annexure-II: Optional holidays
  { date: '2027-01-01', name: "New Year's Day", kind: 'optional' },
  { date: '2027-01-06', name: 'Shab-e-Meraj', kind: 'optional' },
  { date: '2027-01-24', name: 'Shab-e-Barath', kind: 'optional' },
  { date: '2027-02-11', name: 'Sree Panchami', kind: 'optional' },
  { date: '2027-02-13', name: 'Radha Sapthami', kind: 'optional' },
  { date: '2027-02-17', name: 'Bheeshma Ekadasi', kind: 'optional' },
  { date: '2027-03-01', name: 'Shahadat Hazrath Ali (R.A.)', kind: 'optional' },
  { date: '2027-03-05', name: 'Jamatul Veda', kind: 'optional' },
  { date: '2027-03-07', name: 'Shab-e-Qadr', kind: 'optional' },
  { date: '2027-04-19', name: 'Mahaveer Jayanthi', kind: 'optional' },
  { date: '2027-05-09', name: 'Basava Jayanthi', kind: 'optional' },
  { date: '2027-05-11', name: 'Sri Sankara Jayanthi', kind: 'optional' },
  { date: '2027-05-18', name: 'Narasimha Jayanthi', kind: 'optional' },
  { date: '2027-05-20', name: 'Buddha Purnima', kind: 'optional' },
  { date: '2027-05-25', name: 'Eid-e-Gadeer (1448 Hijri)', kind: 'optional' },
  { date: '2027-05-30', name: 'Sri Hanuman Jayanthi', kind: 'optional' },
  { date: '2027-06-15', name: '9th Moharram (Shahadat Imam Hussain RA) (1449 Hijri)', kind: 'optional' },
  { date: '2027-07-05', name: 'Ratha Yathra', kind: 'optional' },
  { date: '2027-07-14', name: 'Tholi Ekadasi', kind: 'optional' },
  { date: '2027-07-25', name: 'Arbayeen (Chahallum)', kind: 'optional' },
  { date: '2027-08-17', name: 'Rakhi Pournami / Raksha Bandhan', kind: 'optional' },
  { date: '2027-09-13', name: 'Yaz Dahum Shareef', kind: 'optional' },
  { date: '2027-09-29', name: 'Mahalaya Amavasya', kind: 'optional' },
  { date: '2027-10-08', name: 'Maharnavami', kind: 'optional' },
  { date: '2027-10-15', name: "Hazrath Syed Mohammed Juvanpuri Mahdi-e-Ma'ood (AS)", kind: 'optional' },
  { date: '2027-11-02', name: 'Nagula Chavithi', kind: 'optional' },
  { date: '2027-11-13', name: 'Karthika Pournami / Gurunanak Jayanthi', kind: 'optional' },
  { date: '2027-12-04', name: 'Subramanya Shasti', kind: 'optional' },
  { date: '2027-12-09', name: 'Vaikunta Ekadasi', kind: 'optional' },
  { date: '2027-12-12', name: 'Birthday of Hazrat Ali (RA)', kind: 'optional' },
  { date: '2027-12-24', name: 'Christmas Eve', kind: 'optional' },
  { date: '2027-12-26', name: 'Boxing Day', kind: 'optional' },
];

export const HOLIDAYS_BY_DATE: Record<string, Holiday> = Object.fromEntries(
  HOLIDAYS_2027.map((holiday) => [holiday.date, holiday]),
);
