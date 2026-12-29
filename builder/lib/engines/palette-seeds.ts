// What the exact colors of a brand say about the colors that it does not state: the key colors that the ramps are made from, and the hue of the grays. So a
// brand file may hold key colors alone, a whole palette alone, or anything between.
import { converter } from 'culori';
import type { Config } from '../../config/schema.ts';
import { ROLE_BY_POSITION } from './config.ts';
import { MIN_ACHROMATIC } from './harmony.ts';

type ColorSection = Config['color'];
type Stated = Partial<Record<string, string>>;
type Key = { readonly hex: string; readonly name?: string | undefined };

const toOklch = converter('oklch');
const chromaOf = (hex: string): number => toOklch(hex).c;
const byChroma = (one: string, other: string): number => chromaOf(other) - chromaOf(one);

// The colors with a meaning. The accent is a color of the brand; the others are there for what they say.
const STATUS = ['success', 'warning', 'error', 'info'] as const;
const MEANINGS = ['accent', ...STATUS] as const;
const NEUTRALS = ['text', 'mutedText', 'outline', 'line', 'quiet', 'page', 'surface', 'raised'];
// Under the first chroma a gray has no hue that a person sees. From the second on it is tinted clearly.
const GRAY = 0.004;
const TINTED = 0.012;

/** The colors that a palette states, those of the light theme first. */
function statedOf({ palette }: ColorSection): Stated {
  const given = (theme: Stated | undefined): Stated => Object.fromEntries(Object.entries(theme ?? {}).filter(([, hex]) => hex !== undefined));
  return { ...given(palette?.dark), ...given(palette?.light) };
}

function neutralFrom(stated: Stated): ColorSection['neutral'] {
  const [strongest] = NEUTRALS.flatMap((name) => stated[name] ?? []).toSorted(byChroma);
  if (strongest === undefined) {
    return undefined;
  }
  const chroma = chromaOf(strongest);
  return chroma < GRAY ? { tint: 'none' } : { hueHex: strongest, tint: chroma < TINTED ? 'low' : 'medium' };
}

type Seeded = { readonly keys: readonly Key[]; readonly roles: NonNullable<ColorSection['roles']>; readonly brandKeys: number };

// A color that is nearly gray gives no hue to make shades from. It is still used exactly where it is stated.
const withHue = (hex: string | undefined): string | undefined => (hex === undefined || chromaOf(hex) < MIN_ACHROMATIC ? undefined : hex);

// Adds the color of a meaning to the key colors, or points at the key color that it is already. A key color has one meaning: the main color, or one that has
// a role, gets no second one. The shades of the second meaning are then derived, and the stated color itself is still used exactly.
function withMeaning(seeded: Seeded, name: (typeof MEANINGS)[number], hex: string): Seeded {
  const there = seeded.keys.findIndex((key) => key.hex.toUpperCase() === hex.toUpperCase());
  const keys = there === -1 ? [...seeded.keys, { hex }] : seeded.keys;
  const seed = `seed:${there === -1 ? keys.length : there + 1}`;
  if (there === 0 || Object.values(seeded.roles).includes(seed)) {
    return seeded;
  }
  return { keys, roles: { ...seeded.roles, [name]: seed }, brandKeys: name === 'accent' ? keys.length : seeded.brandKeys };
}

// The main color, or the strongest color of a palette that names none.
const mainOf = (stated: Stated): Key[] =>
  (stated['primary'] === undefined ? Object.values(stated).flatMap((hex) => hex ?? []) : [stated['primary']])
    .toSorted(byChroma)
    .slice(0, 1)
    .map((hex) => ({ hex }));

function keysFrom(color: ColorSection, stated: Stated): Seeded {
  const keys: readonly Key[] = color.seeds?.keys ?? mainOf(stated);
  const roles = color.roles ?? {};
  return MEANINGS.reduce<Seeded>(
    (seeded, name) => {
      const hex = withHue(stated[name]);
      return hex === undefined || roles[name] !== undefined ? seeded : withMeaning(seeded, name, hex);
    },
    { keys, roles, brandKeys: keys.length },
  );
}

const anchored = (families: NonNullable<ColorSection['families']>, stated: Stated): ColorSection['families'] =>
  families.map((family, i) => {
    const role = MEANINGS.find((name) => name === ROLE_BY_POSITION[i]);
    const hex = role === undefined ? undefined : withHue(stated[role]);
    return hex === undefined ? family : { ...family, anchor: hex };
  });

/**
 * The color section with what its palette says about the rest: key colors, the hue of the grays, and the color of each family with a meaning. `statedKeys` is
 * how many of the key colors are colors of the brand, when the palette added any: a color for errors is not one.
 */
export function seedsFromPalette(color: ColorSection): { readonly color: ColorSection; readonly statedKeys?: number } {
  const stated = statedOf(color);
  if (Object.keys(stated).length === 0) {
    return { color };
  }
  if (color.families !== undefined) {
    return { color: { ...color, families: anchored(color.families, stated) } };
  }
  const neutral = color.neutral ?? neutralFrom(stated);
  const withNeutral = { ...color, ...(neutral === undefined ? {} : { neutral }) };
  if (color.seeds?.from === 'logo') {
    return { color: withNeutral };
  }
  const { keys, roles, brandKeys } = keysFrom(color, stated);
  return { color: { ...withNeutral, seeds: { from: 'keys', keys: [...keys] }, roles }, statedKeys: brandKeys };
}
