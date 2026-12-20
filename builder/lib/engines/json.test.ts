import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { toJson } from './json.ts';
import type { Writable } from './json.ts';

const plain = (value: object): string => `${JSON.stringify(value, null, 2)}\n`;

describe('toJson', () => {
  it('writes what JSON.stringify writes with an indent of 2, plus a line break', () => {
    const value = { a: 1, b: 'two', c: [true, null, { d: [] }], e: {}, f: [[1, 2], []], g: -0.5 };
    expect(toJson(value)).toBe(plain(value));
  });

  it('writes a Map as an object in the order of its entries', () => {
    const value = new Map<string, number>([
      ['050', 1],
      ['100', 2],
      ['025', 3],
    ]);
    expect(toJson({ scale: value })).toBe('{\n  "scale": {\n    "050": 1,\n    "100": 2,\n    "025": 3\n  }\n}\n');
  });

  it('writes an empty Map, array and object on one line', () => {
    expect(toJson({ m: new Map(), a: [], o: {} })).toBe('{\n  "m": {},\n  "a": [],\n  "o": {}\n}\n');
  });

  it('writes a top-level array and a nested Map in an array', () => {
    expect(toJson([new Map([['k', [1]]])])).toBe('[\n  {\n    "k": [\n      1\n    ]\n  }\n]\n');
  });

  it('escapes keys and strings as JSON does', () => {
    const value = { 'quote"key': 'line\nbreak', tab: '\t' };
    expect(toJson(value)).toBe(plain(value));
  });

  it('refuses a value JSON cannot hold', () => {
    expect(() => toJson({ f: z.custom<Writable>().parse(() => 1) })).toThrow('Cannot write a function as JSON');
    expect(() => toJson([undefined])).toThrow('Cannot write a undefined as JSON');
  });

  it('writes nesting far deeper than the call stack allows', () => {
    const depth = 6000;
    let value: Writable = [];
    for (let i = 0; i < depth; i += 1) {
      value = [value];
    }
    const text = toJson(value);
    expect(text.startsWith('[\n  [\n    [')).toBe(true);
    expect(text.split('\n')).toHaveLength(depth * 2 + 2);
  });
});
