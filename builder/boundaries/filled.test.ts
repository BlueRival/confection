import { expect, it } from 'vitest';
import { filled } from './filled.ts';

it('fills each name in two pairs of braces, and refuses a name that has no value', () => {
  expect(filled('{{count}} rows in {{columns}} columns', { count: 3, columns: 'two' })).toBe('3 rows in two columns');
  expect(() => filled('{{count}} rows', {})).toThrow('the words name {{count}}, which has no value here: {{count}} rows');
});
