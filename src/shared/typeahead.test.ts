import { describe, expect, it } from 'vitest';
import { typeahead } from './typeahead.ts';

const labels = ['New', 'Open', 'Save', 'Save as', ' Share'];
const find = (current: number, key: string, typed = ''): number => typeahead({ labels, current, key, typed }).index;

describe('typeahead', () => {
  it('goes to the next item that starts with the letter, around the end, for one letter typed again and again', () => {
    expect([find(-1, 's'), find(2, 's', 's'), find(3, 's', 'ss'), find(4, 'S', 'sss')]).toEqual([2, 3, 4, 2]);
  });

  it('narrows the search with more letters, and stays at an item that still matches', () => {
    expect([find(2, 'a', 's'), find(2, 'h', 's'), find(2, ' ', 'save')]).toEqual([2, 4, 3]);
  });

  it('finds nothing for letters that no item starts with or in an empty menu, and remembers them', () => {
    expect(typeahead({ labels, current: 1, key: 'X', typed: 's' })).toEqual({ typed: 'sx', index: -1 });
    expect(typeahead({ labels: [], current: -1, key: 'a', typed: '' })).toEqual({ typed: 'a', index: -1 });
  });
});
