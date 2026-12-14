// The values of the tokens in a theme, flat, by token name. This is their one definition: every step that takes or gives them checks them with it.
import { z } from 'zod';

/** The value of every token of a theme as text, in its CSS form, by the dotted name of the token. A typography has a name for each of its parts. */
export const tokenValuesSchema = z.record(z.string(), z.string()).readonly();
export type TokenValues = z.infer<typeof tokenValuesSchema>;
