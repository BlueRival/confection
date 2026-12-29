// Writes the token files of the shape: the semantic radii, the widths of lines, and the drawing style of the icons.
import { iconStyleOf, iconStyleTokens } from '../../config/icon-style.ts';
import { known } from '../../pipeline/known.ts';
import { descriptions } from './descriptions.ts';
import { iconTableOf } from './icon-table.ts';
import type { Registry } from './registry.ts';
import { flatten } from './tokens.ts';
import type { Token, TokenTree } from '../../boundaries/token-tree.ts';
import type { NormalizedConfig } from './config.ts';

const CORNER_VALUES = [0, 2, 4, 8, 12, 16, 24];
const RADIUS_STEPS = ['none', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'] as const;
// One scale: the corner of every kind of part for each size of corner, so a brand states the size alone. A small part has about half of it, so a checkbox
// stays a square and not a circle. A field holds text at its edge, so its corner stops growing at a medium size. A button has a short label in its
// middle, so it is fully round as soon as the size is that of a round brand. A card has the size itself, and a dialog, which is larger, one step more.
const SCALE = {
  detail: ['none', 'sm', 'sm', 'md', 'md', 'md', 'md'],
  control: ['none', 'sm', 'md', 'lg', 'lg', 'lg', 'xl'],
  action: ['none', 'sm', 'md', 'lg', 'pill', 'pill', 'pill'],
  container: RADIUS_STEPS,
  overlay: ['none', 'md', 'lg', 'xl', '2xl', '3xl', '3xl'],
  badge: ['none', 'pill', 'pill', 'pill', 'pill', 'pill', 'pill'],
} as const;

// The thin, the thick and the heavy line in px for each choice of lines. The thinnest is 1, the thinnest line that every screen draws. The focus ring has the
// thick line, so that one is never under 2.
const LINE_WIDTHS = {
  fine: { thin: 1, thick: 2, heavy: 2 },
  regular: { thin: 1, thick: 2, heavy: 4 },
  strong: { thin: 2, thick: 3, heavy: 6 },
} as const;

function radiusToken(step: string, description: string): Token {
  return { $type: 'dimension', $value: `{radius.${step}}`, $description: description };
}

/** The corner of each kind of part, all from the one size that the brand states. */
export function shapeFile(cfg: NormalizedConfig, registry: Registry): TokenTree {
  const index = CORNER_VALUES.indexOf(cfg.shape.corners);
  const words = descriptions(registry).radius;
  const corner = (part: keyof typeof SCALE): Token =>
    radiusToken(known(SCALE[part][index], `shape.corners: there is no radius step at position ${index}`), words[part]);
  return {
    radius: {
      control: corner('control'),
      action: corner('action'),
      container: corner('container'),
      overlay: corner('overlay'),
      badge: corner('badge'),
      detail: corner('detail'),
    },
  };
}

/**
 * The widths of lines, and the drawing style of the icons, which is a matter of lines as well: its thickness follows the lines of the brand and its
 * ends follow the corners (config/icon-style.ts). The heavy line is the width of the brand band and of accent edges; a brand without a band has the
 * accent edges only.
 */
export function borderFile(cfg: NormalizedConfig, registry: Registry): TokenTree {
  const stock = flatten(registry.tokens('tokens/primitive/border.tokens.json'));
  const line = (name: keyof typeof LINE_WIDTHS.regular, words = stock.get(`border.width.${name}`)?.$description): Token => ({
    $type: 'dimension',
    $value: { value: LINE_WIDTHS[cfg.shape.lines][name], unit: 'px' },
    $description: words,
  });
  const heavy = cfg.band.stops.length === 0 ? line('heavy', 'Accent edges on one side of a container.') : line('heavy');
  const edge: Token = {
    $type: 'dimension',
    $value: { value: cfg.roles.edge === 'none' ? 0 : LINE_WIDTHS[cfg.shape.lines].heavy, unit: 'px' },
    $description: stock.get('border.width.edge')?.$description,
  };
  const table = iconTableOf(registry);
  return { border: { width: { thin: line('thin'), thick: line('thick'), heavy, edge } }, ...iconStyleTokens(iconStyleOf(cfg.shape, table), table) };
}
