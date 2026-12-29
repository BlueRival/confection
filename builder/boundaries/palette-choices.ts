// What the library decides about its palette (stock/palette.json), the same for every config. The palette step makes the palette colors from it and
// from the tokens. This is its one definition.
import { z } from 'zod';
import { parsedJson } from '../pipeline/schemas.ts';

/** The name of the choices in the stock folder. */
export const PALETTE_CHOICES_FILE = 'palette.json';

const tokenPathSchema = z.string().regex(/^color\.[\w.{}-]+$/, 'the path of a color token');

export const paletteChoicesSchema = z
  .strictObject({
    /** The comment at the top of the stylesheet of the palette. */
    header: z.string().min(1),
    /** The grades of a ramp that a palette name may have, from the lightest to the darkest. The step that takes the place of a step in the dark theme is 100 minus it. */
    steps: z
      .array(z.number().int().min(0).max(100))
      .min(2)
      .refine(
        (steps) => steps.every((step, at) => at === 0 || step > (steps[at - 1] ?? 0)),
        'the steps go from the lightest to the darkest, each once',
      )
      .refine((steps) => steps.every((step) => steps.includes(100 - step)), 'every step has its mirror, 100 minus it, among the steps')
      .readonly(),
    /**
     * What the family of a meaning keeps for itself, by the role of the meaning (error, warning, and so on). No palette name has one of the `steps`
     * of that family: they are the steps on which the `colors` of the meaning lie in the light or the dark theme. The steps are named, and not found by
     * comparing colors, so that every brand has the same names.
     */
    reserved: z
      .record(z.string(), z.strictObject({ steps: z.array(z.number().int()).readonly(), colors: z.array(tokenPathSchema).readonly() }).readonly())
      .readonly(),
    /** The least contrast of a text on a palette color, and of an icon on it. A system whose inks do not reach it stops the build. */
    textContrast: z.number().min(1).max(21),
    iconContrast: z.number().min(1).max(21),
    /** The candidates for the color of a text or an icon on a palette color, in order: the first of the ones with the most contrast is taken. `{{neutral}}` is the family of the neutral role. */
    ink: z.array(tokenPathSchema).min(1).readonly(),
  })
  .readonly();
export type PaletteChoices = z.infer<typeof paletteChoicesSchema>;

/** The choices from the text of their file. A text that is not the choices stops the build with a message that names the file. */
export const parsePaletteChoices = (text: string): PaletteChoices => parsedJson(paletteChoicesSchema, text, PALETTE_CHOICES_FILE);
