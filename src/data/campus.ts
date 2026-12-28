/** Facts the AI mentor and the fact check rely on. */
export const OFFICIAL_NUTECH_DATABASE = `
[Official NUTECH Campus Database]
- Midterm Exams: Scheduled for July 14, 2026. Midterms remain strictly on this date. There is NO official delay, and rumors of delays are false.
- Final Exams: Scheduled from August 18, 2026 to August 28, 2026.
- Fee Submission Deadline: Closes on Wednesday, July 15, 2026 at 4:00 PM. No extension is planned, and students must submit fees on time to avoid fine.
- CS-202 Makeup Lab: Scheduled for Thursday, July 16, 2026 from 11:00 AM to 1:00 PM in Lab 3, NUSIT Building.
- Attendance Policy: Minimum 75% attendance is strictly required to sit in final exams. Students with less than 75% will be debarred automatically. No exceptions.
- Summer Course Registration Window: Closes on July 20, 2026.
- Scholarship Eligibility: CGPA >= 3.5 is strictly required for the NUTECH Merit Scholarship.
- Transport Services: Route 1 departs at 7:15 AM from G-11 Markaz to Campus daily.
- Lost and Found Desk: Located in Room 102, Ground Floor, Academic Block A.
`;

export interface KeyDate {
  day: string;
  month: string;
  title: string;
  detail: string;
  urgent?: boolean;
}

export const KEY_DATES: KeyDate[] = [
  { day: '14', month: 'Jul', title: 'Midterm exams begin', detail: 'No official delay' },
  { day: '15', month: 'Jul', title: 'Fee submission closes', detail: 'Wednesday, 4:00 PM', urgent: true },
  { day: '16', month: 'Jul', title: 'CS-202 makeup lab', detail: 'Thu 11:00 AM, Lab 3, NUSIT' },
];

export const LOST_FOUND_DESK = 'Room 102, Ground Floor, Academic Block A';
