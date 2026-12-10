// Writes the font token file and the font data, and finds font weights a family does not have.
import { toJson } from './json.mjs';
import { slugOf } from '../font-faces.ts';
import { flatten } from './tokens.mjs';
import { tokenOf } from '../../pipeline/token-roles.ts';
import { iconStyleOf, iconStyleTokens } from '../../config/icon-styles.ts';
import { iconSetsOf } from './icon-sets.ts';

const ROLES = ['display', 'text', 'mono'];
// Keywords that CSS font-family text must not quote. -apple-system and ui-monospace are system font keywords.
const GENERIC = new Set(['serif', 'sans-serif', 'monospace', 'system-ui', 'cursive', 'fantasy', '-apple-system', 'ui-monospace']);

// The CSS font-family text of a stack. Generic names stay bare, every other name is quoted.
export function cssStack(list) {
  return list.map((f) => (GENERIC.has(f) ? f : `"${f}"`)).join(', ');
}

// A system entry is no family name a browser knows, so its stack is the fallback list alone.
function stackOf(font) {
  return font.system ? [...font.fallback] : [font.family, ...font.fallback];
}

function stackDescription(role, font, registry) {
  const word = registry.categoryWords[font.category];
  return `${word} font stack, for ${registry.roleUse[role]}.`;
}

// Replaces the family stacks and, when asked, the order of the size steps in the stored font file.
// The stored file keeps the trailing order, where the steps 050 and 075 follow 1100.
export function fontFile(cfg, registry) {
  // The file that is made here is a copy of the stored one with its parts replaced.
  const file = registry.copy('tokens/primitive/font.tokens.json');
  const family = {};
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
    file.font.size = new Map([['050', sizes['050']], ['075', sizes['075']], ...Object.entries(sizes).filter(([k]) => k !== '050' && k !== '075')]);
  }
  return toJson(renamePrefix(file, cfg.prefix, cfg.templatePrefix));
}

// A container of the tree gets an empty copy of its own kind; a leaf is its own copy.
function emptyCopy(node) {
  if (node instanceof Map) return new Map();
  if (Array.isArray(node)) return [];
  return node !== null && typeof node === 'object' ? {} : node;
}

// The children of a node as [key, child] pairs, in order. An item of a list has no key.
function entriesOf(node) {
  if (node instanceof Map) return [...node];
  if (Array.isArray(node)) return node.map((child) => [null, child]);
  return node !== null && typeof node === 'object' ? Object.entries(node) : [];
}

function adopt(to, key, child) {
  if (to instanceof Map) to.set(key, child);
  else if (Array.isArray(to)) to.push(child);
  else to[key] = child;
}

// The extension key that holds a token's CSS unit carries the brand prefix: a key of an object that is the template's prefix is the system's. The tree is copied with
// a loop over an explicit stack, not by recursion: each pair is a node of the source and the empty copy that gets its children. A key of a Map is kept as it is.
export function renamePrefix(root, prefix, templatePrefix) {
  const rename = (key) => (key === templatePrefix ? prefix : key);
  const copy = emptyCopy(root);
  const stack = [[root, copy]];
  for (let pair = stack.pop(); pair !== undefined; pair = stack.pop()) {
    const [from, to] = pair;
    for (const [key, child] of entriesOf(from)) {
      const made = emptyCopy(child);
      adopt(to, from instanceof Map ? key : rename(key), made);
      if (made !== child) stack.push([child, made]);
    }
  }
  return copy;
}

export function typeFile(cfg, registry) {
  return registry.text('tokens/semantic/type.tokens.json').replaceAll(`"${cfg.templatePrefix}": {`, `"${cfg.prefix}": {`);
}

// A role whose family has font files names the folder of them. A system font has no file, so its role has no folder.
export function fontData(cfg) {
  const data = {};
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
function renderedWeight(wanted, available) {
  const sorted = [...available].sort((a, b) => a - b);
  if (wanted > 500) return sorted.find((w) => w >= wanted) ?? sorted.filter((w) => w < wanted).at(-1);
  if (wanted < 400) return sorted.filter((w) => w <= wanted).at(-1) ?? sorted[0];
  return sorted.find((w) => w >= wanted && w <= 500) ?? sorted.filter((w) => w < wanted).at(-1) ?? sorted.find((w) => w > 500);
}

// Weights each role asks for, read from the stored semantic type tokens. `weightPrefix` is the start of the weight tokens, from the token roles of the template.
function weightsByRole(registry, weightPrefix) {
  const types = registry.tokens('tokens/semantic/type.tokens.json').type;
  const weights = flatten(registry.tokens('tokens/primitive/font.tokens.json'));
  const weightAlias = new RegExp(`^\\{${weightPrefix.replaceAll('.', '\\.')}\\.(\\w+)\\}$`);
  const used = Object.fromEntries(ROLES.map((r) => [r, new Map()]));
  const walk = (node, path) => {
    for (const [key, val] of Object.entries(node)) {
      if (val?.$type === 'typography') {
        const role = /^\{font\.family\.(\w+)\}$/.exec(val.$value.fontFamily)[1];
        const weight = weights.get(`${weightPrefix}.${weightAlias.exec(val.$value.fontWeight)[1]}`).$value;
        used[role].set(weight, [...(used[role].get(weight) ?? []), [...path, key].join('.')]);
      } else if (val && typeof val === 'object') walk(val, [...path, key]);
    }
  };
  walk(types, ['type']);
  return used;
}

export function weightReport(cfg, registry, roles) {
  const used = weightsByRole(registry, tokenOf(roles, 'engines.font-weight'));
  const lines = [];
  for (const role of ROLES) {
    const font = cfg.type[role];
    for (const [weight, tokens] of [...used[role]].sort((a, b) => a[0] - b[0])) {
      if (font.weights.includes(weight)) continue;
      const shown = renderedWeight(weight, font.weights);
      lines.push(`${font.family} (${role}) has no weight ${weight}, which ${tokens.slice(0, 3).join(', ')}${tokens.length > 3 ? ' and others' : ''} use. Browsers render weight ${shown}.`);
    }
  }
  return lines;
}

// One line naming every untested family the config uses, or no line.
export function untestedReport(cfg) {
  const used = new Map();
  for (const role of ROLES) {
    const font = cfg.type[role];
    if (font.tested !== true) used.set(font.family, [...(used.get(font.family) ?? []), role]);
  }
  if (used.size === 0) return [];
  const list = [...used].map(([family, roles]) => `${family} (${roles.join(', ')})`).join(', ');
  return [`Untested fonts in use: ${list}. No full test run has been made with them.`];
}
