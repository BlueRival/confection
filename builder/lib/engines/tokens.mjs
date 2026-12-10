// Reads token files held in memory: flattens them and resolves aliases, with no build tool.
import { parseTokenTree } from '../../boundaries/token-tree.ts';

const ALIAS = /^\{([^}]+)\}$/;
export const isAlias = (v) => typeof v === 'string' && ALIAS.test(v);
export const aliasTarget = (v) => ALIAS.exec(v)[1];

// Returns Map of 'group.role.state' to its token object.
export function flatten(root) {
  const map = new Map();
  const walk = (node, parts) => {
    for (const [key, val] of Object.entries(node)) {
      if (key.startsWith('$')) continue;
      if (val && typeof val === 'object' && '$value' in val) map.set([...parts, key].join('.'), val);
      else if (val && typeof val === 'object') walk(val, [...parts, key]);
    }
  };
  walk(root, []);
  return map;
}

// Token files that apply to one mode: everything except the other mode's files.
export function loadMode(files, mode) {
  const other = mode === 'light' ? 'dark' : 'light';
  const map = new Map();
  for (const [path, text] of files) {
    if (!path.endsWith('.tokens.json') || path.endsWith(`.${other}.tokens.json`)) continue;
    for (const [k, v] of flatten(parseTokenTree(text, path))) map.set(k, v);
  }
  return map;
}

function resolveValue(value, map, trail = []) {
  if (!isAlias(value)) return value;
  const target = aliasTarget(value);
  if (trail.includes(target)) throw new Error(`Alias cycle: ${[...trail, target].join(' -> ')}`);
  const t = map.get(target);
  if (!t) throw new Error(`Alias target not found: ${target}`);
  return resolveValue(t.$value, map, [...trail, target]);
}

export function resolveColor(path, map) {
  const t = map.get(path);
  if (!t) throw new Error(`Token not found: ${path}`);
  const v = resolveValue(t.$value, map);
  if (!v || typeof v !== 'object' || !v.hex) throw new Error(`Token is not a color: ${path}`);
  return v;
}

export function setPath(root, path, value) {
  const parts = path.split('.');
  let node = root;
  for (const p of parts.slice(0, -1)) node = node[p] ??= {};
  node[parts.at(-1)] = value;
}
