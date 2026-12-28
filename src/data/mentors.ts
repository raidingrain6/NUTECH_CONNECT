import type { MentorRequest, MentorStatus } from '../types';

export const MENTOR_STEPS: MentorStatus[] = ['Requested', 'Matched', 'In progress'];

export const DEMO_MENTORS: MentorRequest[] = [
  {
    id: 1,
    topic: 'Exam planning',
    preferredMentor: 'Senior CS student',
    status: 'Matched',
    mentor: { name: 'Ali Raza', expertise: 'Semester planning and notes' },
  },
  {
    id: 2,
    topic: 'Final year project',
    preferredMentor: 'Faculty advisor',
    status: 'Requested',
    mentor: { name: 'Dr. Sana', expertise: 'Project scope and documentation' },
  },
];
