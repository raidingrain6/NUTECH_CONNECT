import type { Internship, Stage } from '../types';

export const STAGES: Stage[] = ['Saved', 'Applied', 'Interview', 'Offer'];

export const DEMO_INTERNSHIPS: Internship[] = [
  {
    id: 1,
    company: 'DevForge',
    role: 'Frontend Intern',
    deadline: '24 Jul 2026',
    stage: 'Applied',
    opening: { kind: 'Internship', summary: 'Modern React work on campus-facing tools.', likes: 18 },
  },
  {
    id: 2,
    company: 'SecureStack',
    role: 'SOC Intern',
    deadline: '28 Jul 2026',
    stage: 'Saved',
    opening: { kind: 'Internship', summary: 'Security monitoring and alert triage.', likes: 27 },
  },
];
