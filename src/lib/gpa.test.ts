import { describe, expect, it } from 'vitest';
import type { Course } from '../types';
import { calculateGpa, getStanding, gpaQuestion } from './gpa';

const course = (creditHours: number, gradePoints: number): Course => ({
  id: creditHours, semester: 1, courseName: 'Test', creditHours, grade: 'A', gradePoints,
});

describe('GPA', () => {
  it('is zero without courses', () => expect(calculateGpa([])).toBe(0));
  it('weights grades by credit hours', () => expect(calculateGpa([course(4, 4), course(2, 1)])).toBe(3));
  it('uses the scholarship line at exactly 3.5', () => {
    expect(getStanding(3.5).title).toBe('Scholarship safe');
    expect(getStanding(3.49).title).toBe('Good standing');
  });
  it('asks about the scholarship when eligible', () => expect(gpaQuestion([course(3, 4)])).toContain('eligible'));
});
