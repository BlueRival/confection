// The shapes of structure.ts, checked through the problems a person reads (problems.ts): the message and the path of each.
import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { hex, text } from './kinds.ts';
import { problemsOf } from './problems.ts';
import { kindUnion, list, section, whenValid } from './structure.ts';
import type { Problem } from './problems.ts';
import type { JsonValue } from '../pipeline/schemas.ts';

const problems = (schema: z.ZodType, value: JsonValue): Problem[] => {
  const result = schema.safeParse(value, { reportInput: true });
  return result.success ? [] : problemsOf(result.error.issues);
};

describe('section', () => {
  const shape = { name: text(), size: text().optional() };

  it('keeps the keys of a map that has only the keys it allows', () => {
    expect(section(shape).safeParse({ name: 'a', size: 'b' }).data).toEqual({ name: 'a', size: 'b' });
  });

  it('refuses a key that is not in the shape and names the nearest valid key', () => {
    expect(problems(section(shape), { name: 'a', sise: 'b' })).toEqual([{ path: 'sise', message: 'unknown key "sise". Nearest valid key: "size".' }]);
  });

  it('refuses each unknown key as its own problem, listing the valid keys when none is close', () => {
    expect(problems(section(shape), { name: 'a', qqqqqqqq: 1, zzzzzzzz: 2 })).toEqual([
      { path: 'qqqqqqqq', message: 'unknown key "qqqqqqqq". Valid keys: name, size.' },
      { path: 'zzzzzzzz', message: 'unknown key "zzzzzzzz". Valid keys: name, size.' },
    ]);
  });

  it('gives the reason of a key that used to exist', () => {
    const closed = section(shape, { removed: { old: 'use size instead' } });
    expect(problems(closed, { name: 'a', old: 1 })).toEqual([{ path: 'old', message: 'the key "old" is not supported; use size instead' }]);
  });

  it('does not take a key that every object has for a removed key', () => {
    const closed = section(shape, { removed: { old: 'use size instead' } });
    expect(problems(closed, { name: 'a', constructor: 1 })).toEqual([
      { path: 'constructor', message: 'unknown key "constructor". Valid keys: name, size.' },
    ]);
  });

  it('says what it expected when the value is not a map, with the default wording', () => {
    expect(problems(section(shape), 'x')).toEqual([{ path: '', message: 'expected a map, got text' }]);
  });

  it('says what it expected when the value is not a map, with the given wording', () => {
    expect(problems(section(shape, { notAMap: 'expected the settings' }), [])).toEqual([{ path: '', message: 'expected the settings, got a list' }]);
  });

  it('says a required key is missing at the map that lacks it', () => {
    expect(problems(section({ inner: section(shape) }), { inner: { size: 'b' } })).toEqual([
      { path: 'inner', message: 'missing required key "name" in inner' },
    ]);
  });
});

describe('whenValid', () => {
  const rule = section({ a: text().optional(), b: text().optional() }).superRefine((value, context) => {
    if (value.a === 'x') {
      context.addIssue({ code: 'custom', path: ['a'], message: 'a may not be x' });
    }
  }, whenValid);

  it('runs the rule when no key has a problem', () => {
    expect(problems(rule, { a: 'x' })).toEqual([{ path: 'a', message: 'a may not be x' }]);
  });

  it('skips the rule when a key has a problem, so only that problem is told', () => {
    expect(problems(rule, { a: 'x', b: 3 })).toEqual([
      { path: 'b', message: 'expected text, got a number. Quote the value if it is meant as text.' },
    ]);
  });
});

describe('list', () => {
  it('says what it expected when the value is not a list', () => {
    expect(problems(list(text()), 'x')).toEqual([{ path: '', message: 'expected a list, got text' }]);
  });

  it('keeps a list that has no bounds, empty or not', () => {
    expect([list(text()).safeParse([]).data, list(text()).safeParse(['a']).data]).toEqual([[], ['a']]);
  });

  it('refuses a list with fewer items than the least, and counts them', () => {
    expect(problems(list(text(), { min: 2 }), ['a'])).toEqual([{ path: '', message: 'needs at least 2 items, has 1' }]);
  });

  it('refuses a list with more items than the most, and counts them', () => {
    expect(problems(list(text(), { max: 1 }), ['a', 'b'])).toEqual([{ path: '', message: 'allows at most 1 item, has 2' }]);
  });

  it('says exactly when the least and the most are the same number', () => {
    const exact = list(text(), { min: 2, max: 2 });
    expect([problems(exact, ['a']), problems(exact, ['a', 'b', 'c'])]).toEqual([
      [{ path: '', message: 'needs exactly 2 items, has 1' }],
      [{ path: '', message: 'allows exactly 2 items, has 3' }],
    ]);
  });

  it('says at least and at most when the least and the most differ', () => {
    const range = list(text(), { min: 1, max: 2 });
    expect([problems(range, []), problems(range, ['a', 'b', 'c'])]).toEqual([
      [{ path: '', message: 'needs at least 1 item, has 0' }],
      [{ path: '', message: 'allows at most 2 items, has 3' }],
    ]);
  });

  it('tells the problem of an item at the index of the item', () => {
    expect(problems(list(text()), ['a', 3])).toEqual([
      { path: '1', message: 'expected text, got a number. Quote the value if it is meant as text.' },
    ]);
  });
});

describe('kindUnion', () => {
  const ink = kindUnion({ text: hex(), map: section({ hex: hex() }), list: list(hex(), { min: 1 }) }, 'a color, a map, or a list');

  it('gives a value to the schema of its kind and keeps the result', () => {
    expect([ink.safeParse('#112233').data, ink.safeParse({ hex: '#112233' }).data, ink.safeParse(['#112233']).data]).toEqual([
      '#112233',
      { hex: '#112233' },
      ['#112233'],
    ]);
  });

  it('tells the problem of the schema of the kind, at the path below the value', () => {
    expect(problems(section({ ink }), { ink: { hex: 'red' } })).toEqual([
      { path: 'ink.hex', message: 'expected a hex color such as "#2E6FD8", got "red".' },
    ]);
  });

  it('keeps the unknown key hint of a map inside the union', () => {
    expect(problems(section({ ink }), { ink: { hex: '#112233', hx: 1 } })).toEqual([
      { path: 'ink.hx', message: 'unknown key "hx". Nearest valid key: "ink.hex".' },
    ]);
  });

  it('tells the problem of an item of a list kind', () => {
    expect(problems(ink, ['#112233', 'red'])).toEqual([{ path: '1', message: 'expected a hex color such as "#2E6FD8", got "red".' }]);
  });

  it('gives an empty value to the text schema by default, which has the better message', () => {
    expect(problems(ink, null)).toEqual([
      {
        path: '',
        message: 'expected a hex color such as "#2E6FD8", got an empty value. An unquoted # starts a comment, so write the value in quotes.',
      },
    ]);
  });

  it('refuses an empty value as no kind when emptyIsText is off', () => {
    const strict = kindUnion({ text: hex() }, 'a color', false);
    expect(problems(strict, null)).toEqual([{ path: '', message: 'expected a color, got an empty value' }]);
  });

  it('says what it expected when the value has a kind that has no schema', () => {
    const onlyText = kindUnion({ text: hex() }, 'a color');
    expect([problems(onlyText, 3), problems(onlyText, {}), problems(onlyText, [])]).toEqual([
      [{ path: '', message: 'expected a color, got a number' }],
      [{ path: '', message: 'expected a color, got a map' }],
      [{ path: '', message: 'expected a color, got a list' }],
    ]);
  });
});
