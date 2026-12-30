// The config at the edge that takes it: what a wrong config is told, and what a config with nothing in it becomes.
import { describe, expect, it } from 'vitest';
import { parseConfig } from './parse-config.ts';
import type { JsonValue } from '../pipeline/schemas.ts';

const problemsOf = (raw: JsonValue): string => {
  try {
    parseConfig(raw);
  } catch (error) {
    return error instanceof Error ? error.message : String(error);
  }
  return 'no problem';
};

describe('a config with nothing in it', () => {
  it('gets the defaults', () => {
    const config = parseConfig({});
    expect(config.prefix).toBe('cf');
    expect(config.theme.default).toBe('light');
    expect(config.terms).toEqual({ tenant: 'account' });
    expect(config.formats.fiscalYearStart).toBe('January');
  });
});

describe('a wrong config', () => {
  it.each([
    ['a list in place of the config', [], 'the config must be a map of keys, got a list'],
    ['a key that is close to a valid key', { prefx: 'ab' }, 'prefx: unknown key "prefx". Nearest valid key: "prefix".'],
    ['a close key inside a section', { terms: { tenat: 'customer' } }, 'terms.tenat: unknown key "tenat". Nearest valid key: "terms.tenant".'],
    [
      'a key that is close to none',
      { formats: { zzzzzzzzzzzz: 1 } },
      'formats.zzzzzzzzzzzz: unknown key "zzzzzzzzzzzz". Valid keys: preset, date, time,',
    ],
    ['a key named like a member of every object', { terms: { constructor: 'x' } }, 'terms.constructor: unknown key "constructor".'],
    ['an empty path of a logo', { color: { seeds: { from: 'logo', logo: '' } } }, 'color.seeds.logo: a reference must not be empty'],
    ['a prefix in upper case', { prefix: 'AB' }, 'prefix: "AB" is not valid: use 2 to 4 lower case letters'],
    ['a number in place of text', { prefix: 3 }, 'prefix: expected text, got a number. Quote the value if it is meant as text.'],
    ['an empty value in place of text', { name: null }, 'name: expected text, got an empty value.'],
    ['a list in place of text', { name: ['a'] }, 'name: expected text, got a list.'],
    ['true in place of text', { name: true }, 'name: expected text, got true or false.'],
    ['text in place of a section', { terms: 'x' }, 'terms: expected a map, got text'],
    ['text in place of true or false', { sourceMaps: 'yes' }, 'sourceMaps: expected true or false, got text'],
    ['a map in place of true or false', { minify: {} }, 'minify: expected true or false, got a map'],
    [
      'the name of the services, which the removed global search showed',
      { terms: { serviceName: 'Tools' } },
      'the key "serviceName" is not supported; it stood in the field of the global search, which is the example "Site search" now, so remove it',
    ],
    [
      'the words of the brand, which the removed headers and footers showed',
      { brand: { officialSite: true } },
      'the key "brand" is not supported; nothing shows its words now: write the name of the company and any statement in your own footer, and remove it',
    ],
    [
      'a word of the field that is not in lower case',
      { terms: { tenant: 'Big Word' } },
      'terms.tenant: "Big Word" is not valid: use lower case words with one space between them',
    ],
    ['a choice that is not offered', { theme: { default: 'dim' } }, 'theme.default: must be one of dark, light; got "dim"'],
    ['a choice that is close to one offered', { color: { harmony: 'triadc' } }, 'got "triadc". Did you mean "triadic"?'],
    ['a number that is not offered', { shape: { corners: 3 } }, 'shape.corners: must be one of 0, 2, 4, 8, 12, 16, 24; got 3'],
    [
      'a month that is misspelled',
      { formats: { fiscalYearStart: 'Janury' } },
      'formats.fiscalYearStart: "Janury" is not valid: use a full English month name, such as July',
    ],
    ['the old name of a font role', { type: { display: { family: 'Inter' } } }, 'the key "display" is not supported; its name is type.headings now'],
    [
      'the icon set, which a brand no longer names',
      { type: { iconStyle: 'sharp' } },
      'the key "iconStyle" is not supported; the icons follow shape.lines and shape.corners now, so remove it',
    ],
    ['a font role with neither a category nor a family', { type: { body: {} } }, 'type.body: needs a category, a family, or both'],
    [
      'a color that is not a hex color',
      { color: { seeds: { from: 'keys', keys: [{ hex: 'red' }] } } },
      'color.seeds.keys.0.hex: expected a hex color such as "#2E6FD8", got "red".',
    ],
    [
      'a key color with no hex',
      { color: { seeds: { from: 'keys', keys: [{ name: 'red' }] } } },
      'color.seeds.keys.0: missing required key "hex" in color.seeds.keys.0',
    ],
    [
      'both ways to give colors',
      { color: { brand: [{ name: 'red', hex: '#AD2F22' }], seeds: { from: 'keys', keys: [{ hex: '#2D6A4F' }] } } },
      'color.seeds: color uses both the explicit lists (brand, families) and seeds.',
    ],
    ['an obfuscated library with source maps', { obfuscate: true }, 'obfuscate: obfuscate needs sourceMaps: false'],
    ['an obfuscated library that is not minified', { obfuscate: true, sourceMaps: false, minify: false }, 'obfuscate: obfuscate needs minify: true'],
    [
      'explicit colors with no families',
      { color: { brand: [{ name: 'red', hex: '#AD2F22' }] } },
      'color: missing required key "families" in color (or use color.seeds or color.palette instead)',
    ],
  ])('with %s is told what is wrong', (_what, raw, message) => {
    expect(problemsOf(raw)).toContain(message);
  });

  it('is told every problem, one on each line', () => {
    const lines = problemsOf({ prefix: 'AB', name: 3 }).split('\n');
    expect(lines).toHaveLength(3);
    expect(lines[0]).toBe('The config is not valid:');
  });
});
