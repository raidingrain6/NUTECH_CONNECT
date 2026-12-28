import { describe, expect, it } from 'vitest';
import { safeUrl, shortDate, timeAgo } from './format';

describe('format', () => {
  it('shows relative times', () => {
    expect(timeAgo(0, 30 * 60000)).toBe('30 min ago');
    expect(timeAgo(0, 3 * 3600000)).toBe('3 h ago');
  });
  it('formats dates', () => expect(shortDate('2026-07-24')).toBe('24 Jul 2026'));
  it('blocks unsafe links', () => {
    expect(safeUrl('javascript:alert(1)')).toBeNull();
    expect(safeUrl('github.com/me')).toBe('https://github.com/me');
  });
});
