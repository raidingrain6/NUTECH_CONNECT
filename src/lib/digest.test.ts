import { describe, expect, it } from 'vitest';
import { DEMO_POSTS } from '../data/posts';
import { buildDigest } from './digest';

describe('digest', () => {
  it('corrects the midterm rumour in the headline', () => {
    const digest = buildDigest(DEMO_POSTS);
    expect(digest.headline).toContain('not delayed');
    expect(digest.sections[1].lines.join()).toContain('rumour');
  });
  it('falls back to official facts without posts', () => {
    const digest = buildDigest([]);
    expect(digest.sections[0].lines[0]).toContain('15 July');
    expect(digest.sections.every((s) => s.lines.length > 0)).toBe(true);
  });
});
