import type { UserProfile } from '../types';

const DEPARTMENT_CODES: Record<string, string> = {
  '6090': 'Cyber Security',
  '5020': 'Computer Science',
  '4030': 'Software Engineering',
};

/** Reads batch, department and roll number from an address like f25609038@nutech.edu.pk */
export function parseNutechEmail(value: string): UserProfile | null {
  const email = value.trim().toLowerCase();
  const match = email.match(/^f(\d{2})(\d{4})(\d+)@nutech\.edu\.pk$/);
  if (!match) return null;
  const [, batch, department, roll] = match;
  return {
    email,
    name: `Student f${batch}${department}${roll}`,
    isUniversityStudent: true,
    batch: `Batch ${batch}`,
    department: DEPARTMENT_CODES[department] ?? 'Information Technology',
    rollNumber: roll,
    authType: 'Email',
  };
}

export function createOtp() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export function guestProfile(authType: 'Email' | 'Google'): UserProfile {
  return {
    email: 'guest@nutechconnect.example',
    name: 'Guest Explorer',
    isUniversityStudent: false,
    batch: '',
    department: '',
    rollNumber: '',
    authType,
  };
}
