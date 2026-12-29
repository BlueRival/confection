// The color section: what the explicit form and the derived form accept, and the exact problem and path of each rule between keys.
import { describe, expect, it } from 'vitest';
import { color, FAMILY_ROLES, SEED_ROLES } from './color.ts';
import { problemsOf } from './problems.ts';
import type { Problem } from './problems.ts';
import type { JsonValue } from '../pipeline/schemas.ts';

const NAMES = ['blue', 'red', 'purple', 'green', 'yellow', 'pink', 'cyan', 'slate'] as const;
const families = (names: readonly string[] = NAMES) => names.map((name) => ({ name }));
const BRAND = [{ name: 'blue', hex: '#2557d6' }];
const explicit = (extra: Record<string, JsonValue> = {}) => ({ brand: BRAND, families: families(), ...extra });
const derived = (extra: Record<string, JsonValue> = {}) => ({ seeds: { from: 'keys', keys: [{ hex: '#2557d6' }, { hex: '#d6a325' }] }, ...extra });

const problems = (value: JsonValue): Problem[] => {
  const result = color.safeParse(value, { reportInput: true });
  return result.success ? [] : problemsOf(result.error.issues);
};

describe('the lists of roles', () => {
  it('lets a role point at a key color only for the roles of the derived form', () => {
    expect(SEED_ROLES).toEqual(['accent', 'info', 'success', 'warning', 'error', 'visited']);
  });

  it('lets a role name a family', () => {
    expect(FAMILY_ROLES).toEqual(['primary', 'error', 'visited', 'success', 'warning', 'accent', 'info']);
  });
});

describe('a valid color', () => {
  it('in the explicit form gets the ramp and the blend defaults', () => {
    expect(color.safeParse(explicit()).data).toEqual({
      brand: BRAND,
      families: families(),
      ramp: { chroma: 'bell', hueDrift: 'none' },
      blend: 'none',
    });
  });

  it('in the derived form keeps the seeds as given', () => {
    expect(color.safeParse(derived({ fit: 'snap', harmony: 'triadic' })).data).toEqual({
      ...derived({ fit: 'snap', harmony: 'triadic' }),
      ramp: { chroma: 'bell', hueDrift: 'none' },
      blend: 'none',
    });
  });

  it('takes the ink as a hex color or as a map with a hex', () => {
    expect([
      color.safeParse(explicit({ ink: '#101010' })).data?.ink,
      color.safeParse(explicit({ ink: { hex: '#101010', description: 'ink' } })).data?.ink,
    ]).toEqual(['#101010', { hex: '#101010', description: 'ink' }]);
  });

  it('takes a neutral that names the last family and a hue from another family', () => {
    expect(problems(explicit({ neutral: { name: 'slate', hueFrom: 'blue' }, roles: { primary: 'blue', info: 'cyan' } }))).toEqual([]);
  });

  it('takes roles that point at the key colors of the derived form', () => {
    expect(problems(derived({ roles: { accent: 'seed:1', info: 'seed:2', success: 'Brand Green' } }))).toEqual([]);
  });
});

describe('the shape of the keys', () => {
  it('takes exact colors, and the color of a text only with the color that it stands on', () => {
    expect(problems(derived({ palette: { light: { page: '#FEF7FF' }, dark: { primary: '#D0BCFF', onPrimary: '#381E72' } } }))).toEqual([]);
    expect(problems(derived({ palette: { light: { onPrimary: '#FFFFFF' } } }))).toEqual([
      { path: 'palette.light.onPrimary', message: 'onPrimary is the text on primary, so primary is required' },
    ]);
  });

  it('tells the key that the section does not have', () => {
    expect(problems(explicit({ brnad: [] }))).toEqual([{ path: 'brnad', message: 'unknown key "brnad". Nearest valid key: "brand".' }]);
  });

  it('refuses an empty list of brand colors', () => {
    expect(problems(explicit({ brand: [] }))).toEqual([{ path: 'brand', message: 'needs at least 1 item, has 0' }]);
  });

  it('refuses a number of families other than 8', () => {
    expect(problems(explicit({ families: families(NAMES.slice(0, 2)) }))).toEqual([{ path: 'families', message: 'needs exactly 8 items, has 2' }]);
  });

  it('refuses a brand color name that is not lower case words with dashes', () => {
    expect(problems(explicit({ brand: [{ name: 'Sky Blue', hex: '#2557d6' }] }))).toEqual([
      { path: 'brand.0.name', message: '"Sky Blue" is not valid: use lower case letters, digits and "-", starting with a letter' },
    ]);
  });

  it('refuses a family name with a dash', () => {
    expect(problems(explicit({ families: families([...NAMES.slice(0, 7), 'slate-2']) }))).toEqual([
      { path: 'families.7.name', message: '"slate-2" is not valid: use lower case letters and digits, starting with a letter' },
    ]);
  });

  it('refuses more than 8 key colors', () => {
    const keys = Array.from({ length: 9 }, () => ({ hex: '#2557d6' }));
    expect(problems({ seeds: { from: 'keys', keys } })).toEqual([{ path: 'seeds.keys', message: 'allows at most 8 items, has 9' }]);
  });

  it('refuses a seeds source that is not offered', () => {
    expect(problems({ seeds: { from: 'moon' } })).toEqual([{ path: 'seeds.from', message: 'must be one of keys, logo; got "moon"' }]);
  });

  it('refuses an ink that is neither a hex color nor a map', () => {
    expect(problems(explicit({ ink: 3 }))).toEqual([
      { path: 'ink', message: 'expected a hex color, or a map with hex and description, got a number' },
    ]);
  });
});

describe('the keys that belong to one form', () => {
  it('refuses the brand key when it is missing and there are no seeds', () => {
    expect(problems({ families: families() })).toEqual([
      { path: '', message: 'missing required key "brand" in color (or use color.seeds or color.palette instead)' },
    ]);
  });

  it.each(['fit', 'harmony'])('refuses %s without seeds', (key) => {
    expect(problems(explicit({ [key]: key === 'fit' ? 'keep' : 'triadic' }))).toEqual([
      { path: key, message: `color.${key} belongs to the derived form and needs color.seeds` },
    ]);
  });

  it('refuses a side without a harmony that turns to it', () => {
    expect(problems(derived({ harmonySide: 'clockwise' }))).toEqual([
      { path: 'harmonySide', message: 'color.harmonySide says which way color.harmony turns, so it needs color.harmony' },
    ]);
  });

  it('refuses seeds from keys that has no keys', () => {
    expect(problems({ seeds: { from: 'keys' } })).toEqual([{ path: 'seeds', message: 'seeds.from is "keys", so seeds.keys is required' }]);
  });

  it('refuses seeds from a logo that names no logo', () => {
    expect(problems({ seeds: { from: 'logo' } })).toEqual([
      { path: 'seeds', message: 'seeds.from is "logo", so seeds.logo is required: the path of an SVG or a PNG' },
    ]);
  });

  it('takes seeds from a logo without keys', () => {
    expect(problems({ seeds: { from: 'logo', logo: 'logo.svg' } })).toEqual([]);
  });
});

describe('roles that point at a key color', () => {
  it.each([
    ['a number past the last key color', 'seed:3', 'seed:1 to seed:2'],
    ['zero', 'seed:0', 'seed:1 to seed:2'],
    ['a number that is not whole', 'seed:1.5', 'seed:1 to seed:2'],
    ['text after the colon', 'seed:blue', 'seed:1 to seed:2'],
    ['nothing after the colon', 'seed:', 'seed:1 to seed:2'],
    ['a space before the number', 'seed: 2', 'seed:1 to seed:2'],
    ['a number in another notation', 'seed:1e0', 'seed:1 to seed:2'],
  ])('refuses %s', (_what, given, range) => {
    expect(problems(derived({ roles: { warning: given } }))).toEqual([
      { path: 'roles.warning', message: `"${given}" is not a key color. Use ${range}, or a key color name` },
    ]);
  });

  it('does not name the last key color when the keys come from a logo', () => {
    expect(problems({ seeds: { from: 'logo', logo: 'logo.svg' }, roles: { info: 'seed:0' } })).toEqual([
      { path: 'roles.info', message: '"seed:0" is not a key color. Use seed:1, or a key color name' },
    ]);
  });

  it('refuses a key color for the primary, which the derived form gives no choice of', () => {
    const role = 'primary';
    expect(problems(derived({ roles: { [role]: 'seed:1' } }))).toEqual([
      { path: `roles.${role}`, message: `${role} cannot point at a key color. The roles that can: accent, info, success, warning, error, visited` },
    ]);
  });
});

describe('names that must be families', () => {
  it('tells the family that the neutral is not, and the nearest one', () => {
    expect(problems(explicit({ neutral: { name: 'slte' } }))).toEqual([
      {
        path: 'neutral.name',
        message: '"slte" is not in color.families (blue, red, purple, green, yellow, pink, cyan, slate). Did you mean "slate"?',
      },
    ]);
  });

  it('gives no nearest family when none is close', () => {
    expect(problems(explicit({ neutral: { hueFrom: 'qqqqqqqq' } }))).toEqual([
      { path: 'neutral.hueFrom', message: '"qqqqqqqq" is not in color.families (blue, red, purple, green, yellow, pink, cyan, slate)' },
    ]);
  });

  it('checks the role that names a family', () => {
    expect(problems(explicit({ roles: { info: 'cyna' } }))).toEqual([
      {
        path: 'roles.info',
        message: '"cyna" is not in color.families (blue, red, purple, green, yellow, pink, cyan, slate). Did you mean "cyan"?',
      },
    ]);
  });

  it('refuses a neutral that is a family but not the last one', () => {
    expect(problems(explicit({ neutral: { name: 'red' } }))).toEqual([
      { path: 'neutral.name', message: 'the neutral family must be the last family, "slate"' },
    ]);
  });

  it('does not check the names when the color has no families', () => {
    expect(problems(derived({ neutral: { name: 'anything', hueFrom: 'anything' }, roles: { primary: 'anything' } }))).toEqual([]);
  });
});

describe('names that must be free', () => {
  it.each(['spectrum', 'official'])('refuses the brand color name %s', (name) => {
    expect(problems(explicit({ brand: [{ name, hex: '#2557d6' }] }))).toEqual([
      { path: 'brand.0.name', message: `"${name}" is reserved and cannot be a brand color name` },
    ]);
  });

  it('refuses a family named like a group of the token files', () => {
    expect(problems(explicit({ families: families([...NAMES.slice(0, 7), 'text']) }))).toEqual([
      { path: 'families.7.name', message: '"text" is reserved: the token files use it for a group of tokens' },
    ]);
  });

  it.each([
    [
      'brand',
      'brand color',
      explicit({
        brand: [
          { name: 'blue', hex: '#2557d6' },
          { name: 'blue', hex: '#112233' },
        ],
      }),
    ],
    [
      'official',
      'official color',
      explicit({
        official: [
          { name: 'gold', hex: '#d6a325' },
          { name: 'gold', hex: '#d6a326' },
        ],
      }),
    ],
    ['families', 'family', explicit({ families: families([...NAMES.slice(0, 7), 'blue']) })],
  ])('refuses a name used twice in %s', (key, label, value) => {
    const index = key === 'families' ? 7 : 1;
    const name = key === 'official' ? 'gold' : 'blue';
    expect(problems(value)).toEqual([{ path: `${key}.${index}.name`, message: `the ${label} name "${name}" is used twice` }]);
  });

  it('refuses the same name twice in the lists of one color, each at its own path', () => {
    expect(
      problems(
        explicit({
          brand: [
            { name: 'spectrum', hex: '#2557d6' },
            { name: 'spectrum', hex: '#112233' },
          ],
        }),
      ),
    ).toEqual([
      { path: 'brand.0.name', message: '"spectrum" is reserved and cannot be a brand color name' },
      { path: 'brand.1.name', message: '"spectrum" is reserved and cannot be a brand color name' },
      { path: 'brand.1.name', message: 'the brand color name "spectrum" is used twice' },
    ]);
  });
});

describe('the rules between keys', () => {
  it('wait until every key is valid, so a wrong value is told alone', () => {
    expect(
      problems(
        explicit({
          brand: [
            { name: 'blue', hex: 'red' },
            { name: 'blue', hex: '#112233' },
          ],
          neutral: { name: 'red' },
        }),
      ),
    ).toEqual([{ path: 'brand.0.hex', message: 'expected a hex color such as "#2E6FD8", got "red".' }]);
  });
});
