// Writes the font token file and the font data, and finds font weights a family does not have.
import { z } from 'zod';
import { toJson } from './json.ts';
import type { Writable } from './json.ts';
import { slugOf } from '../font-faces.ts';
import { flatten, tokenEntries } from './tokens.ts';
import { tokenOf } from '../../pipeline/token-roles.ts';
import { iconStyleOf, iconStyleTokens } from '../../config/icon-styles.ts';
import { iconSetsOf } from './icon-sets.ts';
import { isToken } from '../../boundaries/token-tree.ts';
import { parsed } from '../../pipeline/schemas.ts';
import type { TokenRoles } from '../../pipeline/token-roles.ts';
import type { NormalizedConfig } from './config.ts';
import type { Registry } from './registry.ts';

type Role = (typeof ROLES)[number];
type Font = NormalizedConfig['type'][Role];

/** The stored font file, as far as the engines read it: its font group, with the family stacks and the size steps. */
type FontFile = { font: { family: Writable; size: Record<string, Writable> } };
const fontFileSchema = z.custom<FontFile>(
  (value) =>
    typeof value === 'object' && value !== null && 'font' in value && typeof value.font === 'object' && value.font !== null && 'size' in value.font,
  'expected the font file',
);

const ROLES = ['display', 'text', 'mono'] as const;
// Keywords that CSS font-family text must not quote. -apple-system and ui-monospace are system font keywords.
const GENERIC = new Set(['serif', 'sans-serif', 'monospace', 'system-ui', 'cursive', 'fantasy', '-apple-system', 'ui-monospace']);

// The CSS font-family text of a stack. Generic names stay bare, every other name is quoted.
export function cssStack(list: readonly string[]): string {
  return list.map((f) => (GENERIC.has(f) ? f : `"${f}"`)).join(', ');
}

// A system entry is no family name a browser knows, so its stack is the fallback list alone.
function stackOf(font: Font): string[] {
  return font.system ? [...font.fallback] : [font.family, ...font.fallback];
}

function stackDescription(role: Role, font: Font, registry: NormalizedConfig['type']['registry']): string {
  const word = registry.categoryWords[font.category];
  return `${word} font stack, for ${registry.roleUse[role]}.`;
}

// Replaces the family stacks and, when asked, the order of the size steps in the stored font file.
// The stored file keeps the trailing order, where the steps 050 and 075 follow 1100.
/** The text of the font token file: the family stacks of the three roles, the size order, and the icon style, with the prefix of the system in place of the template's. */
export function fontFile(cfg: NormalizedConfig, registry: Registry): string {
  // The file that is made here is a copy of the stored one with its parts replaced.
  const file = parsed(fontFileSchema, registry.copy('tokens/primitive/font.tokens.json'), 'tokens/primitive/font.tokens.json');
  const family: Record<string, Writable> = {};
  for (const role of ROLES) {
    const font = cfg.type[role];
    family[role] = { $type: 'fontFamily', $value: stackOf(font), $description: stackDescription(role, font, cfg.type.registry) };
  }
  file.font.family = family;
  // The drawing style of the icons is a primitive of the type file, because the icons follow the typeface (config/icon-styles.ts).
  const sets = iconSetsOf(registry);
  Object.assign(file, iconStyleTokens(iconStyleOf(cfg.type.iconStyle, sets), sets));
  if (cfg.compat.fontSizeOrder === 'ascending') {
    const sizes = file.font.size;
    Object.assign(file.font, {
      size: new Map<string, Writable>([
        ['050', sizes['050']],
        ['075', sizes['075']],
        ...Object.entries(sizes).filter(([k]) => k !== '050' && k !== '075'),
      ]),
    });
  }
  return toJson(renamePrefix(file, cfg.prefix, cfg.templatePrefix));
}

// A container of the tree gets an empty copy of its own kind; a leaf is its own copy.
function emptyCopy(node: Writable): Writable {
  if (node instanceof Map) {
    return new Map();
  }
  if (Array.isArray(node)) {
    return [];
  }
  return node !== null && typeof node === 'object' ? {} : node;
}

// The children of a node as [key, child] pairs, in order. An item of a list has no key.
function entriesOf(node: Writable): [string | null, Writable][] {
  if (node instanceof Map) {
    return [...node];
  }
  if (Array.isArray(node)) {
    return node.map((child): [null, Writable] => [null, child]);
  }
  return node !== null && typeof node === 'object' ? Object.entries(node) : [];
}

function adopt(to: Writable, key: string | null, child: Writable): void {
  if (to instanceof Map) {
    to.set(key, child);
  } else if (Array.isArray(to)) {
    to.push(child);
  } else if (typeof to === 'object' && to !== null) {
    Reflect.set(to, String(key), child);
  }
}

// The extension key that holds a token's CSS unit carries the brand prefix: a key of an object that is the template's prefix is the system's. The tree is copied with
// a loop over an explicit stack, not by recursion: each pair is a node of the source and the empty copy that gets its children. A key of a Map is kept as it is.
export function renamePrefix<Tree extends Writable>(root: Tree, prefix: string, templatePrefix: string): Tree;
export function renamePrefix(root: Writable, prefix: string, templatePrefix: string): Writable {
  const rename = (key: string | null): string | null => (key === templatePrefix ? prefix : key);
  const copy = emptyCopy(root);
  const stack: [Writable, Writable][] = [[root, copy]];
  for (let pair = stack.pop(); pair !== undefined; pair = stack.pop()) {
    const [from, to] = pair;
    for (const [key, child] of entriesOf(from)) {
      const made = emptyCopy(child);
      adopt(to, from instanceof Map ? key : rename(key), made);
      if (made !== child) {
        stack.push([child, made]);
      }
    }
  }
  return copy;
}

/** The text of the semantic type token file, with the prefix of the system in place of the template's. */
export function typeFile(cfg: NormalizedConfig, registry: Registry): string {
  return registry.text('tokens/semantic/type.tokens.json').replaceAll(`"${cfg.templatePrefix}": {`, `"${cfg.prefix}": {`);
}

// A role whose family has font files names the folder of them. A system font has no file, so its role has no folder.
export function fontData(
  cfg: NormalizedConfig,
): Record<string, { family: string; category: string; fallback: string[]; stack: string; folder?: string }> {
  const data: ReturnType<typeof fontData> = {};
  for (const role of ROLES) {
    const font = cfg.type[role];
    data[role] = {
      family: font.family,
      category: font.category,
      fallback: [...font.fallback],
      stack: cssStack(stackOf(font)),
      ...(font.system ? {} : { folder: slugOf(font.family) }),
    };
  }
  return data;
}

// The weight a browser renders when the family has no face for the requested one (CSS font matching).
function renderedWeight(wanted: number, available: readonly number[]): number | undefined {
  const sorted = [...available].toSorted((a, b) => a - b);
  if (wanted > 500) {
    return sorted.find((w) => w >= wanted) ?? sorted.filter((w) => w < wanted).at(-1);
  }
  if (wanted < 400) {
    return sorted.filter((w) => w <= wanted).at(-1) ?? sorted[0];
  }
  return sorted.find((w) => w >= wanted && w <= 500) ?? sorted.filter((w) => w < wanted).at(-1) ?? sorted.find((w) => w > 500);
}

// The first group of a match. A text that does not match is a fault of the stored type file.
function captured(match: RegExpExecArray | null): string {
  const group = match?.[1];
  if (group === undefined) {
    throw new TypeError('A font token does not name its family or weight as an alias');
  }
  return group;
}

// Weights each role asks for, read from the stored semantic type tokens. `weightPrefix` is the start of the weight tokens, from the token roles of the template.
function weightsByRole(registry: Registry, weightPrefix: string): Record<string, Map<number, string[]>> {
  const types = registry.tokens('tokens/semantic/type.tokens.json')['type'];
  const weights = flatten(registry.tokens('tokens/primitive/font.tokens.json'));
  const weightAlias = new RegExp(`^\\{${weightPrefix.replaceAll('.', '\\.')}\\.(\\w+)\\}$`);
  const used: Record<string, Map<number, string[]>> = Object.fromEntries(ROLES.map((r) => [r, new Map<number, string[]>()]));
  if (types === undefined || isToken(types)) {
    throw new TypeError('The type token file has no type group');
  }
  for (const [path, val] of tokenEntries(types, ['type'])) {
    if (val.$type !== 'typography') {
      continue;
    }
    const name = path.join('.');
    const typography = val.$value;
    if (typeof typography !== 'object' || !('fontFamily' in typography) || !('fontWeight' in typography)) {
      throw new TypeError(`${name} is no typography token`);
    }
    const role = captured(/^\{font\.family\.(\w+)\}$/.exec(typography.fontFamily));
    const weight = weights.get(`${weightPrefix}.${captured(weightAlias.exec(typography.fontWeight))}`)?.$value;
    const bucket = used[role];
    if (typeof weight !== 'number' || bucket === undefined) {
      throw new TypeError(`${name} has a font family or weight that is unknown`);
    }
    bucket.set(weight, [...(bucket.get(weight) ?? []), name]);
  }
  return used;
}

/** A line for each weight that a role asks for and its family does not have. The weights are those of the registry's type files. */
export function weightReport(cfg: NormalizedConfig, registry: Registry, roles: TokenRoles): string[] {
  const used = weightsByRole(registry, tokenOf(roles, 'engines.font-weight'));
  const lines: string[] = [];
  for (const role of ROLES) {
    const font = cfg.type[role];
    for (const [weight, tokens] of [...(used[role] ?? [])].toSorted((a, b) => a[0] - b[0])) {
      if (font.weights.includes(weight)) {
        continue;
      }
      const shown = renderedWeight(weight, font.weights);
      lines.push(
        `${font.family} (${role}) has no weight ${weight}, which ${tokens.slice(0, 3).join(', ')}${tokens.length > 3 ? ' and others' : ''} use. Browsers render weight ${shown}.`,
      );
    }
  }
  return lines;
}

// One line naming every untested family the config uses, or no line.
/** One line that names every family in use that has no full test run, or no line. */
export function untestedReport(cfg: NormalizedConfig): string[] {
  const used = new Map<string, string[]>();
  for (const role of ROLES) {
    const font = cfg.type[role];
    if (font.tested !== true) {
      used.set(font.family, [...(used.get(font.family) ?? []), role]);
    }
  }
  if (used.size === 0) {
    return [];
  }
  const list = [...used].map(([family, roles]) => `${family} (${roles.join(', ')})`).join(', ');
  return [`Untested fonts in use: ${list}. No full test run has been made with them.`];
}
