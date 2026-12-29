import { describe, expect, it } from 'vitest';
import { parseConfig } from '../../config/parse-config.ts';
import type { Config } from '../../config/schema.ts';
import { STOCK_FOLDER } from '../../pipeline/stock-folder.ts';
import { deriveExplicit, fillFamilies } from './derive.ts';
import { describeColor, harmonyColor } from './harmony.ts';
import { colorRamp } from './ramps.ts';
import { contrast } from './color.ts';
import { seedsFromLogo } from './logo-seeds.ts';
import { registryOf } from './stock-registry.ts';
import type { JsonValue } from '../../pipeline/schemas.ts';

const registry = registryOf(STOCK_FOLDER);
type Key = { hex: string; name?: string };
type Extra = Record<string, JsonValue>;

// The color section that a person writes in the derived form, checked by the config definition.
const section = (keys: readonly Key[], extra: Extra = {}): Config['color'] =>
  parseConfig({ color: { seeds: { from: 'keys', keys }, ...extra } }).color;
const derive = (keys: readonly Key[], extra: Extra = {}, context = {}) => deriveExplicit(section(keys, extra), context, registry);
const names = (result: ReturnType<typeof derive>): string[] => (result.color.families ?? []).map((family) => family.name);
const BLUE = { hex: '#2557D6', name: 'blue' };

const rolesOf = (keys: readonly Key[], extra: Extra = {}): readonly string[] => derive(keys, extra).keyUses;
const hexes = (...list: readonly string[]): Key[] => list.map((hex) => ({ hex }));
const lineOf = (keys: readonly Key[], role: string): string => derive(keys).report.find((line) => line.startsWith(`Color of ${role}:`)) ?? '';

describe('the use of each key color', () => {
  it('is primary for the first and accent for the second, whatever its hue, and from the third on the meaning of its hue', () => {
    const keys = hexes('#2557D6', '#D32F2F', '#7C3AED', '#808080', '#2E7D32', '#F2A33A');
    expect(rolesOf(keys)).toEqual(['primary', 'accent', 'visited', 'no-hue', 'success', 'unused']);
    expect(rolesOf(keys, { roles: { accent: 'seed:2' } })).toEqual(rolesOf(keys));
    expect(rolesOf(keys, { roles: { accent: 'seed:3' } })).toEqual(['primary', 'error', 'accent', 'no-hue', 'success', 'unused']);
  });

  it.each([
    ['a red', '#D32F2F', 'error'],
    ['a green', '#2E7D32', 'success'],
    ['a yellow', '#F2C200', 'warning'],
  ])('is accent for %s second color, and the meaning of that hue gets a color of its own away from it', (_, hex, meaning) => {
    expect(rolesOf(hexes('#2557D6', hex))).toEqual(['primary', 'accent']);
    expect(lineOf(hexes('#2557D6', hex), 'accent')).toContain(`seed 2 (${hex})`);
    expect(lineOf(hexes('#2557D6', hex), meaning)).toContain('functional color');
    expect(derive(hexes('#2557D6', hex)).report.some((line) => line.startsWith(`Collision to review: the accent (${hex})`))).toBe(true);
  });

  it('is the made accent for a second color without a hue, and the first color after it with a hue has the meaning of its hue', () => {
    expect(rolesOf(hexes('#2557D6', '#808080', '#D32F2F', '#7C3AED'))).toEqual(['primary', 'no-hue', 'error', 'accent']);
  });

  // Before, a key color was the accent only in a hue zone that no meaning uses: a purple, a second blue and a second red changed nothing on a page.
  it.each([
    ['a purple, where links that were opened lie', '#7A00CC'],
    ['a second blue', '#0A84FF'],
    ['a pink', '#D81B60'],
    ['an orange', '#F2A33A'],
  ])('is accent for %s beside a blue main color', (_, hex) => {
    expect(rolesOf(hexes('#2557D6', hex))).toEqual(['primary', 'accent']);
    expect(lineOf(hexes('#2557D6', hex), 'accent')).toContain(`seed 2 (${hex})`);
  });

  it('is the color of errors for a third color that is a red, beside an accent of another hue', () => {
    expect(rolesOf(hexes('#2557D6', '#F2A33A', '#D32F2F', '#000000'))).toEqual(['primary', 'accent', 'error', 'no-hue']);
  });

  it('is accent for the pink beside a purple main color, and the links that were opened get a color away from it', () => {
    const keys = hexes('#7A1FA2', '#D81B60');
    expect(rolesOf(keys)).toEqual(['primary', 'accent']);
    expect(lineOf(keys, 'visited')).toContain('functional color');
    expect(derive(keys).report.some((line) => line.startsWith('Collision to review: the accent (#D81B60) lies in the pink zone'))).toBe(true);
  });

  it('moves the color of opened links at least 18 degrees from a purple accent', () => {
    const { color } = derive(hexes('#2557D6', '#7A00CC'));
    const [, , visited] = color.families ?? [];
    const apart = Math.abs(describeColor(visited?.anchor ?? '').h - describeColor('#7A00CC').h);
    expect(Math.min(apart, 360 - apart)).toBeGreaterThanOrEqual(18 - 1e-6);
  });

  it('is unused for a color with a hue when the accent and the meaning of its hue are taken', () => {
    expect(rolesOf(hexes('#2557D6', '#F2A33A', '#1F9D8B', '#F28C28'))).toEqual(['primary', 'accent', 'unused', 'unused']);
    expect(rolesOf([BLUE, { hex: '#1A2A44', name: 'ink' }])).toEqual(['primary', 'no-hue']);
  });

  it('is no-hue for a color without a hue, and primary alone for one key color', () => {
    expect(rolesOf(hexes('#2557D6', '#808080', '#000000', '#FFFFFF'))).toEqual(['primary', 'no-hue', 'no-hue', 'no-hue']);
    expect(rolesOf([BLUE])).toEqual(['primary']);
  });
});

describe('deriveExplicit from one key color', () => {
  const result = derive([BLUE]);

  it('makes the seven families and a neutral, in the order of the template, from the one key color', () => {
    expect(names(result)).toEqual(['blue', 'red', 'purple', 'green', 'yellow', 'violet', 'cyan', 'slate']);
    expect(result.color.families?.map((family) => family.anchor)).toEqual([
      '#2557D6',
      '#B9473E',
      '#984FA6',
      '#05893E',
      '#E6C13B',
      '#703FCA',
      '#007E9A',
      undefined,
    ]);
    expect(result.color.neutral).toEqual({ name: 'slate', tint: 'low', hueFrom: 'blue' });
  });

  it('describes the key color as an anchor and each made color as a functional color', () => {
    expect(result.color.brand?.[0]).toEqual({
      name: 'blue',
      hex: '#2557D6',
      description: 'Blue, key color 1 of the brand, the anchor of the primary ramp.',
    });
    expect(result.color.brand?.[1]?.description).toBe('Functional red, generated for the error role because no key color serves it.');
    expect(result.color.brand?.[5]?.description).toBe(
      'Functional violet, generated for the accent role by the analogous harmony because no key color serves it.',
    );
  });

  it('reports every family, then the neutral, and names the key color as the one that the brand states', () => {
    expect(result.report).toEqual([
      'Color of primary: seed 1 (#2557D6), in the blue zone.',
      'Color of error: red, functional color #B9473E at hue 28, chroma 0.150, because no other key color lies in the red zone.',
      'Color of visited: purple, functional color #984FA6 at hue 321, chroma 0.150, because no other key color lies in the purple zone.',
      'Color of success: green, functional color #05893E at hue 150, chroma 0.150, because no other key color lies in the green zone.',
      'Color of warning: yellow, functional color #E6C13B at hue 93, chroma 0.150, because no other key color lies in the yellow zone.',
      'Color of accent: violet, a color derived from the primary by the analogous harmony, at hue 294, #703FCA.',
      'Color of info: cyan, functional color #007E9A at hue 220, chroma 0.150, because no other key color lies in the cyan zone.',
      'Neutral: slate, tint low, hue from the primary.',
    ]);
    expect(result.stated).toEqual(['blue']);
  });
});

it('numbers the key colors that have the same name', () => {
  const result = derive([{ hex: '#2557D6' }, { hex: '#3B6FE0' }, { hex: '#1D4FB8' }, { hex: '#4A7BE8' }]);
  expect(result.color.brand?.slice(0, 4).map((color) => color.name)).toEqual(['blue', 'azure', 'blue2', 'blue3']);
});

const SEVERAL_KEYS = [{ hex: '#E8E060', name: 'lemon' }, { hex: '#AA2222' }, { hex: '#222222', name: 'ink' }, { hex: '#7E6BD0' }];
const several = derive(SEVERAL_KEYS, {
  fit: 'snap',
  harmony: 'triadic',
  neutral: { hue: 'warm', tint: 'medium' },
  roles: { error: 'seed:2', accent: 'seed:4' },
});

describe('deriveExplicit with several key colors', () => {
  it('gives a key color named in the roles its role, and leaves a color with no hue as a brand color only', () => {
    expect(names(several)).toEqual(['lemon', 'red', 'purple', 'green', 'amber', 'indigo', 'cyan', 'stone']);
    expect(several.color.brand?.[2]).toEqual({
      name: 'ink',
      hex: '#222222',
      description: 'Ink, key color 3 of the brand, kept as a brand color without a ramp.',
    });
    expect(several.color.roles).toEqual({});
    expect(several.stated).toEqual(['lemon', 'red', 'ink', 'indigo']);
  });

  it('snaps a key color that cannot do its job to a grade of its ramp, keeps the source under official, and reports each', () => {
    expect(several.color.brand?.[0]).toEqual({
      name: 'lemon',
      hex: '#635F21',
      description: 'Lemon, key color 1 of the brand, the anchor of the primary ramp. Moved to ramp grade 60 of its own ramp.',
    });
    expect(several.color.official).toEqual([
      {
        name: 'lemon',
        hex: '#E8E060',
        description: 'Source value of lemon from the brand input, kept as a record. The brand color is moved to ramp grade 60.',
      },
      {
        name: 'indigo',
        hex: '#7E6BD0',
        description: 'Source value of indigo from the brand input, kept as a record. The brand color is moved to ramp grade 50.',
      },
    ]);
    expect(several.report.slice(0, 2)).toEqual([
      'Key color 1 (#E8E060) cannot do its job: 1.38:1 on white and 1.22:1 on the lightest neutral, needs 4.5:1 on both. It snapped to ramp grade 60, #635F21, an OKLab distance of 0.418. The source value is kept under color.brand.official.',
      'Key color 4 (#7E6BD0) cannot do its job: 4.28:1 with white or the dark neutral, needs 4.5:1. It snapped to ramp grade 50, #7A66CB, an OKLab distance of 0.016. The source value is kept under color.brand.official.',
    ]);
  });

  it('snaps to the ramp in the style that the config chose', () => {
    const muted = derive(SEVERAL_KEYS, { fit: 'snap', ramp: { chroma: 'muted', hueDrift: 'none' } });
    expect(muted.color.brand?.[0]?.hex).toBe(colorRamp('#E8E060', { chroma: 'muted', hueDrift: 'none' })[60]);
    expect(muted.color.brand?.[0]?.hex).not.toBe(several.color.brand?.[0]?.hex);
  });

  it('moves a made color away from the primary that lies in its zone, and reports the collision', () => {
    expect(several.report).toContain(
      'Collision to review: the primary (#E8E060) lies in the yellow zone, which the warning family uses. The warning family is amber, a functional color at hue 88, 18 degrees from the primary.',
    );
  });

  it('tints the neutral from a warm hue, and says where the hue came from', () => {
    expect(several.color.neutral).toEqual({ name: 'stone', tint: 'medium', hueHex: '#765E44', hueFrom: 'lemon' });
    expect(several.report.at(-1)).toBe('Neutral: stone, tint medium, hue from warm.');
  });
});

describe('deriveExplicit key colors that serve roles by their zone', () => {
  it('gives a key color after the second in the green zone to success and one in the red zone to the error, takes the middle of the two chromas for the made colors, and names each key color by its zone when its own name is taken', () => {
    const result = derive([
      { hex: '#2557D6', name: 'tone' },
      { hex: '#808080', name: 'gray' },
      { hex: '#2E8B4A', name: 'tone' },
      { hex: '#C0392B', name: 'tone' },
    ]);
    expect(names(result).slice(0, 4)).toEqual(['tone', 'red', 'purple', 'green']);
    expect(result.report.filter((line) => line.startsWith('Color of ')).slice(0, 4)).toEqual([
      'Color of primary: seed 1 (#2557D6), in the blue zone.',
      'Color of error: seed 4 (#C0392B), in the red zone.',
      'Color of visited: purple, functional color #994EA7 at hue 321, chroma 0.153, because no other key color lies in the purple zone.',
      'Color of success: seed 3 (#2E8B4A), in the green zone.',
    ]);
  });
});

describe('deriveExplicit key colors that cannot do their job when the fit is keep', () => {
  it('keeps a key color that cannot do its job when the fit is keep, and says so', () => {
    const result = derive([
      { hex: '#2557D6', name: 'tone' },
      { hex: '#2E8B4A', name: 'tone' },
    ]);
    expect(result.report[0]).toBe(
      'Key color 2 (#2E8B4A) cannot do its job: 4.28:1 with white or the dark neutral, needs 4.5:1. It is kept. The token pipeline substitutes a ramp grade where the color is used as text.',
    );
    expect(result.color.brand?.[1]?.hex).toBe('#2E8B4A');
  });

  it('takes the accent from a key color in a zone that no role uses', () => {
    const result = derive([BLUE, { hex: '#E07B1F', name: 'ember' }]);
    expect(result.report).toContain('Color of accent: seed 2 (#E07B1F), in the orange zone.');
    expect(result.report).toContain(
      'Color of error: red, functional color #BC433B at hue 28, chroma 0.157, because no other key color lies in the red zone.',
    );
    expect(result.stated).toEqual(['blue', 'ember']);
  });

  it.each([
    [
      'purple',
      '#7A3FB0',
      'Color of visited: pink, functional color #BD376B at hue 1, chroma 0.174, because no other key color lies in the pink zone.',
    ],
    [
      'indigo',
      '#4D41A9',
      'Color of visited: pink, functional color #B83F6C at hue 1, chroma 0.160, because no other key color lies in the pink zone.',
    ],
  ])('puts the visited color in the pink zone when the primary lies in the %s zone', (_zone, hex, line) => {
    expect(derive([{ hex, name: 'grape' }]).report).toContain(line);
  });

  it('names a key color with a number when its name and the names of its zone are all taken, and keeps every key color as one that the brand states', () => {
    const result = derive([
      { hex: '#2557D6', name: 'blue' },
      { hex: '#2A5AD9', name: 'blue' },
      { hex: '#2B5BDA', name: 'blue' },
    ]);
    expect(result.color.brand?.slice(0, 3).map((entry) => entry.name)).toEqual(['blue', 'azure', 'blue2']);
    expect(result.stated).toEqual(['blue', 'azure', 'blue2']);
  });
});

describe('deriveExplicit collisions of a made color with key colors', () => {
  it('does not make a key color the color of errors in a zone it shares with a color closer than 18 degrees: errors get a color of their own, and the key color is the accent', () => {
    const result = derive([
      { hex: '#B03020', name: 'rust' },
      { hex: '#C04030', name: 'brick' },
    ]);
    expect(result.color.families?.[1]).toEqual({ name: 'crimson', anchor: '#BE3B57' });
    expect(result.color.brand?.[1]).toEqual({
      name: 'brick',
      hex: '#C04030',
      description: 'Brick, key color 2 of the brand, the anchor of the accent ramp.',
    });
    expect(result.keyUses).toEqual(['primary', 'accent']);
  });

  it('moves a made color away from every key color that lies in its zone, and reports each', () => {
    const result = derive(
      [
        { hex: '#B03020', name: 'rust' },
        { hex: '#2ABC70', name: 'leaf' },
      ],
      { roles: { info: 'seed:2' } },
    );
    expect(result.report).toContain(
      'Collision to review: the primary (#B03020) lies in the red zone, which the error family uses. The error family is crimson, a functional color at hue 13, 18 degrees from the primary.',
    );
    expect(result.report).toContain(
      'Collision to review: the info (#2ABC70) lies in the green zone, so the success family was moved to emerald, a functional color at hue 137, 18 degrees from the info.',
    );
  });

  it('moves a made color away from the primary and a named key color together, when both lie in its zone', () => {
    const result = derive(
      [
        { hex: '#B03020', name: 'rust' },
        { hex: '#C04030', name: 'brick' },
      ],
      { roles: { warning: 'seed:2' } },
    );
    expect(result.color.families?.[1]).toEqual({ name: 'crimson', anchor: '#BE3B57' });
    expect(result.report.filter((line) => line.startsWith('Collision'))).toEqual([
      'Collision to review: the primary (#B03020) and the warning (#C04030) lie in the red zone, so the error family was moved to crimson, a functional color at hue 12, 18 degrees from the primary and 18 degrees from the warning.',
    ]);
  });
});

describe('deriveExplicit official colors', () => {
  it('keeps the official colors of the section in the explicit form', () => {
    const official = [{ name: 'legacy', hex: '#112233' }];
    expect(run(withSeeds({ from: 'keys', keys: [BLUE] }, { official })).color.official).toEqual(official);
  });
});

describe('deriveExplicit harmony of the made accent', () => {
  it('names a second color as asked for only when the config names a harmony', () => {
    expect(derive([BLUE]).asked).toEqual([]);
    expect(derive([BLUE], { harmony: 'complementary' }).asked).toEqual(['amber']);
  });

  it('turns to the side that the config names', () => {
    const hexOf = (side: string): string | undefined => derive([BLUE], { harmony: 'triadic', harmonySide: side }).color.brand?.[5]?.hex;
    expect(hexOf('clockwise')).toBe(harmonyColor(BLUE.hex, 'triadic'));
    expect(hexOf('counterclockwise')).toBe(harmonyColor(BLUE.hex, 'triadic', 'counterclockwise'));
  });

  it('turns the other way in the analogous harmony when the first way lands in a zone that a role uses', () => {
    const plum = '#65389F';
    const line = derive([{ hex: plum, name: 'plum' }]).report.find((one) => one.startsWith('Color of accent: '));
    expect(line).toContain(`blue, a color derived from the primary by the analogous harmony`);
    expect(line).toContain(harmonyColor(plum, 'analogous', 'counterclockwise'));
  });
});

describe('deriveExplicit made accent of a primary with no hue to anchor a family', () => {
  it('has the chroma of the other made colors and not the near gray of the primary', () => {
    const line = derive([{ hex: '#F2F2E6', name: 'cream' }]).report.find((one) => one.startsWith('Color of accent: ')) ?? '';
    const accent = /#[0-9A-F]{6}/.exec(line)?.[0] ?? '#FFFFFF';
    expect(contrast(accent, '#FFFFFF')).toBeGreaterThanOrEqual(4.5);
  });
});

describe('deriveExplicit neutral', () => {
  it('takes the name and the hue that the config gives, from a hex or from a family', () => {
    const byHex = derive([BLUE], { neutral: { name: 'ash', hueHex: '#AA5500' } });
    expect(byHex.color.neutral).toEqual({ name: 'ash', tint: 'low', hueHex: '#AA5500', hueFrom: 'blue' });
    expect(byHex.color.families?.at(-1)).toEqual({ name: 'ash' });
    expect(byHex.report).toContain('Neutral: ash, tint low, hue from #AA5500.');
    expect(derive([BLUE], { neutral: { hueFrom: 'red' } }).color.neutral).toMatchObject({ name: 'stone', hueHex: '#B9473E' });
  });

  it('stops at a family that is not there, and names those that are', () => {
    expect(() => derive([BLUE], { neutral: { hueFrom: 'teal' } })).toThrow('config.color.neutral.hueFrom: expected one of the families: blue, red, ');
  });

  it.each([
    ['no tint', { hex: '#2557D6' }, { neutral: { tint: 'none' } }, 'gray', 'Neutral: gray, tint none.'],
    ['a cool hue', { hex: '#C06020' }, { neutral: { hue: 'cool' } }, 'slate', 'Neutral: slate, tint low, hue from cool.'],
    ['the hue of a warm primary', { hex: '#C06020' }, {}, 'stone', 'Neutral: stone, tint low, hue from the primary.'],
  ])('with %s is named %s and says so in the report', (_what, key, extra, name, line) => {
    const result = derive([key], extra);
    expect(result.color.neutral?.name).toBe(name);
    expect(result.report.at(-1)).toBe(line);
  });
});

describe('deriveExplicit fit', () => {
  it('refuses a key color that cannot do its job when the fit is strict, and names it', () => {
    expect(() => derive([{ hex: '#C06020' }], { fit: 'strict' })).toThrow(
      'config.color.fit: strict: 1 key color cannot do the job: seed 1 (#C06020) as the primary: 4.26:1 on white and 3.76:1 on the lightest neutral, needs 4.5:1 on both',
    );
  });

  it('accepts key colors that can do their job when the fit is strict, and reports no fit line', () => {
    expect(derive([{ hex: '#1F3F99' }], { fit: 'strict' }).report[0]).toBe('Color of primary: seed 1 (#1F3F99), in the blue zone.');
  });
});

// A color section whose seeds are given as they are, to reach what the config definition would refuse.
const withSeeds = (seeds: Config['color']['seeds'], extra: Partial<Config['color']> = {}): Config['color'] => ({
  ...section([BLUE]),
  seeds,
  ...extra,
});
const run = (color: Config['color'], context = {}) => deriveExplicit(color, context, registry);

describe('deriveExplicit refuses a color section it cannot derive from', () => {
  it.each([
    [
      'both forms',
      { ...section([BLUE]), brand: [{ name: 'blue', hex: '#2557D6' }] },
      'config.color.seeds: the config has both the derived form (seeds) and the explicit form (brand, families). Use one',
    ],
    [
      'a key of the explicit form',
      { ...section([BLUE]), officialCell: 'hex' as const },
      'config.color.officialCell: this key is not part of the derived form',
    ],
    ['no seeds', withSeeds(undefined), 'config.color.seeds: expected a mapping with from and keys'],
    ['seeds with no keys', withSeeds({ from: 'keys' }), 'config.color.seeds.keys: expected 1 to 8 key colors'],
    [
      'a key color that is not a hex color',
      withSeeds({ from: 'keys', keys: [{ hex: 'blue' }] }),
      'config.color.seeds.keys[0].hex: expected a 6-digit hex color, got "blue"',
    ],
    [
      'a role that names a key color that is not there',
      withSeeds({ from: 'keys', keys: [{ hex: '#2557D6' }] }, { roles: { error: 'seed:3' } }),
      'config.color.roles.error: seed:3 is not a key color: expected seed:1 to seed:1',
    ],
    [
      'a role that names a seed that is no number',
      withSeeds({ from: 'keys', keys: [{ hex: '#2557D6' }] }, { roles: { error: 'seed:x' } }),
      'config.color.roles.error: seed:x is not a key color: expected seed:1 to seed:1',
    ],
    [
      'the primary named for a role',
      withSeeds({ from: 'keys', keys: [{ hex: '#2557D6', name: 'main' }] }, { roles: { accent: 'main' } }),
      'config.color.roles.accent: main is the primary key color, which cannot also be the accent',
    ],
    [
      'a key color with no hue named for a role',
      withSeeds({ from: 'keys', keys: [{ hex: '#2557D6' }, { hex: '#808080', name: 'mist' }] }, { roles: { accent: 'mist' } }),
      'config.color.roles.accent: mist has no hue to anchor a family (chroma below 0.04, or named ink)',
    ],
    [
      'one key color named for two roles',
      withSeeds({ from: 'keys', keys: [{ hex: '#2557D6' }, { hex: '#C0392B' }] }, { roles: { accent: 'seed:2', error: 'seed:2' } }),
      'config.color.roles.error: seed:2 is already the accent color',
    ],
  ])('with %s', (_what, color, message) => {
    expect(() => run(color)).toThrow(message);
  });
});

const logo = () => [{ hex: '#2D6A4F', share: 1 }];

describe('deriveExplicit key colors read from a logo', () => {
  const fromLogo = withSeeds({ from: 'logo', logo: 'mark.svg' });

  it('reads the colors of the logo that the section names, and reports them', () => {
    const reads: string[] = [];
    const result = run(fromLogo, { colorsOfLogo: (reference: string) => (reads.push(reference), logo()) });
    expect(reads).toEqual(['mark.svg']);
    expect(result.report[0]).toBe('Key colors read from the logo mark.svg, strongest first: 1. #2D6A4F (100.0 percent).');
    expect(result.color.brand?.[0]?.hex).toBe('#2D6A4F');
  });

  it.each([
    ['no logo file', withSeeds({ from: 'logo' }), { colorsOfLogo: logo }, 'config.color.seeds.logo: name the file of the logo, an SVG or a PNG'],
    ['no reader', fromLogo, {}, 'config.color.seeds.logo: the logo cannot be read because no reader was given'],
    [
      'a file that is no picture',
      fromLogo,
      { colorsOfLogo: () => seedsFromLogo(Buffer.from('text')) },
      'config.color.seeds.logo: mark.svg: Logo colors need an SVG',
    ],
  ])('is refused with %s', (_what, color, context, message) => {
    expect(() => run(color, context)).toThrow(message);
  });
});

describe('deriveExplicit roles that stay in the color section', () => {
  it('keeps a role that names a family, drops the roles that name a key color, and ignores a name no key color has', () => {
    const color = withSeeds(
      { from: 'keys', keys: [{ hex: '#2557D6' }, { hex: '#C0392B', name: 'brick' }] },
      { roles: { error: 'brick', success: 'family-name' } },
    );
    expect(run(color).color.roles).toEqual({ success: 'family-name' });
  });
});

type Explicit = NonNullable<Parameters<typeof fillFamilies>[0]>;
const explicit = (families: NonNullable<Explicit['families']>, brand: NonNullable<Explicit['brand']> = []): Explicit => ({ brand, families });
const given = explicit(
  [
    { name: 'main', anchor: '#2557D6' },
    { name: 'danger' },
    { name: 'seen', anchor: '#984FA6' },
    { name: 'good', anchor: 'nothex' },
    { name: 'caution', anchor: '#E6C13B' },
    { name: 'extra' },
  ],
  [{ name: 'danger', hex: '#B9473E' }],
);

describe('fillFamilies', () => {
  it.each([
    ['not of the explicit form', {}],
    ['one whose first family has no color', explicit([{ name: 'main' }, { name: 'danger' }])],
    [
      'one that has a color for every family',
      explicit([
        { name: 'main', anchor: '#2557D6' },
        { name: 'danger', anchor: '#B9473E' },
      ]),
    ],
  ])('gives back a section that is %s as it is, with no report', (_what, color) => {
    expect(fillFamilies(color, registry)).toEqual({ color, report: [] });
    expect(fillFamilies(color, registry).color).toBe(color);
  });

  it('gives each family with no color an anchor and a brand color of its name, and a line of the report', () => {
    const filled = fillFamilies(given, registry);
    expect(filled.report).toEqual([
      'Color of success: good, a functional color at hue 150, in the green zone, #05893E, because the config gives no brand color and no anchor for it.',
      'Color of accent: extra, made from the first family by the analogous harmony, at hue 294, #703FCA, because the config gives no brand color and no anchor for it.',
    ]);
    expect(filled.color).toEqual({
      brand: [
        { name: 'danger', hex: '#B9473E' },
        {
          name: 'good',
          hex: '#05893E',
          description: 'Functional good, generated for the success role because the config gives no brand color and no anchor for it.',
        },
        {
          name: 'extra',
          hex: '#703FCA',
          description:
            'Functional extra, generated for the accent role by the analogous harmony because the config gives no brand color and no anchor for it.',
        },
      ],
      families: [
        { name: 'main', anchor: '#2557D6' },
        { name: 'danger' },
        { name: 'seen', anchor: '#984FA6' },
        { name: 'good', anchor: '#05893E' },
        { name: 'caution', anchor: '#E6C13B' },
        { name: 'extra', anchor: '#703FCA' },
      ],
    });
  });
});

describe('fillFamilies of a role that has a color in its zone', () => {
  it('makes a color for a role away from the colors that the config gives in the zone of that role', () => {
    const filled = fillFamilies({ brand: [], families: [{ name: 'main', anchor: '#B03020' }, { name: 'danger' }] }, registry);
    expect(filled.report).toEqual([
      'Color of error: danger, a functional color at hue 13, in the red zone, #BE3B56, because the config gives no brand color and no anchor for it.',
    ]);
  });

  it('takes visited links from the pink zone when the primary is purple, so the two stay apart', () => {
    const roles = [{ name: 'main', anchor: '#7B3FA0' }, { name: 'danger' }, { name: 'seen' }];
    const filled = fillFamilies({ brand: [], families: roles }, registry);
    expect(filled.report.find((line) => line.includes('seen'))).toContain('in the pink zone');
  });

  it('makes a color for a role beside a gray primary, which has no hue', () => {
    const filled = fillFamilies({ brand: [], families: [{ name: 'main', anchor: '#808080' }, { name: 'danger' }] }, registry);
    expect(filled.report).toHaveLength(1);
    expect(filled.report[0]).toMatch(/^Color of error: danger, a functional color at hue \d+, in the red zone, #[0-9A-F]{6},/);
  });

  it('darkens a made color until white text reaches 4.5:1 on it, as a vivid green does at mid lightness', () => {
    const families = [
      { name: 'blue', anchor: '#0051E3' },
      { name: 'red', anchor: '#F00012' },
      { name: 'purple', anchor: '#952EE2' },
      { name: 'green' },
      { name: 'yellow', anchor: '#F2CB00' },
      { name: 'mint', anchor: '#00DF9A' },
      { name: 'cyan', anchor: '#009FC1' },
      { name: 'slate' },
    ];
    const filled = fillFamilies({ brand: [], families }, registry);
    expect(filled.report[0]).toContain('a functional color at hue 144, in the green zone, #008318');
    expect(contrast('#008318', '#FFFFFF')).toBeGreaterThanOrEqual(4.5);
  });

  it('leaves the section it was given as it was', () => {
    const before = structuredClone(given);
    fillFamilies(given, registry);
    expect(given).toEqual(before);
  });
});

describe('deriveExplicit refuses more than one key color that cannot do its job when the fit is strict', () => {
  it('lists each, the first as the primary and the others as text carriers', () => {
    expect(() => derive([{ hex: '#C06020' }, { hex: '#7E6BD0' }], { fit: 'strict' })).toThrow(
      'config.color.fit: strict: 2 key colors cannot do the job: seed 1 (#C06020) as the primary: 4.26:1 on white and 3.76:1 on the lightest neutral, needs 4.5:1 on both; seed 2 (#7E6BD0) as a text carrier: 4.28:1 with white or the dark neutral, needs 4.5:1',
    );
  });
});

describe('deriveExplicit ink', () => {
  it('passes the ink of the section on to the explicit form', () => {
    expect(run(withSeeds({ from: 'keys', keys: [BLUE] }, { ink: '#101820' })).color.ink).toBe('#101820');
  });
});

describe('a registry whose file of hue zones lacks a zone that a role needs', () => {
  const lacking = {
    ...registry,
    json: (relative: string) =>
      relative === 'hue-zones.json' ? { note: 'a file', zones: [{ name: 'blue', alt: 'azure', from: 0, to: 360 }] } : registry.json(relative),
  };

  it('is refused by deriveExplicit with a message that names the zone', () => {
    expect(() => deriveExplicit(section([BLUE]), {}, lacking)).toThrow('The file of the hue zones has no zone for zone purple');
  });

  it('is refused by fillFamilies with a message that names the zone', () => {
    expect(() => fillFamilies({ brand: [], families: [{ name: 'main', anchor: '#2557D6' }, { name: 'danger' }] }, lacking)).toThrow(
      'The file of the hue zones has no zone for zone red',
    );
  });
});
