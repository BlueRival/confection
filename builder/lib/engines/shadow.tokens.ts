// Writes the token file of the shadows, and from the same recipes the elevations of the dark theme.
import { z } from 'zod';
import { dtcgColor } from './color.ts';
import { descriptions } from './descriptions.ts';
import type { Registry } from './registry.ts';
import { stockFileName } from '../../pipeline/stock-file-name.ts';
import { parsed } from '../../pipeline/schemas.ts';
import type { TokenTree } from '../../boundaries/token-tree.ts';
import { elevationNameSchema, type NormalizedConfig } from './config.ts';

/** A shadow layer of a recipe: x, y, blur, spread, and alpha. */
const layerSchema = z.tuple([z.number(), z.number(), z.number(), z.number(), z.number()]).readonly();
type Layer = z.infer<typeof layerSchema>;

/** The shadows of each elevation (builder/stock/elevation.json): the layers of each level, and the factor of the opacity in the dark theme. */
const elevationFileSchema = z.record(
  elevationNameSchema,
  z.object({ darkOpacityFactor: z.number(), levels: z.record(z.string(), z.array(layerSchema).readonly()).readonly() }).readonly(),
);
type Recipe = z.infer<typeof elevationFileSchema>[z.infer<typeof elevationNameSchema>];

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
    Object.entries(recipe.levels).map(([level, layers]) => [
      level,
      { $type: 'shadow', $value: shadowValue(hex, layers, factor), $description: uses[Number(level)] },
    ]),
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
