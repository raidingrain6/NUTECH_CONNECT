import type { Post } from '../types';
import { factCheck } from './factCheck';

export interface DigestSection {
  id: 'deadlines' | 'exams' | 'general';
  title: string;
  lines: string[];
  from: string;
}

export interface Digest {
  headline: string;
  postCount: number;
  sections: DigestSection[];
}

const clean = (text: string) => text.replace(/#\w+/g, '').replace(/\s+/g, ' ').trim();
const authors = (posts: Post[]) => [...new Set(posts.map((p) => p.authorName))].join(', ');

/** Sorts today's posts into deadlines, exam news and everything else. */
export function buildDigest(posts: Post[]): Digest {
  const isExam = (p: Post) => /#exams|midterm|\bexams?\b/i.test(p.content);
  const isDeadline = (p: Post) => !isExam(p) && /#deadlines|\bfees?\b/i.test(p.content);
  const exams = posts.filter(isExam);
  const deadlines = posts.filter(isDeadline);
  const general = posts.filter((p) => !isExam(p) && !isDeadline(p)).slice(0, 3);
  const hasRumour = exams.some((p) => factCheck(p.content).verdict === 'rumour');

  return {
    headline: hasRumour
      ? 'Pay your fees by 15 July. Exams are not delayed.'
      : 'Pay your fees by 15 July. Midterms begin on 14 July.',
    postCount: posts.length,
    sections: [
      {
        id: 'deadlines',
        title: 'Deadlines',
        lines: deadlines.length
          ? deadlines.map((p) => clean(p.content))
          : ['Fee submission closes Wednesday, 15 July at 4:00 PM. Clear your dues to avoid a penalty.'],
        from: authors(deadlines) || 'Official campus records',
      },
      {
        id: 'exams',
        title: 'Exams and alerts',
        lines: exams.length
          ? exams.map((p) =>
              factCheck(p.content).verdict === 'rumour'
                ? 'A post claims midterms are delayed. This is a rumour: exams stay on 14 July.'
                : clean(p.content),
            )
          : ['Midterm exams begin on 14 July. There is no official delay.'],
        from: exams.length ? authors(exams) : 'Official campus records',
      },
      {
        id: 'general',
        title: 'Study groups and general',
        lines: general.length ? general.map((p) => clean(p.content)) : ['No other posts today.'],
        from: authors(general) || 'NUTECH Connect',
      },
    ],
  };
}
