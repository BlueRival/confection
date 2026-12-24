// The data the template receives from the token engines.
import type { z } from 'zod';
import { loadMode, flatten, resolveColor, setPath } from './tokens.ts';
import { fontData } from './fonts.ts';
import { ROLES } from './config.ts';
import type { NormalizedConfig } from './config.ts';
import type { makePalette } from './palette.ts';
import type { buildSemanticColor } from './color.tokens.ts';
import type { Registry } from './registry.ts';
import type { Token, TokenTree } from '../../boundaries/token-tree.ts';
import type { TokenRoles } from '../../pipeline/token-roles.ts';
import { iconSetsOf } from './icon-sets.ts';
import { tokenOf } from '../../pipeline/token-roles.ts';
import { iconSetDisplayName, iconSetOf, iconStyleOf, iconStyleWords } from '../../config/icon-styles.ts';

/** A tree of hex colors (or of the words of tokens) by token path. */
type Tree = { [name: string]: string | Tree };
type Semantic = ReturnType<typeof buildSemanticColor>;

// The tokens of one theme of the semantic colors as a token tree: a group with no color is the empty tree.
const treeOf = ({ color }: Semantic['light']): TokenTree => (color === undefined ? {} : { color });

const cap = (s: string): string => (s[0] ?? '').toUpperCase() + s.slice(1);

// Token paths in the data use the template's family names, so the template reads the same for every brand.
function templatePath(path: string, cfg: NormalizedConfig): string {
  const toTpl = new Map(cfg.families.map((f) => [f.name, f.tpl]));
  const tpl = (name: string | undefined): string | undefined => (name === undefined ? undefined : toTpl.get(name));
  const seg = path.split('.');
  const second = tpl(seg[1]);
  if (seg[0] === 'color' && second !== undefined) {
    seg[1] = second;
  }
  const fourth = tpl(seg[3]);
  if (seg[1] === 'dataviz' && seg[2] === 'sequential' && fourth !== undefined) {
    seg[3] = fourth;
  }
  if (seg[1] === 'dataviz' && seg[2] === 'diverging') {
    seg[3] = (seg[3] ?? '')
      .split('-')
      .map((n) => toTpl.get(n) ?? n)
      .join('-');
  }
  return seg.join('.');
}

function nestedHex(map: ReadonlyMap<string, Token>, cfg: NormalizedConfig, filter: (path: string) => boolean): Tree {
  const out: Tree = {};
  for (const path of map.keys()) {
    if (filter(path)) {
      setPath(out, templatePath(path, cfg), resolveColor(path, map).hex);
    }
  }
  return out;
}

// The description of each token that has one, as a tree by token path, so a page of the template says what a token is for in the words of its token file, the words
// the token pages show.
function nestedNotes(map: ReadonlyMap<string, Token>, cfg: NormalizedConfig): Tree {
  const out: Tree = {};
  for (const [path, token] of map) {
    if (typeof token.$description === 'string' && token.$description !== '') {
      setPath(out, templatePath(path, cfg), token.$description);
    }
  }
  return out;
}

// A brand color named like a renamed family also gets the template name, so the template finds it. A brand color
// that already has the template name keeps its own value.
function groupIn(tree: Tree, name: string): Tree | undefined {
  const member = tree[name];
  return typeof member === 'object' ? member : undefined;
}

function addTemplateBrandNames(hex: Tree, cfg: NormalizedConfig): Tree {
  const renamed = cfg.families.filter((f) => f.name !== f.tpl);
  const brand = groupIn(groupIn(hex, 'color') ?? {}, 'brand');
  if (brand === undefined) {
    throw new TypeError('The primitive colors have no color.brand group');
  }
  for (const group of [brand, groupIn(brand, 'official')]) {
    if (!group) {
      continue;
    }
    for (const f of renamed) {
      const own = group[f.name];
      if (own !== undefined && !(f.tpl in group)) {
        group[f.tpl] = own;
      }
    }
  }
  return hex;
}

// The alias that the token at a path holds, or an empty text when it holds a value of its own or is not there.
function aliasAt(tokens: ReturnType<typeof flatten>, path: string): string {
  const value = tokens.get(path)?.$value;
  return typeof value === 'string' ? value : '';
}

// Where a brand color may be replaced, which one the engines chose: a page then names the token that a role really has. `primary` is whether the brand has a color of the
// name of its first family, and `anchor` is the value that the ramp of that family follows. `text`, `fill`, and `warning` are whether the text and border of the brand, its
// surface, and the warning fills are a brand color of their family; when not, a grade of the ramp stands in (color.tokens.ts).
function brandColorFacts(cfg: NormalizedConfig, semantic: Semantic, roles: TokenRoles) {
  const light = flatten(treeOf(semantic.light));
  const isBrand = (path: string): boolean => aliasAt(light, path).startsWith('{color.brand.');
  const [first] = cfg.families;
  if (first === undefined) {
    throw new TypeError('The config has no color family');
  }
  return {
    primary: first.brandHex !== undefined,
    anchor: (first.anchor ?? first.brandHex ?? '').replace('#', ''),
    text: isBrand(tokenOf(roles, 'engines.brand-text')),
    fill: isBrand(tokenOf(roles, 'engines.brand-fill')),
    warning: isBrand(tokenOf(roles, 'engines.brand-warning')),
  };
}

// The token of the dark canvas and of the shadow color, by its path in the names of the template, for the sentences that state them. The canvas is read from the dark
// semantic tokens. The shadow color is a value in the token files and not an alias, so its token is worked out the way the palette chooses the value (palette.mjs).
function namedTokens(cfg: NormalizedConfig, semantic: Semantic, roles: TokenRoles) {
  const neutral = (grade: number): string => templatePath(`color.${cfg.neutral.name}.${grade}`, cfg);
  const canvas = aliasAt(flatten(treeOf(semantic.dark)), tokenOf(roles, 'engines.dark-canvas'));
  const ink = cfg.ink ? tokenOf(roles, 'engines.ink') : neutral(95);
  return { darkCanvas: templatePath(canvas.slice(1, -1), cfg), shadow: cfg.shape.shadowColor === 'ink' ? ink : neutral(90) };
}

function percentOf(count: number): number {
  return count === 0 ? 0 : Number((100 / count).toFixed(4));
}

const semanticPaths = (tree: Parameters<typeof flatten>[0]): Set<string> => new Set(flatten(tree).keys());

/** The data that the template receives from the token engines: the colors, the families, the fonts, the icons, the band, the theme, and the actions. */
export function buildData(
  cfg: NormalizedConfig,
  {
    files,
    palette,
    semantic,
    registry,
    tokenRoles,
  }: {
    readonly files: ReadonlyMap<string, string>;
    readonly palette: ReturnType<typeof makePalette>;
    readonly semantic: Semantic;
    readonly registry: Registry;
    readonly tokenRoles: TokenRoles;
  },
): z.infer<ReturnType<typeof z.json>> {
  const sets = iconSetsOf(registry);
  const iconStyle = iconStyleOf(cfg.type.iconStyle, sets);
  const lightMap = loadMode(files, 'light');
  const darkMap = loadMode(files, 'dark');
  const inLight = semanticPaths(treeOf(semantic.light));
  const inDark = semanticPaths(treeOf(semantic.dark));
  const fam: Record<string, { name: string; nameCap: string }> = {};
  for (const role of ROLES) {
    fam[role] = { name: cfg.roles[role], nameCap: cap(cfg.roles[role]) };
  }
  const families: Record<string, string> = {};
  for (const f of cfg.families) {
    if (f.name !== f.tpl) {
      families[f.tpl] = f.name;
    }
  }
  const stops = cfg.band.stops.map((s) => s.hex);
  return {
    hex: addTemplateBrandNames(
      nestedHex(palette.primitives, cfg, () => true),
      cfg,
    ),
    hexLight: nestedHex(lightMap, cfg, (p) => inLight.has(p)),
    hexDark: nestedHex(darkMap, cfg, (p) => inDark.has(p)),
    tokenNote: nestedNotes(lightMap, cfg),
    fam,
    families,
    fonts: fontData(cfg),
    // The icon set, for the page that explains the icons: its id, its name as a reader sees it, and the values of its style.
    icons: {
      style: cfg.type.iconStyle,
      name: iconSetDisplayName(cfg.type.iconStyle),
      followsText: cfg.type.iconStyle === iconSetOf(cfg.type.text.category, sets),
      ...iconStyleWords(iconStyle, sets),
      lineCapValue: iconStyle.lineCap,
      lineJoinValue: iconStyle.lineJoin,
    },
    band: { name: cfg.band.name, style: cfg.band.style, count: stops.length, stops, percent: percentOf(stops.length) },
    theme: { default: cfg.theme.default },
    // For the pages that list the action tokens: how primary actions are filled, and whether the accent action is
    // filled with the brand color of the accent family or with a ramp grade.
    brandColor: brandColorFacts(cfg, semantic, tokenRoles),
    named: namedTokens(cfg, semantic, tokenRoles),
    actions: {
      primary: cfg.roles.primaryAction,
      accent: cfg.roles.accentAction,
      accentBrand: aliasAt(flatten(treeOf(semantic.light)), tokenOf(tokenRoles, 'engines.accent-action')).startsWith('{color.brand.'),
    },
  };
}
