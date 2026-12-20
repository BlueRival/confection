// Writes the token files of the shape: the semantic radii, and the widths of lines.
import { descriptions } from './descriptions.ts';
import type { Registry } from './registry.ts';
import { flatten } from './tokens.ts';
import type { Token, TokenTree } from '../../boundaries/token-tree.ts';
import type { NormalizedConfig } from './config.ts';

const CORNER_VALUES = [0, 2, 4, 8, 12, 16, 24];
const RADIUS_STEPS = ['none', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'];
// The step of small parts for each size of corner: about half of it, so a checkbox stays a square and not a circle.
const DETAIL_STEPS = ['none', 'sm', 'sm', 'md', 'md', 'md', 'md'];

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

function radiusStep(index: number, steps: readonly string[] = RADIUS_STEPS): string {
  const step = steps[index];
  if (step === undefined) {
    throw new Error(`shape.corners: there is no radius step at position ${index}`);
  }
  return step;
}

export function shapeFile(cfg: NormalizedConfig, notes: string[], registry: Registry): TokenTree {
  const index = CORNER_VALUES.indexOf(cfg.shape.corners);
  const control = radiusStep(index);
  let container = control;
  if (cfg.shape.containers === 'rounder') {
    container = radiusStep(Math.min(index + 1, RADIUS_STEPS.length - 1));
    if (container === control) {
      notes.push(`shape.containers is "rounder", but corners ${cfg.shape.corners} is the largest radius step. Containers keep ${control}.`);
    }
  }
  const badge = cfg.shape.badges === 'pill' ? 'pill' : control;
  const words = descriptions(registry).radius;
  return {
    radius: {
      control: radiusToken(control, words.control),
      container: radiusToken(container, words.container),
      badge: radiusToken(badge, words.badge),
      detail: radiusToken(radiusStep(index, DETAIL_STEPS), words.detail),
    },
  };
}

/** The widths of lines. The heavy line is the width of the brand band and of accent edges; a brand without a band has the accent edges only. */
export function borderFile(cfg: NormalizedConfig, registry: Registry): TokenTree {
  const stock = flatten(registry.tokens('tokens/primitive/border.tokens.json'));
  const line = (name: keyof typeof LINE_WIDTHS.regular, words = stock.get(`border.width.${name}`)?.$description): Token => ({
    $type: 'dimension',
    $value: { value: LINE_WIDTHS[cfg.shape.lines][name], unit: 'px' },
    $description: words,
  });
  const heavy = cfg.band.stops.length === 0 ? line('heavy', 'Accent edges on one side of a container.') : line('heavy');
  return { border: { width: { thin: line('thin'), thick: line('thick'), heavy } } };
}
