// Writes the shape and elevation token files: semantic radii, the primitive shadows, and the dark elevations.
import { z } from 'zod';
import { dtcgColor } from './color.mjs';
import { descriptions } from './descriptions.ts';
import type { Registry } from './registry.mjs';
import { stockFileName } from '../../pipeline/stock-folder.ts';
import { parsed } from '../../pipeline/schemas.ts';
import type { Token, TokenTree } from '../../boundaries/token-tree.ts';
import { elevationNameSchema, type NormalizedConfig } from './config.ts';

const CORNER_VALUES = [0, 2, 4, 8, 12];
const RADIUS_STEPS = ['none', 'sm', 'md', 'lg', 'xl'];

/** A shadow layer of a recipe: x, y, blur, spread, and alpha. */
const layerSchema = z.tuple([z.number(), z.number(), z.number(), z.number(), z.number()]).readonly();
type Layer = z.infer<typeof layerSchema>;

/** The shadows of each elevation (template/design-system/stock/elevation.json): the layers of each level, and the factor of the opacity in the dark theme. */
const elevationFileSchema = z.record(
  elevationNameSchema,
  z.object({ darkOpacityFactor: z.number(), levels: z.record(z.string(), z.array(layerSchema).readonly()).readonly() }).readonly(),
);
type Recipe = z.infer<typeof elevationFileSchema>[z.infer<typeof elevationNameSchema>];

function radiusToken(step: string, description: string): Token {
  return { $type: 'dimension', $value: `{radius.${step}}`, $description: description };
}

function radiusStep(index: number): string {
  const step = RADIUS_STEPS[index];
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
    },
  };
}

const px = (value: number) => ({ value, unit: 'px' });

function shadowLayer(hex: string, [x, y, blur, spread, alpha]: Layer) {
  return { color: dtcgColor(hex, alpha), offsetX: px(x), offsetY: px(y), blur: px(blur), spread: px(spread) };
}

// One layer is written as an object, several as a list, as in the reference systems.
function shadowValue(hex: string, layers: readonly Layer[], factor: number) {
  const made = layers.map(([x, y, blur, spread, alpha]) => shadowLayer(hex, [x, y, blur, spread, Number((alpha * factor).toFixed(4))]));
  const [only, ...rest] = made;
  return only !== undefined && rest.length === 0 ? only : made;
}

// What each level is for is the description of its shadow token and of its elevation token in both themes.
function levelTokens(look: { hex: string; uses: readonly string[] }, recipe: Recipe, factor: number): TokenTree {
  const { hex, uses } = look;
  return Object.fromEntries(
    Object.entries(recipe.levels).map(([level, layers]) => [level, { $type: 'shadow', $value: shadowValue(hex, layers, factor), $description: uses[Number(level)] }]),
  );
}

function recipeOf(cfg: NormalizedConfig, registry: Registry): Recipe {
  return parsed(elevationFileSchema, registry.json('elevation.json'), stockFileName('elevation.json'))[cfg.shape.elevation];
}

export function shadowFile(cfg: NormalizedConfig, shadowHex: string, registry: Registry): TokenTree {
  return { shadow: levelTokens({ hex: shadowHex, uses: descriptions(registry).levels }, recipeOf(cfg, registry), 1) };
}

export function elevationDarkFile(cfg: NormalizedConfig, shadowHex: string, registry: Registry): TokenTree {
  const recipe = recipeOf(cfg, registry);
  return { elevation: levelTokens({ hex: shadowHex, uses: descriptions(registry).levels }, recipe, recipe.darkOpacityFactor) };
}
