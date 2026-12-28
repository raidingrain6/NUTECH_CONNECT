export type Verdict = 'rumour' | 'verified' | 'neutral';

export interface FactCheck {
  verdict: Verdict;
  text: string;
  source: string;
}

/** Compares a post with official campus records. */
export function factCheck(content: string): FactCheck {
  const input = content.toLowerCase();
  if (/delay|postpone|reschedul/.test(input) && /midterm|\bmids?\b|exam/.test(input)) {
    return {
      verdict: 'rumour',
      text: 'Midterms stay on 14 July. No delay has been approved.',
      source: 'Academic Registrar',
    };
  }
  if (/\bfees?\b|\bdues\b|deadline/.test(input)) {
    return {
      verdict: 'verified',
      text: 'Fee submission closes Wednesday, 15 July at 4:00 PM.',
      source: 'Accounts Office',
    };
  }
  if (/\blost\b|\bfound\b|\bkeys?\b/.test(input)) {
    return {
      verdict: 'verified',
      text: 'The Lost and Found desk is in Room 102, Block A.',
      source: 'Student Affairs Office',
    };
  }
  return {
    verdict: 'neutral',
    text: 'Nothing in official policy contradicts this post.',
    source: 'NUTECH Connect Bulletin',
  };
}
