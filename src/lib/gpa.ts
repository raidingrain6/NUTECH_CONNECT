import type { Course } from '../types';

export const GRADE_POINTS: Record<string, number> = {
  A: 4.0, 'A-': 3.7, 'B+': 3.3, B: 3.0, 'B-': 2.7, 'C+': 2.3, C: 2.0, 'C-': 1.7, D: 1.0, F: 0.0,
};

export const SCHOLARSHIP_CGPA = 3.5;
export const DEANS_LIST_CGPA = 3.7;

export function totalCredits(courses: Course[]) {
  return courses.reduce((sum, c) => sum + c.creditHours, 0);
}

export function calculateGpa(courses: Course[]) {
  const credits = totalCredits(courses);
  if (credits === 0) return 0;
  return courses.reduce((sum, c) => sum + c.gradePoints * c.creditHours, 0) / credits;
}

export interface Standing {
  title: string;
  message: string;
}

export function getStanding(cgpa: number): Standing {
  if (cgpa >= DEANS_LIST_CGPA) {
    return { title: "Dean's List", message: "Outstanding work. You are on the NUTECH Dean's List and safe for the Merit Scholarship." };
  }
  if (cgpa >= SCHOLARSHIP_CGPA) {
    return { title: 'Scholarship safe', message: "You meet the 3.5 CGPA needed for the NUTECH Merit Scholarship. Dean's List starts at 3.7." };
  }
  if (cgpa >= 3) {
    return { title: 'Good standing', message: 'You are close to the 3.5 CGPA scholarship line. A strong semester can get you there.' };
  }
  if (cgpa >= 2) {
    return { title: 'Room to improve', message: 'Repeating a weak course is one way to raise your CGPA. Ask the AI mentor or a senior for a plan.' };
  }
  return { title: 'Needs attention', message: 'Your CGPA is under 2.0. Talk to your advisor about repeating courses to recover.' };
}

/** Question sent to the AI mentor from the GPA page. */
export function gpaQuestion(courses: Course[]) {
  if (courses.length === 0) return 'What is the GPA policy at NUTECH, and how is CGPA calculated?';
  const cgpa = calculateGpa(courses);
  const list = courses.map((c) => `- Semester ${c.semester}: ${c.courseName}, ${c.grade}, ${c.creditHours} credits`).join('\n');
  const ask =
    cgpa >= SCHOLARSHIP_CGPA
      ? 'Am I eligible for the NUTECH Merit Scholarship, and how do I keep it?'
      : cgpa >= 3
        ? 'What do I need to reach the 3.5 CGPA for the Merit Scholarship?'
        : 'How can I raise my CGPA, and what is the policy on repeating courses?';
  return `My CGPA is ${cgpa.toFixed(2)}. ${ask}\n${list}`;
}
