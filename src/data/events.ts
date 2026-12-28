import type { CampusEvent } from '../types';

export const DEMO_EVENTS: CampusEvent[] = [
  {
    id: 1,
    title: 'Career Fair Prep Session',
    date: 'Wed 15 Jul',
    time: '2:00 PM',
    location: 'Main Auditorium',
    seats: 80,
    attendees: 42,
    summary: 'Resume checks, interview tips, and recruiter guidance.',
    details: 'Bring a one-page resume and your internship goals. Staff and senior students will review your pitch.',
    art: 'career',
  },
  {
    id: 2,
    title: 'Hackathon Kickoff',
    date: 'Fri 17 Jul',
    time: '11:00 AM',
    location: 'Innovation Lab',
    seats: 120,
    attendees: 96,
    summary: 'Team formation, themes, and kickoff briefing.',
    details: 'Meet your teammates, review problem statements, and register before slots close.',
    art: 'hackathon',
  },
];
