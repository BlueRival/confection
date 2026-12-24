import { describe, expect, it } from 'vitest';
import { suppressionLines } from './suppressions.ts';

// The words are put together here, so that this file holds none of them whole.
const word = (...parts: readonly string[]): string => parts.join('-');

describe('the lines that switch a check off', () => {
  it.each([
    word('eslint', 'disable'),
    word('eslint', 'disable', 'next', 'line'),
    word('eslint', 'enable'),
    word('oxlint', 'disable'),
    `@${word('ts', 'ignore')}`,
    `@${word('ts', 'expect', 'error')}`,
    `@${word('ts', 'nocheck')}`,
  ])('find %s', (found) => {
    expect(suppressionLines(`const a = 1;\n// ${found}\nconst b = 2;\n`)).toEqual([2]);
  });

  it('find every such line, numbered from 1', () => {
    expect(suppressionLines(`/* ${word('eslint', 'disable')} */\nconst a = 1; // @${word('ts', 'ignore')}\nok();\n`)).toEqual([1, 2]);
  });

  it('find none in code that only mentions linting and types', () => {
    expect(suppressionLines('// The type check runs in CI, and eslint is not used.\nconst disable = true;\n')).toEqual([]);
  });
});
