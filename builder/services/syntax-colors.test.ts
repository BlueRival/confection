import { describe, expect, it } from 'vitest';
import { CODE_COLOR_CHOICES_FILE, SYNTAX_KINDS, codeColorChoicesSchema, parseCodeColorChoices } from '../boundaries/code-color-choices.ts';
import { parseConfig } from '../config/parse-config.ts';
import { buildRamps, rampsFile } from '../lib/engines/color-ramps.tokens.ts';
import { normalizeConfig } from '../lib/engines/config.ts';
import { registryOf } from '../lib/engines/registry.ts';
import { flatten } from '../lib/engines/tokens.ts';
import { BuilderError } from '../pipeline/builder-error.ts';
import { STOCK_FOLDER } from '../pipeline/stock-folder.ts';
import { contrast } from './color.ts';
import { syntaxColors, syntaxPaletteOf } from './syntax-colors.ts';
import type { SyntaxPalette } from './syntax-colors.ts';

const registry = registryOf(STOCK_FOLDER);
const choices = parseCodeColorChoices(registry.text(CODE_COLOR_CHOICES_FILE));
const FAMILIES = [
  { name: 'blue' }, { name: 'red', anchor: '#B9473E' }, { name: 'purple', anchor: '#984FA6' }, { name: 'green', anchor: '#05893E' },
  { name: 'yellow', anchor: '#E6C13B' }, { name: 'pink', anchor: '#D2557F' }, { name: 'cyan', anchor: '#007E9A' }, { name: 'slate' },
];
const cfg = normalizeConfig(
  parseConfig({ color: { brand: [{ name: 'blue', hex: '#2557d6' }], families: FAMILIES, neutral: { name: 'slate', hueFrom: 'blue', tint: 'low' } }, signature: { band: { style: 'none' } } }),
  { templatePrefix: 'tp', prefix: 'zz' },
  registry,
);
/** The hex of every ramp step of the real stock palette, by token path. */
const tokens: Readonly<Record<string, string>> = Object.fromEntries(
  [...flatten(rampsFile(cfg, buildRamps(cfg), registry))].flatMap(([path, token]) => (typeof token.$value === 'object' && 'hex' in token.$value ? [[path, token.$value.hex]] : [])),
);
const palette = syntaxPaletteOf(tokens, { primary: 'blue', neutral: 'slate' });
const WHITE = '#FFFFFF';
const DARK = '#101217';
const hexOf = (token: { readonly family: string; readonly step: string }): string => tokens[`color.${token.family}.${token.step}`] ?? '';
const familyNamed = (name: string) => palette.families.find((family) => family.name === name) ?? { name, steps: [] };
/** The real palette with only these colored families (and the neutral one). */
const only = (...names: readonly string[]): SyntaxPalette => ({ ...palette, families: palette.families.filter((f) => f.name === 'slate' || names.includes(f.name)) });
/** A neutral family of these grays, by step, with the given colored families after it. */
const grays = (steps: Readonly<Record<string, string>>, name = 'gray'): SyntaxPalette => ({
  families: [{ name, steps: Object.entries(steps).map(([step, hex]) => ({ step, hex })) }],
  neutral: name,
  primary: 'none',
});
const SCALE = { '5': '#F5F5F5', '50': '#767676', '55': '#666666', '60': '#555555', '70': '#333333' };
const STRONG = { '5': '#F5F5F5', '60': '#555555', '70': '#333333', '80': '#111111' };

describe('syntaxPaletteOf', () => {
  it('groups the ramp steps of the tokens by family, in the order of the tokens, and keeps the roles', () => {
    const found = syntaxPaletteOf({ 'color.blue.5': '#EBF1FF', 'color.red.5': '#FFEDEB', 'color.blue.10': '#D8E5FF' }, { primary: 'blue', neutral: 'red' });
    expect(found).toEqual({
      families: [
        { name: 'blue', steps: [{ step: '5', hex: '#EBF1FF' }, { step: '10', hex: '#D8E5FF' }] },
        { name: 'red', steps: [{ step: '5', hex: '#FFEDEB' }] },
      ],
      neutral: 'red',
      primary: 'blue',
    });
  });

  it('leaves out the tokens that are not a step of a ramp', () => {
    const found = syntaxPaletteOf({ 'color.white': '#FFFFFF', 'color.brand.blue': '#2557D6', 'color.chart.categorical.1': '#112233', 'color.Blue.5': '#000000', 'color.blue.x': '#000000', 'color.blue.5x': '#000000', 'xcolor.blue.5': '#000000', 'space.1': '#000000' }, { primary: 'blue', neutral: 'blue' });
    expect(found.families).toEqual([]);
  });
});

describe('syntaxColors on the stock palette', () => {
  it('gives each kind of the dark surface the step that the choices lead to', () => {
    expect(syntaxColors(palette, DARK, choices)).toEqual({
      comment: { family: 'slate', step: '40' },
      keyword: { family: 'blue', step: '40' },
      string: { family: 'green', step: '40' },
      number: { family: 'pink', step: '40' },
      tag: { family: 'blue', step: '20' },
      attribute: { family: 'red', step: '40' },
      property: { family: 'purple', step: '40' },
      function: { family: 'yellow', step: '20' },
      punctuation: { family: 'slate', step: '30' },
    });
  });

  it('gives each hue kind of the light surface the step that the choices lead to', () => {
    const light = syntaxColors(palette, WHITE, choices);
    expect(Object.entries(light).filter(([kind]) => kind !== 'punctuation')).toEqual([
      ['comment', { family: 'slate', step: '50' }],
      ['keyword', { family: 'blue', step: '60' }],
      ['string', { family: 'green', step: '50' }],
      ['number', { family: 'pink', step: '50' }],
      ['tag', { family: 'blue', step: '80' }],
      ['attribute', { family: 'red', step: '50' }],
      ['property', { family: 'purple', step: '50' }],
      ['function', { family: 'yellow', step: '50' }],
    ]);
  });

});

describe('syntaxColors on the stock palette, for its rules', () => {
  it.each([['light', WHITE], ['dark', DARK]])('reaches %s contrast of 4.5 to 1 for every kind and 7 to 1 for the punctuation', (_theme, surface) => {
    const result = syntaxColors(palette, surface, choices);
    const ratios = SYNTAX_KINDS.map((kind) => contrast(hexOf(result[kind]), surface) >= (kind === 'punctuation' ? 7 : 4.5));
    expect(ratios).toEqual(SYNTAX_KINDS.map(() => true));
  });

  it('lists the kinds in the order of the kinds of code', () => {
    expect(Object.keys(syntaxColors(palette, DARK, choices))).toEqual([...SYNTAX_KINDS]);
  });

});

describe('syntaxColors on the stock palette, for the primary family', () => {
  it('gives the same colors for the same palette and surface', () => {
    expect(syntaxColors(palette, DARK, choices)).toEqual(syntaxColors(palette, DARK, choices));
  });

  it('takes the kinds of the primary from the family that the palette names as primary', () => {
    const red = syntaxColors({ ...palette, primary: 'red' }, DARK, choices);
    expect([red.keyword.family, red.tag.family]).toEqual(['red', 'red']);
  });

  it('takes the first colored family as primary when the palette names none that exists', () => {
    expect(syntaxColors({ ...palette, primary: 'nowhere' }, DARK, choices)).toEqual(syntaxColors(palette, DARK, choices));
  });
});

describe('syntaxColors with fewer families than kinds', () => {
  it('lets a family serve two kinds and gives them steps apart in lightness', () => {
    const result = syntaxColors(only('blue', 'red'), DARK, choices);
    expect(result).toEqual({
      comment: { family: 'slate', step: '40' },
      keyword: { family: 'blue', step: '40' },
      string: { family: 'blue', step: '20' },
      number: { family: 'red', step: '40' },
      tag: { family: 'blue', step: '5' },
      attribute: { family: 'red', step: '20' },
      property: { family: 'red', step: '5' },
      function: { family: 'red', step: '40' },
      punctuation: { family: 'slate', step: '30' },
    });
  });

});

describe('syntaxColors with as many other families as kinds that take another family', () => {
  it('gives each of those kinds a family of its own', () => {
    const result = syntaxColors(only('blue', 'red', 'purple', 'green', 'yellow', 'pink'), DARK, choices);
    expect(Object.entries(result).map(([kind, token]) => `${kind}:${token.family}.${token.step}`)).toEqual([
      'comment:slate.40', 'keyword:blue.40', 'string:green.40', 'number:pink.40', 'tag:blue.20', 'attribute:red.40', 'property:purple.40', 'function:yellow.20', 'punctuation:slate.30',
    ]);
  });
});

describe('syntaxColors with a colored family that has no color', () => {
  it('hands the family out like any other, to the kind that takes the most distant hue', () => {
    const ash = { name: 'ash', steps: [{ step: '40', hex: '#8B8E94' }, { step: '20', hex: '#C3C5C9' }] };
    const result = syntaxColors({ ...only('blue', 'green'), families: [...only('blue', 'green').families, ash] }, DARK, choices);
    expect(Object.entries(result).map(([kind, token]) => `${kind}:${token.family}.${token.step}`)).toEqual([
      'comment:slate.40', 'keyword:blue.40', 'string:ash.40', 'number:green.40', 'tag:blue.20', 'attribute:green.20', 'property:green.10', 'function:green.40', 'punctuation:slate.30',
    ]);
  });
});

describe('syntaxColors with families that give few colors', () => {
  it('gives two kinds of a family with one readable step that one color', () => {
    const [blue] = familyNamed('blue').steps.filter((one) => one.step === '40');
    const result = syntaxColors({ ...only(), families: [...only().families, { name: 'blue', steps: blue === undefined ? [] : [blue] }] }, DARK, choices);
    expect(new Set(SYNTAX_KINDS.filter((kind) => kind !== 'comment' && kind !== 'punctuation').map((kind) => `${result[kind].family}.${result[kind].step}`))).toEqual(new Set(['blue.40']));
  });

  it('gives every hue kind the most readable neutral step when no colored family is readable', () => {
    const pale = { name: 'pale', steps: [{ step: '5', hex: '#F5F5F5' }, { step: '10', hex: '#EEEEEE' }] };
    const result = syntaxColors({ ...grays(SCALE), families: [...grays(SCALE).families, pale] }, WHITE, { ...choices, plainStep: '70' });
    expect(result).toEqual({
      comment: { family: 'gray', step: '50' }, keyword: { family: 'gray', step: '70' }, string: { family: 'gray', step: '70' }, number: { family: 'gray', step: '70' }, tag: { family: 'gray', step: '70' },
      attribute: { family: 'gray', step: '70' }, property: { family: 'gray', step: '70' }, function: { family: 'gray', step: '70' }, punctuation: { family: 'gray', step: '60' },
    });
  });

  it('treats a colored family with no hue as hue 0 and still gives it the kinds', () => {
    const neutral = grays(SCALE);
    const ash = { name: 'ash', steps: [{ step: '50', hex: '#767676' }, { step: '70', hex: '#333333' }] };
    const result = syntaxColors({ ...neutral, families: [...neutral.families, ash], primary: 'ash' }, WHITE, { ...choices, plainStep: '70' });
    expect(Object.fromEntries(Object.entries(result).map(([kind, token]) => [kind, `${token.family}.${token.step}`]))).toEqual({
      comment: 'gray.50', keyword: 'ash.50', string: 'ash.70', number: 'ash.50', tag: 'ash.50', attribute: 'ash.50', property: 'ash.50', function: 'ash.50', punctuation: 'gray.60',
    });
  });
});

describe('syntaxColors of the neutral kinds', () => {
  const on = (palette_: SyntaxPalette, plainStep: string) => syntaxColors(palette_, WHITE, { ...choices, plainStep });
  const neutralOf = (result: ReturnType<typeof syntaxColors>) => [result.comment.step, result.punctuation.step];

  it('gives the comment the step with the least contrast that is readable and the punctuation one between it and the plain text', () => {
    expect(neutralOf(on(grays(SCALE), '70'))).toEqual(['50', '60']);
  });

  it('gives the punctuation the least step that reaches its contrast when none lies between the comment and the plain text', () => {
    expect(neutralOf(on(grays(SCALE), '50'))).toEqual(['50', '60']);
  });

  it('gives the punctuation a step above the comment when the comment already reaches the contrast of the punctuation', () => {
    expect(neutralOf(on(grays(STRONG), '80'))).toEqual(['60', '70']);
  });

  it('gives the punctuation the comment when the comment reaches its contrast and no step lies between it and the plain text', () => {
    expect(neutralOf(on(grays(STRONG), '70'))).toEqual(['60', '60']);
  });

  it('gives the punctuation the strongest step when no step reaches its contrast', () => {
    expect(neutralOf(on(grays({ '5': '#F5F5F5', '50': '#767676' }), '5'))).toEqual(['50', '50']);
  });

  it('gives the comment the strongest step when no step is readable', () => {
    expect(neutralOf(on(grays({ '5': '#F5F5F5', '30': '#BBBBBB' }), '5'))).toEqual(['30', '30']);
  });

  it('takes the strongest step as the plain text when the family has no step of that name', () => {
    expect(neutralOf(on(grays(SCALE), '99'))).toEqual(['50', '60']);
  });
});

describe('syntaxColors of a palette without a usable neutral family', () => {
  it('fails, naming the family, when the palette has no family of that name', () => {
    expect(() => syntaxColors({ ...palette, neutral: 'nowhere' }, WHITE, choices)).toThrow(new BuilderError('The palette has no neutral family named nowhere.'));
  });

  it('fails, naming the family, when the neutral family has no steps', () => {
    expect(() => syntaxColors({ ...palette, families: [{ name: 'slate', steps: [] }] }, WHITE, choices)).toThrow(new BuilderError('The neutral family slate has no steps.'));
  });
});

describe('syntaxColors with choices that give every hue kind to the primary', () => {
  it('gives every hue kind a step of the primary family', () => {
    const own = codeColorChoicesSchema.parse({ ...choices, primary: choices.order, others: [] });
    const result = syntaxColors(palette, DARK, own);
    expect(SYNTAX_KINDS.filter((kind) => kind !== 'comment' && kind !== 'punctuation').map((kind) => result[kind].family)).toEqual(Array(7).fill('blue'));
  });
});
