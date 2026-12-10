// The data the template receives from the token engines.
import { loadMode, flatten, resolveColor, setPath } from './tokens.mjs';
import { fontData } from './fonts.mjs';
import { ROLES } from './config.ts';
import { iconSetsOf } from './icon-sets.ts';
import { tokenOf } from '../../pipeline/token-roles.ts';
import { iconSetDisplayName, iconSetOf, iconStyleOf, iconStyleWords } from '../../config/icon-styles.ts';

const cap = (s) => s[0].toUpperCase() + s.slice(1);

// Token paths in the data use the template's family names, so the template reads the same for every brand.
function templatePath(path, cfg) {
  const toTpl = new Map(cfg.families.map((f) => [f.name, f.tpl]));
  const seg = path.split('.');
  if (seg[0] === 'color' && toTpl.has(seg[1])) seg[1] = toTpl.get(seg[1]);
  if (seg[1] === 'dataviz' && seg[2] === 'sequential' && toTpl.has(seg[3])) seg[3] = toTpl.get(seg[3]);
  if (seg[1] === 'dataviz' && seg[2] === 'diverging') seg[3] = seg[3].split('-').map((n) => toTpl.get(n) ?? n).join('-');
  return seg.join('.');
}

function nestedHex(map, cfg, filter) {
  const out = {};
  for (const path of map.keys()) {
    if (filter(path)) setPath(out, templatePath(path, cfg), resolveColor(path, map).hex);
  }
  return out;
}

// The description of each token that has one, as a tree by token path, so a page of the template says what a token is for in the words of its token file, the words
// the token pages show.
function nestedNotes(map, cfg) {
  const out = {};
  for (const [path, token] of map) {
    if (typeof token.$description === 'string' && token.$description !== '') setPath(out, templatePath(path, cfg), token.$description);
  }
  return out;
}

// A brand color named like a renamed family also gets the template name, so the template finds it. A brand color
// that already has the template name keeps its own value.
function addTemplateBrandNames(hex, cfg) {
  const renamed = cfg.families.filter((f) => f.name !== f.tpl);
  for (const group of [hex.color.brand, hex.color.brand.official]) {
    if (!group) continue;
    for (const f of renamed) if (f.name in group && !(f.tpl in group)) group[f.tpl] = group[f.name];
  }
  return hex;
}

// Where a brand color may be replaced, which one the engines chose: a page then names the token that a role really has. `primary` is whether the brand has a color of the
// name of its first family, and `anchor` is the value that the ramp of that family follows. `text`, `fill`, and `warning` are whether the text and border of the brand, its
// surface, and the warning fills are a brand color of their family; when not, a grade of the ramp stands in (semantic-color.ts).
function brandColorFacts(cfg, semantic, roles) {
  const light = flatten(semantic.light);
  const isBrand = (path) => String(light.get(path)?.$value ?? '').startsWith('{color.brand.');
  const [first] = cfg.families;
  return { primary: first.brandHex !== undefined, anchor: (first.anchor ?? first.brandHex).replace('#', ''), text: isBrand(tokenOf(roles, 'engines.brand-text')), fill: isBrand(tokenOf(roles, 'engines.brand-fill')), warning: isBrand(tokenOf(roles, 'engines.brand-warning')) };
}

// The token of the dark canvas and of the shadow color, by its path in the names of the template, for the sentences that state them. The canvas is read from the dark
// semantic tokens. The shadow color is a value in the token files and not an alias, so its token is worked out the way the palette chooses the value (palette.mjs).
function namedTokens(cfg, semantic, roles) {
  const neutral = (grade) => templatePath(`color.${cfg.neutral.name}.${grade}`, cfg);
  const canvas = String(flatten(semantic.dark).get(tokenOf(roles, 'engines.dark-canvas'))?.$value ?? '');
  const ink = cfg.ink ? tokenOf(roles, 'engines.ink') : neutral(95);
  return { darkCanvas: templatePath(canvas.slice(1, -1), cfg), shadow: cfg.shape.shadowColor === 'ink' ? ink : neutral(90) };
}

function percentOf(count) {
  return count === 0 ? 0 : Number((100 / count).toFixed(4));
}

export function buildData(cfg, { files, palette, semantic, registry, tokenRoles }) {
  const sets = iconSetsOf(registry);
  const iconStyle = iconStyleOf(cfg.type.iconStyle, sets);
  const lightMap = loadMode(files, 'light');
  const darkMap = loadMode(files, 'dark');
  const semanticPaths = (tree) => new Set(flatten(tree).keys());
  const inLight = semanticPaths(semantic.light);
  const inDark = semanticPaths(semantic.dark);
  const fam = {};
  for (const role of ROLES) fam[role] = { name: cfg.roles[role], nameCap: cap(cfg.roles[role]) };
  const families = {};
  for (const f of cfg.families) if (f.name !== f.tpl) families[f.tpl] = f.name;
  const stops = cfg.band.stops.map((s) => s.hex);
  return {
    hex: addTemplateBrandNames(nestedHex(palette.primitives, cfg, () => true), cfg),
    hexLight: nestedHex(lightMap, cfg, (p) => inLight.has(p)),
    hexDark: nestedHex(darkMap, cfg, (p) => inDark.has(p)),
    tokenNote: nestedNotes(lightMap, cfg),
    fam,
    families,
    fonts: fontData(cfg),
    // The icon set, for the page that explains the icons: its id, its name as a reader sees it, and the values of its style.
    icons: { style: cfg.type.iconStyle, name: iconSetDisplayName(cfg.type.iconStyle), followsText: cfg.type.iconStyle === iconSetOf(cfg.type.text.category, sets), ...iconStyleWords(iconStyle, sets), lineCapValue: iconStyle.lineCap, lineJoinValue: iconStyle.lineJoin },
    band: { name: cfg.band.name, style: cfg.band.style, count: stops.length, stops, percent: percentOf(stops.length) },
    theme: { default: cfg.theme.default },
    // For the pages that list the action tokens: how primary actions are filled, and whether the accent action is
    // filled with the brand color of the accent family or with a ramp grade.
    brandColor: brandColorFacts(cfg, semantic, tokenRoles),
    named: namedTokens(cfg, semantic, tokenRoles),
    actions: { primary: cfg.roles.primaryAction, accent: cfg.roles.accentAction, accentBrand: String(flatten(semantic.light).get(tokenOf(tokenRoles, 'engines.accent-action'))?.$value ?? '').startsWith('{color.brand.') },
  };
}
