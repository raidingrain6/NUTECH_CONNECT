import { Plus } from 'lucide-react';
import { useState } from 'react';
import { SEMESTERS, SYLLABUS } from '../data/syllabus';
import { GRADE_POINTS } from '../lib/gpa';
import type { Course } from '../types';
import { Button } from './ui/Button';
import { Field, Select } from './ui/Field';
import { Segmented } from './ui/Segmented';

export function CourseForm({ courses, onAdd }: { courses: Course[]; onAdd: (course: Course) => void }) {
  const [semester, setSemester] = useState(1);
  const [name, setName] = useState('');
  const [credits, setCredits] = useState(3);
  const [grade, setGrade] = useState('A');
  const added = new Set(courses.filter((c) => c.semester === semester).map((c) => c.courseName));

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        if (!name.trim()) return;
        onAdd({ id: Date.now(), semester, courseName: name.trim(), creditHours: credits, grade, gradePoints: GRADE_POINTS[grade] });
        setName('');
      }}
    >
      <Segmented label="Semester" options={SEMESTERS.map((s) => ({ value: String(s), label: `Sem ${s}` }))} value={String(semester)} onChange={(s) => setSemester(Number(s))} />
      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 text-label font-semibold">Pick from the NUTECH syllabus</legend>
        {SYLLABUS[semester].map((course) => (
          <button
            key={course.name}
            type="button"
            disabled={added.has(course.name)}
            aria-pressed={name === course.name}
            onClick={() => { setName(course.name); setCredits(course.credits); }}
            className={`flex min-h-11 items-center justify-between gap-2 rounded-[10px] px-3 py-1.5 text-left disabled:opacity-60 ${name === course.name ? 'bg-primary-soft font-semibold text-primary-on-soft' : 'bg-canvas enabled:hover:bg-sunken'}`}
          >
            {course.name}
            <span className="shrink-0 text-caption">{added.has(course.name) ? 'Added' : `${course.credits} cr`}</span>
          </button>
        ))}
      </fieldset>
      <Field label="Or type a course name" placeholder="e.g. Programming Fundamentals" value={name} onChange={(e) => setName(e.target.value)} />
      <div className="flex gap-3">
        <Select label="Credits" value={credits} onChange={(e) => setCredits(Number(e.target.value))}>
          {[1, 2, 3, 4].map((c) => <option key={c} value={c}>{c}</option>)}
        </Select>
        <Select label="Grade" value={grade} onChange={(e) => setGrade(e.target.value)}>
          {Object.keys(GRADE_POINTS).map((g) => <option key={g}>{g}</option>)}
        </Select>
      </div>
      <Button type="submit" icon={Plus} disabled={!name.trim()}>Add course</Button>
    </form>
  );
}
