// What the token step writes, decided without a file: the CSS form of every kind of token, the custom properties of a
// theme, the dark block, and the text of each file of dist/tokens. The edge that reads the token files is build-tokens.ts.
// The prefix of the system (brand/brand.json) is an argument of every function that writes a name, so the code holds no brand.
import { z } from 'zod';
import { parseBreakpointsFile, customMediaName } from '../../boundaries/breakpoints-file.ts';
import { parseTokenValues } from '../../boundaries/token-values.ts';
import type { TokenTheme, TokenValues } from '../../boundaries/token-values.ts';
import { BuilderError } from '../../pipeline/builder-error.ts';
import { parsed } from '../../pipeline/schemas.ts';
import { aliasTarget, isAlias } from '../../services/token-values.ts';

/** A token of one theme, with what this step reads of it. read-tokens.ts makes it from the token files. */
export const tokenSchema = z
  .object({
    /** The names of its groups and its own. */
    path: z.array(z.string()).readonly(),
    $type: z.string(),
    /** What the token is for. */
    $description: z.string(),
    /** The value, or the value that its alias points at. The parts of a typography stay aliases. */
    $value: z.unknown(),
    /** The extensions of the token by name: the system's own are under its prefix. */
    $extensions: z.record(z.string(), z.unknown()).readonly().optional(),
    /** The token as its file wrote it, before aliases were followed. */
    original: z.object({ $value: z.unknown() }).readonly(),
    /** The file the token is in. */
    filePath: z.string(),
  })
  .readonly();
export type Token = z.infer<typeof tokenSchema>;

// The shapes that the value of a token has, by its type. A value that does not have the shape is refused with the file and the token (valueOf).
const dimensionSchema = z.object({ value: z.number(), unit: z.string() }).readonly();
type Dimension = z.infer<typeof dimensionSchema>;
const colorSchema = z.object({ hex: z.string(), alpha: z.number().optional() }).readonly();
type Color = z.infer<typeof colorSchema>;
const shadowLayerSchema = z.object({ offsetX: dimensionSchema, offsetY: dimensionSchema, blur: dimensionSchema, spread: dimensionSchema, color: colorSchema }).readonly();
const shadowSchema = z.union([shadowLayerSchema, z.array(shadowLayerSchema).readonly()]);
const fluidSchema = z.object({ min: dimensionSchema, max: dimensionSchema, minViewport: z.string(), maxViewport: z.string() }).readonly();
type Fluid = z.infer<typeof fluidSchema>;
/** What the extension of the system on a token may say. */
const extensionSchema = z.object({ unit: z.string().optional(), textTransform: z.string().optional(), fontVariantNumeric: z.string().optional(), fluid: fluidSchema.optional() }).readonly();
const fontFamilySchema = z.union([z.string(), z.array(z.string()).readonly()]);

/** What names things in the files the step writes: the prefix of the custom properties, and the group of tokens whose dimensions are written in rem (a role of the template). */
export const tokenNamesSchema = z.object({ prefix: z.string(), space: z.string() }).readonly();
export type TokenNames = z.infer<typeof tokenNamesSchema>;

/** One member of a token, as its name segments and its CSS value. A typography has several. */
export type Entry = readonly [readonly string[], string];

const HEADER = 'The design tokens of this design system.';
const GENERIC_FAMILIES = new Set(['serif', 'sans-serif', 'monospace', 'system-ui', 'cursive', 'fantasy']);

/** The properties of a typography token, in the order that its entries are written, with the name of each as a token member. */
export const TYPE_PROPS = [
  ['fontFamily', 'font-family'],
  ['fontWeight', 'font-weight'],
  ['fontSize', 'font-size'],
  ['letterSpacing', 'letter-spacing'],
  ['lineHeight', 'line-height'],
] as const;

/** A number with four decimals at most and no trailing zero. */
export const num = (value: number): string => String(Number(value.toFixed(4)));

/** The custom property that a token path is written as. */
export const refName = (prefix: string, path: string): string => `--${prefix}-${path.split('.').join('-')}`;

// The value of a token as `schema` reads it. A token file that gives a value of another shape is refused with the file and the token named.
const valueOf = <Schema extends z.ZodType>(schema: Schema, token: Token): z.infer<Schema> => parsed(schema, token.$value, `${token.filePath}: ${token.path.join('.')}`);

const extensionOf = (prefix: string, token: Token): z.infer<typeof extensionSchema> =>
  parsed(extensionSchema, token.$extensions?.[prefix] ?? {}, `${token.filePath}: ${token.path.join('.')} ($extensions.${prefix})`);

function colorCss(color: Color): string {
  if (color.alpha === undefined || color.alpha === 1) return color.hex;
  const [r, g, b] = [1, 3, 5].map((start) => parseInt(color.hex.slice(start, start + 2), 16));
  return `rgb(${r} ${g} ${b} / ${num(color.alpha)})`;
}

function dimensionCss(dimension: Dimension, path: string, space: string): string {
  if (path.startsWith(`${space}.`)) return dimension.value === 0 ? '0' : `${num(dimension.value / 16)}rem`;
  return `${num(dimension.value)}${dimension.unit}`;
}

const familyCss = (families: readonly string[]): string => families.map((family) => (GENERIC_FAMILIES.has(family) ? family : `"${family}"`)).join(', ');

// A shadow that nobody sees. The word none is valid only alone: beside another shadow it makes the browser drop the whole list.
const NO_SHADOW = '0 0 #0000';

function shadowCss(value: z.infer<typeof shadowSchema>): string {
  const layers = ([] as readonly z.infer<typeof shadowLayerSchema>[]).concat(value);
  if (layers.every((layer) => layer.color.alpha === 0)) return NO_SHADOW;
  return layers
    .map((layer) =>
      [layer.offsetX, layer.offsetY, layer.blur, layer.spread]
        .map((dimension) => (dimension.value === 0 ? '0' : `${num(dimension.value)}${dimension.unit}`))
        .concat(colorCss(layer.color))
        .join(' '),
    )
    .join(', ');
}

/** The resolved CSS value of a token that is not a composite. A kind with no CSS form is an error. */
export function scalarCss({ prefix, space }: TokenNames, token: Token): string {
  switch (token.$type) {
    case 'color':
      return colorCss(valueOf(colorSchema, token));
    case 'dimension':
      return dimensionCss(valueOf(dimensionSchema, token), token.path.join('.'), space);
    case 'duration': {
      const duration = valueOf(dimensionSchema, token);
      return `${num(duration.value)}${duration.unit}`;
    }
    case 'cubicBezier':
      return `cubic-bezier(${valueOf(z.array(z.number()), token).map(num).join(', ')})`;
    case 'number': {
      const unit = extensionOf(prefix, token).unit;
      const value = valueOf(z.number(), token);
      return unit ? `${num(value)}${unit}` : num(value);
    }
    case 'fontFamily':
      return familyCss(([] as readonly string[]).concat(valueOf(fontFamilySchema, token)));
    case 'fontWeight':
    case 'string':
      return String(token.$value);
    case 'shadow':
      return shadowCss(valueOf(shadowSchema, token));
    default:
      throw new BuilderError(`No CSS form for ${token.path.join('.')} (${token.$type})`);
  }
}

// The clamp() of a fluid size: the size grows with the viewport between the two viewports. read-tokens.ts has already followed the
// aliases of the two ends, so the sizes are dimensions in rem.
function fluidCss(fluid: Fluid): string {
  const px = (dimension: Dimension): number => dimension.value * 16;
  const min = px(fluid.min);
  const max = px(fluid.max);
  const viewportMin = parseFloat(fluid.minViewport);
  const viewportMax = parseFloat(fluid.maxViewport);
  const slope = (max - min) / (viewportMax - viewportMin);
  return `clamp(${num(min / 16)}rem, calc(${num(min / 16)}rem + ${num(slope * 100)}vw - ${num(slope * viewportMin)}px), ${num(max / 16)}rem)`;
}

/**
 * The entries of one token. With `refs`, a member that was an alias in the source becomes a var() reference, so the CSS keeps the links from
 * the primitive tokens to the semantic ones. A typography is an entry for each of its five parts, and for the text transform, the numeric
 * variant, and the fluid size that its extension gives it.
 */
export function entries(names: TokenNames, token: Token, byPath: ReadonlyMap<string, Token>, refs: boolean): Entry[] {
  const { prefix } = names;
  const original = token.original.$value;
  if (token.$type !== 'typography') {
    const value = refs && isAlias(original) ? `var(${refName(prefix, aliasTarget(original))})` : scalarCss(names, token);
    return [[token.path, value]];
  }
  const name = token.path.join('.');
  const out: Entry[] = [];
  for (const [key, property] of TYPE_PROPS) {
    const source = (original as Readonly<Record<string, unknown>>)[key];
    if (!isAlias(source)) throw new BuilderError(`${name}: ${key} must be a token reference, and it is ${String(source)}`);
    if (refs) {
      out.push([[...token.path, property], `var(${refName(prefix, aliasTarget(source))})`]);
      continue;
    }
    const target = byPath.get(aliasTarget(source));
    if (target === undefined) throw new BuilderError(`${name}: ${key} refers to ${aliasTarget(source)}, which is not a token`);
    out.push([[...token.path, property], scalarCss(names, target)]);
  }
  const extension = extensionOf(prefix, token);
  if (extension.textTransform) out.push([[...token.path, 'text-transform'], extension.textTransform]);
  if (extension.fontVariantNumeric) out.push([[...token.path, 'font-variant-numeric'], extension.fontVariantNumeric]);
  if (extension.fluid) out.push([[...token.path, 'size-fluid'], fluidCss(extension.fluid)]);
  return out;
}

const pathOf = (token: Token): string => token.path.join('.');

/** The tokens by path. */
export const index = (tokens: readonly Token[]): Map<string, Token> => new Map(tokens.map((token) => [pathOf(token), token]));

/** The custom property lines of tokens, each file of them led by a comment with its name. `byPath` is what a typography reads its parts from. */
export function declarations(names: TokenNames, tokens: readonly Token[], byPath: ReadonlyMap<string, Token>, indent: string): string {
  const lines: string[] = [];
  let lastFile: string | null = null;
  for (const token of tokens) {
    if (token.filePath !== lastFile) {
      lines.push(`${indent}/* ${token.filePath.replace(/^.*foundations\/tokens\//, '').replace('.tokens.json', '')} */`);
      lastFile = token.filePath;
    }
    for (const [segments, value] of entries(names, token, byPath, true)) lines.push(`${indent}--${names.prefix}-${segments.join('-')}: ${value};`);
  }
  return lines.join('\n');
}

/**
 * The shared tokens of the light theme that point, directly or through other shared tokens, at a token that only a dark file has. A custom
 * property resolves its var() where it is declared, so these must be declared again inside each dark block. The order is that of the light theme.
 * It looks for `{path}` in the JSON of the original value. The pattern is greedy, so in an object value the first member that is an alias is
 * read together with the text before it and does not match. It is kept because the files that a build delivers must not change, and no token of
 * the template points at a dark token from inside an object value.
 */
export function dependents(lightTokens: readonly Token[], darkPaths: readonly string[]): Token[] {
  const modeSpecific = new Set(darkPaths);
  const found = new Set<Token>();
  let changed = true;
  while (changed) {
    changed = false;
    for (const token of lightTokens) {
      if (modeSpecific.has(pathOf(token))) continue;
      const hit = [...JSON.stringify(token.original.$value).matchAll(/\{([^}]+)\}/g)].some((match) => modeSpecific.has(match[1] ?? ''));
      if (hit) {
        modeSpecific.add(pathOf(token));
        found.add(token);
        changed = true;
      }
    }
  }
  return lightTokens.filter((token) => found.has(token));
}

/** The tokens that only a dark file has, and then the shared tokens that point at them, as the dark theme has them. */
function darkBlockOf(light: readonly Token[], dark: readonly Token[]): Token[] {
  const darkBy = index(dark);
  const darkOnly = dark.filter((token) => token.filePath.endsWith('.dark.tokens.json'));
  const shared = dependents(light, darkOnly.map(pathOf)).map((token) => {
    const inDark = darkBy.get(pathOf(token));
    if (inDark === undefined) throw new BuilderError(`The dark theme has no token ${pathOf(token)}`);
    return inDark;
  });
  return [...darkOnly, ...shared];
}

/** The text of css/tokens.css: the light theme at :root, the dark values on screen only, and no motion when it is reduced. */
export function tokensCss(names: TokenNames, light: readonly Token[], dark: readonly Token[]): string {
  const darkLines = declarations(names, darkBlockOf(light, dark), index(dark), '    ');
  const reduced = light
    .filter((token) => token.path[0] === 'motion' && token.path[1] === 'duration')
    .map((token) => `    ${refName(names.prefix, pathOf(token))}: 0ms;`)
    .join('\n');
  return [
    `/* ${HEADER} */`,
    ':root {',
    declarations(names, light, index(light), '  '),
    '}',
    '',
    // Dark values apply on screen only. Paper and PDF always use the light values (foundations/color.md, Print theme).
    '@media screen {',
    '  [data-theme="dark"] {',
    darkLines,
    '  }',
    '}',
    '',
    '@media screen and (prefers-color-scheme: dark) {',
    '  :root:not([data-theme="light"]) {',
    darkLines,
    '  }',
    '}',
    '',
    '@media (prefers-reduced-motion: reduce) {',
    '  :root {',
    reduced,
    '  }',
    '}',
    '',
  ].join('\n');
}

const breakpointsOf = (light: readonly Token[]): [string, number][] =>
  light.filter((token) => token.path[0] === 'breakpoint').map((token) => [token.path[1] ?? '', valueOf(dimensionSchema, token).value]);

/** The text of css/custom-media.css: one query for each breakpoint token. */
export const customMediaCss = (prefix: string, light: readonly Token[]): string =>
  `/* ${HEADER} */\n${breakpointsOf(light)
    .map(([name, pixels]) => `@custom-media ${customMediaName(prefix, name)} (min-width: ${pixels}px);`)
    .join('\n')}\n`;

/** The text of json/breakpoints.json: the pixels of each breakpoint by name. It is written as the reader reads it, so text that does not parse with the one definition of the breakpoints is never written. */
export function breakpointsJson(light: readonly Token[]): string {
  const text = `${JSON.stringify(Object.fromEntries(breakpointsOf(light)), null, 2)}\n`;
  parseBreakpointsFile(text);
  return text;
}

/** Every member of every token of a theme by its dotted name, with its value and no reference. */
export function flatOf(names: TokenNames, tokens: readonly Token[]): TokenValues {
  const byPath = index(tokens);
  const out: Record<string, string> = {};
  for (const token of tokens) for (const [segments, value] of entries(names, token, byPath, false)) out[segments.join('.')] = value;
  return out;
}

/** The text of json/tokens.light.json and json/tokens.dark.json for `theme`. It is written as the readers read it, so text that does not parse with the one definition of the token values is never written. */
export function flatJson(names: TokenNames, tokens: readonly Token[], theme: TokenTheme): string {
  const text = `${JSON.stringify(flatOf(names, tokens), null, 2)}\n`;
  parseTokenValues(text, theme);
  return text;
}

/** The text of js/tokens.mjs: both themes by name and as a pair. */
export const tokensMjs = (names: TokenNames, light: readonly Token[], dark: readonly Token[]): string =>
  `// ${HEADER}\n` +
  `export const light = ${JSON.stringify(flatOf(names, light), null, 2)};\n\n` +
  `export const dark = ${JSON.stringify(flatOf(names, dark), null, 2)};\n\n` +
  'export default { light, dark };\n';

/** The text of js/tokens.d.ts: the type of every light token name, and of both themes. */
export function tokensDts(names: TokenNames, light: readonly Token[]): string {
  const paths = Object.keys(flatOf(names, light));
  return (
    `// ${HEADER}\n` +
    `export type TokenName =\n${paths.map((name) => `  | ${JSON.stringify(name)}`).join('\n')};\n\n` +
    'export type TokenMap = Readonly<Record<TokenName, string>>;\n\n' +
    'export declare const light: TokenMap;\n' +
    'export declare const dark: TokenMap;\n' +
    'declare const tokens: { light: TokenMap; dark: TokenMap };\n' +
    'export default tokens;\n'
  );
}
