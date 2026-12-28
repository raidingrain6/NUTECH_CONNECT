import { describe, expect, it } from 'vitest';
import { factCheck } from './factCheck';

describe('factCheck', () => {
  it('flags a midterm delay as a rumour', () => expect(factCheck('Midterms are delayed!').verdict).toBe('rumour'));
  it('does not flag an unrelated delay', () => expect(factCheck('My bus was delayed').verdict).toBe('neutral'));
  it('verifies fee posts', () => expect(factCheck('Pay your fee soon').verdict).toBe('verified'));
  it('points lost items to the desk', () => expect(factCheck('I lost my bottle').text).toContain('Room 102'));
});
