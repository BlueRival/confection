// Writes the token file of the shape: the semantic radii.
import { descriptions } from './descriptions.ts';
import type { Registry } from './registry.ts';
import type { Token, TokenTree } from '../../boundaries/token-tree.ts';
import type { NormalizedConfig } from './config.ts';

const CORNER_VALUES = [0, 2, 4, 8, 12];
const RADIUS_STEPS = ['none', 'sm', 'md', 'lg', 'xl'];
// The step of small parts for each size of corner: about half of it, so a checkbox stays a square and not a circle.
const DETAIL_STEPS = ['none', 'sm', 'sm', 'md', 'md'];

function radiusToken(step: string, description: string): Token {
  return { $type: 'dimension', $value: `{radius.${step}}`, $description: description };
}

function radiusStep(index: number, steps: readonly string[] = RADIUS_STEPS): string {
  const step = steps[index];
  if (step === undefined) throw new Error(`shape.corners: there is no radius step at position ${index}`);
  return step;
}

export function shapeFile(cfg: NormalizedConfig, notes: string[], registry: Registry): TokenTree {
  const index = CORNER_VALUES.indexOf(cfg.shape.corners);
  const control = radiusStep(index);
  let container = control;
  if (cfg.shape.containers === 'rounder') {
    container = radiusStep(Math.min(index + 1, RADIUS_STEPS.length - 1));
    if (container === control) notes.push(`shape.containers is "rounder", but corners ${cfg.shape.corners} is the largest radius step. Containers keep ${control}.`);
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
