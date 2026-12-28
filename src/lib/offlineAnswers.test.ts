import { describe, expect, it } from 'vitest';
import { answerOffline } from './offlineAnswers';

describe('offline answers', () => {
  it.each([
    ['Are midterms delayed?', 'July 14, 2026'],
    ['What is the attendance policy?', '75%'],
    ['Scholarship requirements?', '3.5'],
    ['What is the GPA policy at NUTECH?', '3.5'],
    ['CS-202 makeup lab schedule?', 'Lab 3'],
    ['Fee submission deadline?', '4:00 PM'],
    ['Transport route?', 'G-11'],
  ])('%s', (question, fact) => expect(answerOffline(question)).toContain(fact));

  it('does not mistake "which" for a greeting', () => expect(answerOffline('which clubs exist')).not.toMatch(/^Hello/));
});
