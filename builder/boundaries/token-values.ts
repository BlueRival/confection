// The values of the tokens of a work project in each theme (dist/tokens/json/tokens.light.json and tokens.dark.json), flat, by token name: written by the tokens step, read by the other steps. This is their one definition: the writer's test proves what it writes parses here, and every reader reads them through readTokenValues or parseTokenValues.
import fs from 'node:fs';
import path from 'node:path';
import { z } from 'zod';
import { BuilderError, messageOf } from '../pipeline/builder-error.ts';
import { parsed, jsonValue } from '../pipeline/schemas.ts';

/** The theme of a token file. */
export const tokenThemeSchema = z.enum(['light', 'dark']);
export type TokenTheme = z.infer<typeof tokenThemeSchema>;

/** The path of the token values of each theme in a work project. */
export const TOKEN_VALUES: Readonly<Record<TokenTheme, string>> = { light: 'dist/tokens/json/tokens.light.json', dark: 'dist/tokens/json/tokens.dark.json' };

/** The value of every token of a theme as text, in its CSS form, by the dotted name of the token. A typography has a name for each of its parts. */
export const tokenValuesSchema = z.record(z.string(), z.string()).readonly();
export type TokenValues = z.infer<typeof tokenValuesSchema>;

/** The token values of a theme as a typed value, from their text. Text that is not JSON, or data that does not parse, is a builder error that names the file of the theme and the problem. */
export const parseTokenValues = (text: string, theme: TokenTheme): TokenValues => parsed(tokenValuesSchema, jsonValue(text, TOKEN_VALUES[theme]), TOKEN_VALUES[theme]);

function textOf(workDir: string, theme: TokenTheme): string {
  try {
    return fs.readFileSync(path.join(workDir, TOKEN_VALUES[theme]), 'utf8');
  } catch (error) {
    throw new BuilderError(`${TOKEN_VALUES[theme]}: ${messageOf(error)}`);
  }
}

/** The token values of a theme of the work directory. A file that is missing, is not JSON, or does not parse is a builder error that names the file. */
export const readTokenValues = (workDir: string, theme: TokenTheme): TokenValues => parseTokenValues(textOf(workDir, theme), theme);
