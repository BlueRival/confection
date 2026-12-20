// The colors of the code in the code block. Each of the nine kinds of code is a custom property of the block, `--<prefix>-code-block-syntax-<kind>`,
// that names a step of the palette. The choice of the steps is in services/syntax-colors.ts; it is made for the surface the block really stands on, in
// each theme, so the sets differ where the surfaces do. The rules stand with the tokens, so a page has them with the components and with the classes.
// Pure; the edge that reads the files is build.ts.
import { z } from 'zod';
import { tokenValuesSchema } from '../../boundaries/token-values.ts';
import type { TokenValues } from '../../boundaries/token-values.ts';
import { BuilderError } from '../../pipeline/builder-error.ts';
import type { CodeColor } from '../../boundaries/token-description.ts';
import { SYNTAX_KINDS, codeColorChoicesSchema } from '../../boundaries/code-color-choices.ts';
import type { SyntaxKind } from '../../boundaries/code-color-choices.ts';
import { syntaxColors, syntaxPaletteOf } from '../../services/syntax-colors.ts';
import type { SyntaxColors, SyntaxToken } from '../../services/syntax-colors.ts';

/** What the stylesheet is made from: the prefix, the names of the primary and the neutral family, the token of the surface of the block, the resolved tokens of each theme, and what the design system decides about the colors of code. */
export const codeColorsSourceSchema = z
  .object({
    prefix: z.string(),
    roles: z.object({ primary: z.string(), neutral: z.string() }).readonly(),
    surface: z.string(),
    light: tokenValuesSchema,
    dark: tokenValuesSchema,
    choices: codeColorChoicesSchema,
  })
  .readonly();
export type CodeColorsSource = z.infer<typeof codeColorsSourceSchema>;

/**
 * The token of the surface of the code block, as a path, from the text of its stylesheet: the token that the background of `.<prefix>-code-block` is. `tokenPaths`
 * are the paths of the tokens, which tell where a name such as `color-background-surface-sunken` has its dots. A block with no background that is a token is an error.
 */
export function surfaceTokenOf(css: string, prefix: string, tokenPaths: Iterable<string>): string {
  const name = new RegExp(`\\.${prefix}-code-block\\s*\\{[^}]*?background:\\s*var\\(--${prefix}-([a-z0-9-]+)\\)`).exec(css)?.[1];
  if (name === undefined) {
    throw new BuilderError(`The stylesheet of the code block has no background that is a token, so the surface of the code is not known.`);
  }
  const found = [...tokenPaths].find((path) => path.split('.').join('-') === name);
  if (found === undefined) {
    throw new BuilderError(`The background of the code block, --${prefix}-${name}, is not a token of the system.`);
  }
  return found;
}

const propertyOf = (prefix: string, kind: SyntaxKind): string => `--${prefix}-code-block-syntax-${kind}`;

const properties = (prefix: string, colors: SyntaxColors): string[] =>
  SYNTAX_KINDS.map((kind) => `${propertyOf(prefix, kind)}: var(--${prefix}-color-${colors[kind].family}-${colors[kind].step});`);

function colorsOn(source: CodeColorsSource, tokens: TokenValues): SyntaxColors {
  const surface = tokens[source.surface];
  if (surface === undefined) {
    throw new BuilderError(`The tokens have no ${source.surface}, the surface of the code block.`);
  }
  return syntaxColors(syntaxPaletteOf(tokens, source.roles), surface, source.choices);
}

function valueIn(tokens: TokenValues, { family, step }: SyntaxToken): CodeColor['light'] {
  const alias = `color.${family}.${step}`;
  const value = tokens[alias];
  if (value === undefined) {
    throw new BuilderError(`The tokens have no ${alias}, a color of the code.`);
  }
  return { value, alias };
}

/** The colors as data: for each kind of code its custom property, and in each theme the color and the token it is. */
export function describeCodeColors(source: CodeColorsSource): readonly CodeColor[] {
  const light = colorsOn(source, source.light);
  const dark = colorsOn(source, source.dark);
  return SYNTAX_KINDS.map((kind) => ({
    kind,
    property: propertyOf(source.prefix, kind),
    light: valueIn(source.light, light[kind]),
    dark: valueIn(source.dark, dark[kind]),
  }));
}

const indent = (lines: readonly string[], by: number): string[] => lines.map((line) => `${' '.repeat(by)}${line}`);

/**
 * The rules of the colors: the ones for the light theme on the root, and when the dark theme has other colors, those under the two selectors that the
 * tokens use for the dark theme (the attribute, and the setting of the device when the page names no theme).
 */
export function codeColorsCss(source: CodeColorsSource): string {
  const { prefix } = source;
  const light = colorsOn(source, source.light);
  const dark = colorsOn(source, source.dark);
  const sameInBoth = SYNTAX_KINDS.every((kind) => light[kind].family === dark[kind].family && light[kind].step === dark[kind].step);
  const rule = (selector: string, colors: SyntaxColors, by: number): string[] => [
    ...indent([`${selector} {`], by),
    ...indent(properties(prefix, colors), by + 2),
    ...indent(['}'], by),
  ];
  const darkRules = sameInBoth
    ? []
    : [
        '',
        '@media screen {',
        ...rule('[data-theme="dark"]', dark, 2),
        '}',
        '',
        '@media screen and (prefers-color-scheme: dark) {',
        ...rule(':root:not([data-theme="light"])', dark, 2),
        '}',
      ];
  return [`/* ${source.choices.comment} */`, ...rule(':root', light, 0), ...darkRules, ''].join('\n');
}
