import confetti from 'canvas-confetti';
import { Calculator, RotateCcw, Trash2 } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { CourseForm } from '../components/CourseForm';
import { GpaSummary } from '../components/GpaSummary';
import { PageLayout } from '../components/layout/PageLayout';
import { Card } from '../components/ui/Card';
import { Chip } from '../components/ui/Chip';
import { EmptyState } from '../components/ui/EmptyState';
import { IconButton } from '../components/ui/IconButton';
import { SEMESTERS } from '../data/syllabus';
import { calculateGpa, gpaQuestion, SCHOLARSHIP_CGPA, totalCredits } from '../lib/gpa';
import { useApp } from '../state/AppContext';
import type { Course } from '../types';

function SemesterCard({ semester, courses, onRemove }: { semester: number; courses: Course[]; onRemove: (id: number) => void }) {
  return (
    <Card className="!pb-1.5">
      <div className="flex items-center justify-between gap-3 pb-3">
        <h3 className="text-heading font-bold">Semester {semester}</h3>
        <p className="flex items-center gap-3 text-subtle">{totalCredits(courses)} credits <Chip tone="green">GPA {calculateGpa(courses).toFixed(2)}</Chip></p>
      </div>
      <ul>
        {courses.map((course) => (
          <li key={course.id} className="flex min-h-[52px] items-center gap-4 border-t border-line py-1">
            <span className="min-w-0 flex-1 break-words font-semibold">
              {course.courseName}
              <span className="block text-caption font-normal text-subtle sm:hidden">{course.creditHours} credits</span>
            </span>
            <span className="hidden w-20 text-subtle sm:block">{course.creditHours} credits</span>
            <span className="w-7 font-bold">{course.grade}</span>
            <span className="w-7 text-subtle">{course.gradePoints.toFixed(1)}</span>
            <IconButton icon={Trash2} label={`Remove ${course.courseName}`} size={18} onClick={() => onRemove(course.id)} className="-mr-2.5 text-subtle hover:bg-rumour-soft hover:text-rumour" />
          </li>
        ))}
      </ul>
    </Card>
  );
}

export function GpaPage() {
  const { courses, setCourses, askAi, navigate } = useApp();
  const cgpa = calculateGpa(courses);
  const wasEligible = useRef(cgpa >= SCHOLARSHIP_CGPA);

  // Celebrate crossing the scholarship line, not every visit to the page.
  useEffect(() => {
    const eligible = cgpa >= SCHOLARSHIP_CGPA;
    if (eligible && !wasEligible.current) {
      void confetti({ particleCount: 80, spread: 60, origin: { y: 0.8 }, colors: ['#0B5D4B', '#F5B83D', '#7F141C'], disableForReducedMotion: true });
    }
    wasEligible.current = eligible;
  }, [cgpa]);

  const askAboutGpa = () => {
    navigate('ai');
    void askAi(gpaQuestion(courses));
  };

  return (
    <PageLayout
      title="GPA calculator"
      shortTitle="GPA"
      subtitle="Track each semester and see where you stand"
      banner={courses.length > 0 && <GpaSummary cgpa={cgpa} credits={totalCredits(courses)} onAskAi={askAboutGpa} />}
      form={{
        title: 'Add a course',
        action: 'Add',
        render: (done) => <CourseForm courses={courses} onAdd={(course) => { setCourses((old) => [...old, course]); done(); }} />,
      }}
    >
      {courses.length === 0 ? (
        <EmptyState icon={Calculator} title="Add your first course" message="Pick a semester and choose from the NUTECH syllabus, or type your own course." />
      ) : (
        <>
          <div className="flex items-center justify-between">
            <h2 className="text-heading font-bold">My courses</h2>
            <button
              type="button"
              onClick={() => window.confirm('Remove all courses?') && setCourses([])}
              className="-m-2 flex items-center gap-1.5 p-2 font-semibold text-rumour"
            >
              <RotateCcw size={16} aria-hidden /> Reset all
            </button>
          </div>
          {[...SEMESTERS].reverse().map((semester) => {
            const inSemester = courses.filter((c) => c.semester === semester);
            return inSemester.length > 0 && (
              <SemesterCard key={semester} semester={semester} courses={inSemester} onRemove={(id) => setCourses((old) => old.filter((c) => c.id !== id))} />
            );
          })}
        </>
      )}
    </PageLayout>
  );
}
