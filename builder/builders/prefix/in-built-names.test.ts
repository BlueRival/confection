import { expect, it } from 'vitest';
import { inBuiltNames, missingProperties } from './in-built-names.ts';

it('gives a family of the brand the name that the built library has for the same job', () => {
  const css = ':root{--cf-color-teal-50:#085;--cf-color-line:var(--cf-color-teal-50)}';
  expect(inBuiltNames(css, { blue: 'teal' }, { blue: 'indigo' })).toBe(':root{--cf-color-indigo-50:#085;--cf-color-line:var(--cf-color-indigo-50)}');
});

it('swaps two families that have each other as a name', () => {
  expect(inBuiltNames('--cf-color-red-5:a;--cf-color-blue-5:b', { blue: 'red', red: 'blue' }, {})).toBe('--cf-color-blue-5:a;--cf-color-red-5:b');
});

it('leaves the colors of a chart as they are', () => {
  expect(inBuiltNames('--cf-color-chart-blue:#00f', { green: 'blue' }, {})).toBe('--cf-color-chart-blue:#00f');
});

it('names what the built library sets and the brand does not', () => {
  expect(missingProperties('--cf-a:1;--cf-c:3', '--cf-a:0;--cf-b:0')).toEqual(['--cf-b']);
});
