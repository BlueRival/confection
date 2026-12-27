import { describe, expect, it } from 'vitest';
import { parseTokenTree } from '../../boundaries/token-tree.ts';
import { parseConfig } from '../../config/parse-config.ts';
import { STOCK_FOLDER, stockFileName } from '../../pipeline/stock-folder.ts';
import { parseTokenRoles } from '../../pipeline/token-roles.ts';
import { normalizeConfig } from './config.ts';
import type { NormalizedConfig } from './config.ts';
import type { Writable } from './json.ts';
import { cssStack, fontData, fontFile, renamePrefix, typeFile, untestedReport, weightReport } from './fonts.ts';
import { registryOf } from './registry.ts';
import type { Registry } from './registry.ts';
import type { JsonValue } from '../../pipeline/schemas.ts';

const registry = registryOf(STOCK_FOLDER);
const roles = parseTokenRoles(registry.text('token-roles.json'));
const FAMILIES = [
  { name: 'blue' },
  { name: 'red', anchor: '#B9473E' },
  { name: 'purple', anchor: '#984FA6' },
  { name: 'green', anchor: '#05893E' },
  { name: 'yellow', anchor: '#E6C13B' },
  { name: 'pink', anchor: '#D2557F' },
  { name: 'cyan', anchor: '#007E9A' },
  { name: 'slate' },
];
const NEUTRAL = { name: 'slate', hueFrom: 'blue', tint: 'low' } as const;
const DEFAULT_TYPE = { headings: { category: 'sans-humanist' }, body: { category: 'sans-humanist' }, plain: { category: 'mono' } };
const make = (type: Record<string, JsonValue>, extra: Record<string, JsonValue> = {}): NormalizedConfig =>
  normalizeConfig(
    parseConfig({
      color: { brand: [{ name: 'blue', hex: '#2557d6' }], families: FAMILIES, neutral: NEUTRAL },
      signature: { band: { style: 'gradient', stops: ['#112233', '#445566'] } },
      type,
      ...extra,
    }),
    { templatePrefix: 'tp', prefix: 'zz' },
    registry,
  );
const named = (headings: string, body: string, plain: string) =>
  make({ headings: { family: headings }, body: { family: body }, plain: { family: plain } });
/** The config with the weights of the text role replaced. */
const withTextWeights = (cfg: NormalizedConfig, weights: readonly number[]): NormalizedConfig => ({
  ...cfg,
  type: { ...cfg.type, text: { ...cfg.type.text, weights } },
});
/** The stock registry, with the text of some stock files replaced. */
const registryWith = (files: Record<string, string>): Registry => {
  const text = (relative: string): string => files[relative] ?? registry.text(relative);
  return { ...registry, text, tokens: (relative) => parseTokenTree(text(relative), stockFileName(relative)) };
};
const TYPE_FILE = 'tokens/semantic/type.tokens.json';
const FONT_FILE = 'tokens/primitive/font.tokens.json';
const withWeightValue = (from: number, to: number) =>
  registryWith({ [FONT_FILE]: registry.text(FONT_FILE).replace(`"$value": ${from}`, `"$value": ${to}`) });
const typeTokens = (fontFamily: string, fontWeight: string) =>
  JSON.stringify({
    type: {
      a: {
        $type: 'typography',
        $value: {
          fontFamily,
          fontWeight,
          fontSize: '{font.size.1100}',
          letterSpacing: '{font.letter-spacing.tight}',
          lineHeight: '{font.line-height.tight}',
        },
      },
    },
  });
const reportOf = (cfg: NormalizedConfig, reg: Registry) => weightReport(cfg, reg, roles);
const sizeKeysOf = (text: string) => [...text.matchAll(/^ {6}"(\d+)": \{/gm)].map((m) => m[1]);

describe('cssStack', () => {
  it('quotes family names and leaves generic and system keywords bare', () => {
    expect(cssStack(['Inter', 'system-ui', '-apple-system', 'ui-monospace', 'sans-serif', 'Segoe UI'])).toBe(
      '"Inter", system-ui, -apple-system, ui-monospace, sans-serif, "Segoe UI"',
    );
  });
});

describe('fontData', () => {
  it('gives each role its family, category, fallback, stack and font folder', () => {
    expect(fontData(named('Cardo', 'Inter', 'Fira Code'))).toEqual({
      display: {
        family: 'Cardo',
        category: 'serif-oldstyle',
        fallback: ['Iowan Old Style', 'Palatino Linotype', 'Georgia', 'serif'],
        stack: '"Cardo", "Iowan Old Style", "Palatino Linotype", "Georgia", serif',
        folder: 'cardo',
      },
      text: {
        family: 'Inter',
        category: 'sans-grotesque',
        fallback: ['Segoe UI', 'Roboto', 'Helvetica Neue', 'system-ui', 'sans-serif'],
        stack: '"Inter", "Segoe UI", "Roboto", "Helvetica Neue", system-ui, sans-serif',
        folder: 'inter',
      },
      mono: {
        family: 'Fira Code',
        category: 'mono',
        fallback: ['Cascadia Mono', 'Consolas', 'SF Mono', 'monospace'],
        stack: '"Fira Code", "Cascadia Mono", "Consolas", "SF Mono", monospace',
        folder: 'fira-code',
      },
    });
  });

  it('gives a system font no folder and a stack of its fallback list alone', () => {
    const data = fontData(named('Inter', 'System UI', 'System Mono'));
    expect(data['text']).toEqual({
      family: 'System UI',
      category: 'sans-grotesque',
      fallback: ['system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'sans-serif'],
      stack: 'system-ui, -apple-system, "Segoe UI", "Roboto", "Helvetica Neue", sans-serif',
    });
    expect(data['mono']).toEqual({
      family: 'System Mono',
      category: 'mono',
      fallback: ['ui-monospace', 'SF Mono', 'Menlo', 'Consolas', 'monospace'],
      stack: 'ui-monospace, "SF Mono", "Menlo", "Consolas", monospace',
    });
  });
});

describe('fontFile', () => {
  const file = JSON.parse(fontFile(named('Cardo', 'System UI', 'Fira Code'), registry));

  it('writes the family stacks of the three roles with a description of each', () => {
    expect(file.font.family).toEqual({
      display: {
        $type: 'fontFamily',
        $value: ['Cardo', 'Iowan Old Style', 'Palatino Linotype', 'Georgia', 'serif'],
        $description: 'Serif font stack, for display type and headlines.',
      },
      text: {
        $type: 'fontFamily',
        $value: ['system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'sans-serif'],
        $description: 'Sans serif font stack, for body text, labels, and interface text.',
      },
      mono: {
        $type: 'fontFamily',
        $value: ['Fira Code', 'Cascadia Mono', 'Consolas', 'SF Mono', 'monospace'],
        $description: 'Monospace font stack, for code and fixed-width data.',
      },
    });
  });

  it('adds the drawing style of the icons of the text family', () => {
    expect(file.icon['stroke-width']).toEqual({
      $type: 'dimension',
      $value: { value: 2, unit: 'px' },
      $description: 'Line thickness of every icon, at the standard icon size.',
    });
  });
});

describe('fontFile, for the order of the size steps', () => {
  it('puts the steps 050 and 075 first by default, with their values unchanged', () => {
    const text = fontFile(make(DEFAULT_TYPE), registry);
    expect(sizeKeysOf(text)).toEqual(['050', '075', '100', '200', '300', '400', '500', '600', '700', '800', '900', '1000', '1100']);
    expect(JSON.parse(text).font.size['075']).toEqual(
      JSON.parse(fontFile(make(DEFAULT_TYPE, { compat: { fontSizeOrder: 'trailing' } }), registry)).font.size['075'],
    );
  });

  it('keeps the steps 050 and 075 after 1100, as stored, when the size order is trailing', () => {
    const text = fontFile(make(DEFAULT_TYPE, { compat: { fontSizeOrder: 'trailing' } }), registry);
    expect(sizeKeysOf(text)).toEqual(['100', '200', '300', '400', '500', '600', '700', '800', '900', '1000', '1100', '050', '075']);
  });

  it('rejects a stored font file without a font group, naming the file', () => {
    const broken: Registry = { ...registry, copy: () => ({ other: 1 }) };
    expect(() => fontFile(make(DEFAULT_TYPE), broken)).toThrow(/^tokens\/primitive\/font\.tokens\.json: /);
  });
});

describe('renamePrefix', () => {
  const tree = { tp: { unit: [{ tp: 1 }, 'x', null], map: new Map<string, Writable>([['tp', { tp: 2 }]]) }, other: 'tp' };

  it('renames the keys of objects at every depth and keeps keys of maps and values', () => {
    expect(renamePrefix(tree, 'zz', 'tp')).toEqual({ zz: { unit: [{ zz: 1 }, 'x', null], map: new Map([['tp', { zz: 2 }]]) }, other: 'tp' });
  });

  it('returns a new tree and leaves the one it was given as it was', () => {
    renamePrefix(tree, 'zz', 'tp');
    expect(tree).toEqual({ tp: { unit: [{ tp: 1 }, 'x', null], map: new Map([['tp', { tp: 2 }]]) }, other: 'tp' });
  });

  it('returns a leaf as it is', () => {
    expect(renamePrefix('tp', 'zz', 'tp')).toBe('tp');
  });
});

describe('typeFile', () => {
  it('replaces the template prefix of a group in the semantic type file with the prefix of the system', () => {
    const cfg = { ...make(DEFAULT_TYPE), templatePrefix: 'display' };
    const text = typeFile(cfg, registry);
    expect(text).toBe(registry.text(TYPE_FILE).replaceAll('"display": {', '"zz": {'));
    expect(text.startsWith('{\n  "type": {\n    "zz": {')).toBe(true);
  });
});

describe('untestedReport', () => {
  it('gives no line when every family has a full test run', () => {
    expect(untestedReport(named('Cardo', 'Inter', 'Fira Code'))).toEqual([]);
  });

  it('names each untested family once, with the roles that use it', () => {
    expect(untestedReport(named('System UI', 'System UI', 'System Mono'))).toEqual([
      'Untested fonts in use: System UI (display, text), System Mono (mono). No full test run has been made with them.',
    ]);
  });
});

describe('weightReport', () => {
  it('gives no line when every family has every weight the type tokens use', () => {
    expect(reportOf(named('Inter', 'Inter', 'Fira Code'), registry)).toEqual([]);
  });

  it('names a missing weight, the tokens that use it, and the weight a browser renders', () => {
    expect(reportOf(named('Cardo', 'Inter', 'Fira Code'), registry)).toEqual([
      'Cardo (display) has no weight 600, which type.headline.lg, type.headline.md, type.headline.sm use. Browsers render weight 700.',
    ]);
  });

  it('shortens the list of tokens to three and says others use it too', () => {
    expect(reportOf(named('Inter', 'Cardo', 'Fira Code'), registry)).toEqual([
      'Cardo (text) has no weight 600, which type.title.lg, type.title.md, type.title.sm and others use. Browsers render weight 700.',
    ]);
  });

  it('renders the next lower weight when none is higher than a bold request', () => {
    const lines = reportOf(withTextWeights(named('Inter', 'Inter', 'Fira Code'), [400, 500]), registry);
    expect(lines.map((l) => l.replace(/, which .* use\./, ' ...'))).toEqual([
      'Inter (text) has no weight 600 ... Browsers render weight 500.',
      'Inter (text) has no weight 700 ... Browsers render weight 500.',
    ]);
  });
});

describe('weightReport, for the weights a browser picks', () => {
  const cfg = named('Inter', 'Inter', 'Fira Code');
  const shown = (reg: Registry, weights: readonly number[]) =>
    reportOf(withTextWeights(cfg, weights), reg).flatMap((l) =>
      [...l.matchAll(/^Inter \(text\) has no weight (\d+),.* render weight (\w+)\.$/g)].map((m) => [m[1], m[2]]),
    );

  it('picks the nearest lighter weight for a weight below 400, else the first one', () => {
    expect(shown(withWeightValue(400, 300), [100, 600, 700])).toEqual([['300', '100']]);
    expect(shown(withWeightValue(400, 300), [600, 700])).toEqual([['300', '600']]);
  });

  it('picks the next heavier weight up to 500 for a weight from 400 to 500, else the lighter, else the heavier', () => {
    expect(shown(withWeightValue(400, 450), [500, 600, 700])).toEqual([['450', '500']]);
    expect(shown(withWeightValue(400, 500), [400, 600, 700])).toEqual([['500', '400']]);
    expect(shown(withWeightValue(400, 500), [600, 700])).toEqual([['500', '600']]);
  });
});

const reportFor = (group: Record<string, JsonValue>) =>
  reportOf(withTextWeights(named('Inter', 'Inter', 'Fira Code'), [500]), registryWith({ [TYPE_FILE]: JSON.stringify({ type: group }) }));

const typography = (fontWeight: string) => ({
  $type: 'typography',
  $value: {
    fontFamily: '{font.family.text}',
    fontWeight,
    fontSize: '{font.size.1100}',
    letterSpacing: '{font.letter-spacing.tight}',
    lineHeight: '{font.line-height.tight}',
  },
});

describe('weightReport, for the tokens of a type file', () => {
  it('lists the missing weights from the lightest to the heaviest, whatever the order of the tokens', () => {
    expect(reportFor({ a: typography('{font.weight.bold}'), b: typography('{font.weight.regular}') })).toEqual([
      'Inter (text) has no weight 400, which type.b use. Browsers render weight 500.',
      'Inter (text) has no weight 700, which type.a use. Browsers render weight 500.',
    ]);
  });

  it('says others use a weight only when more than three tokens use it', () => {
    const four = {
      a: typography('{font.weight.bold}'),
      b: typography('{font.weight.bold}'),
      c: typography('{font.weight.bold}'),
      d: typography('{font.weight.bold}'),
    };
    expect(reportFor(four)).toEqual(['Inter (text) has no weight 700, which type.a, type.b, type.c and others use. Browsers render weight 500.']);
  });

  it('skips tokens that are not typography', () => {
    expect(reportFor({ a: { $type: 'string', $value: 'x' }, b: typography('{font.weight.bold}') })).toEqual([
      'Inter (text) has no weight 700, which type.b use. Browsers render weight 500.',
    ]);
  });
});

describe('weightReport, for a stored type file that is not right', () => {
  const cfg = named('Inter', 'Inter', 'Fira Code');
  const failure = (files: Record<string, string>) => () => reportOf(cfg, registryWith(files));

  it('rejects a type file without a type group', () => {
    expect(failure({ [TYPE_FILE]: '{"other": {"$type": "string", "$value": "x"}}' })).toThrow('The type token file has no type group');
  });

  it('rejects a type token file whose type is a token', () => {
    expect(failure({ [TYPE_FILE]: '{"type": {"$type": "string", "$value": "x"}}' })).toThrow('The type token file has no type group');
  });
});

describe('weightReport, for a type token that is not right', () => {
  const cfg = named('Inter', 'Inter', 'Fira Code');
  const failure = (files: Record<string, string>) => () => reportOf(cfg, registryWith(files));

  it('rejects a typography token that is not an object with a family and a weight', () => {
    expect(failure({ [TYPE_FILE]: JSON.stringify({ type: { a: { $type: 'typography', $value: '{font.family.text}' } } }) })).toThrow(
      'type.a is no typography token',
    );
  });

  it('rejects a family that is not an alias to a role', () => {
    expect(failure({ [TYPE_FILE]: typeTokens('Inter', '{font.weight.bold}') })).toThrow(
      'A font token does not name its family or weight as an alias',
    );
  });

  it('rejects a weight that is not an alias to a weight token', () => {
    expect(failure({ [TYPE_FILE]: typeTokens('{font.family.text}', '700') })).toThrow('A font token does not name its family or weight as an alias');
  });

  it('rejects a weight alias that names no weight', () => {
    expect(failure({ [TYPE_FILE]: typeTokens('{font.family.text}', '{font.weight.heavy}') })).toThrow(
      'type.a has a font family or weight that is unknown',
    );
  });

  it('rejects a family alias that names no role', () => {
    expect(failure({ [TYPE_FILE]: typeTokens('{font.family.serif}', '{font.weight.bold}') })).toThrow(
      'type.a has a font family or weight that is unknown',
    );
  });
});
