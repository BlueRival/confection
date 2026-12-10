// The source token files of a work project (foundations/tokens/**/*.tokens.json): design token trees, written by the engines of the build, read by the build steps. This is their one definition: the writers' tests prove what they write parses here, and every reader of the factory reads them through readTokenTree or parseTokenTree. The merged trees of the design tools (dist/cdn/design-tools/design-tokens) are token trees too, written by the CDN step and read by the design tool steps through readDesignTokens.
import fs from 'node:fs';
import path from 'node:path';
import { z } from 'zod';
import { BuilderError, messageOf } from '../pipeline/builder-error.ts';
import { listFiles } from '../pipeline/sorted-files.ts';
import { TOKENS_FOLDER } from './work-project.ts';
import { jsonValue } from '../pipeline/schemas.ts';

/** The folder of the source token files in a work project. */
export const TOKEN_SOURCES = TOKENS_FOLDER;

const TOKEN_FILE_END = '.tokens.json';

/** The merged token trees of the design tools, one for each theme, as paths from the work directory. */
export const DESIGN_TOKENS = {
  light: 'dist/cdn/design-tools/design-tokens/light.tokens.json',
  dark: 'dist/cdn/design-tools/design-tokens/dark.tokens.json',
} as const;

/** The kinds of value that a token has. */
export const tokenTypeSchema = z.enum(['color', 'dimension', 'number', 'string', 'fontWeight', 'fontFamily', 'cubicBezier', 'duration', 'shadow', 'typography']);
export type TokenType = z.infer<typeof tokenTypeSchema>;

/** The value of a color token: the color space, its components, and the hex, with an opacity when it is not full. */
export const colorValueSchema = z.strictObject({ colorSpace: z.string(), components: z.array(z.number()).readonly(), hex: z.string(), alpha: z.number().optional() }).readonly();

/** A length or a time: a number and its unit. */
const dimensionValueSchema = z.strictObject({ value: z.number(), unit: z.string() }).readonly();

const shadowLayerSchema = z.strictObject({ offsetX: dimensionValueSchema, offsetY: dimensionValueSchema, blur: dimensionValueSchema, spread: dimensionValueSchema, color: colorValueSchema }).readonly();

/** The parts of a typography: each is the token path of a part, in braces. */
export const typographyValueSchema = z.strictObject({ fontFamily: z.string(), fontSize: z.string(), fontWeight: z.string(), letterSpacing: z.string(), lineHeight: z.string() }).readonly();
export type TypographyValue = z.infer<typeof typographyValueSchema>;

/** The value of a token: text (a literal, or an alias in braces), a number, a list of text (a font stack) or of numbers (a curve), a color, a dimension, a shadow or a list of shadow layers, or a typography. */
const tokenValueSchema = z.union(
  [
    z.string(),
    z.number(),
    z.array(z.string()).readonly(),
    z.array(z.number()).readonly(),
    colorValueSchema,
    dimensionValueSchema,
    shadowLayerSchema,
    z.array(shadowLayerSchema).readonly(),
    typographyValueSchema,
  ],
  { error: 'the value of a token is text, a number, a list of text or of numbers, a color, a dimension, a shadow, or a typography' },
);

/** A fluid range: the two ends (each a value, or an alias in braces) and the two window widths that the ends belong to. */
const fluidSchema = z.strictObject({ min: z.string(), max: z.string(), minViewport: z.string(), maxViewport: z.string() }).readonly();

/** What a token says in the extensions under the prefix of the system: the words of a brand color, the unit of a number, and the type options. */
const extensionSchema = z
  .strictObject({
    title: z.string().optional(),
    label: z.string().optional(),
    role: z.string().optional(),
    summary: z.string().optional(),
    unit: z.string().optional(),
    textTransform: z.string().optional(),
    fontVariantNumeric: z.string().optional(),
    fluid: fluidSchema.optional(),
  })
  .readonly();

/** A token, the leaf of a tree: its value, and the rest of what its file says of it. */
export const tokenSchema = z
  .strictObject({
    $value: tokenValueSchema,
    $type: tokenTypeSchema.optional(),
    $description: z.string().optional(),
    /** The extensions by the prefix of the system that wrote them. */
    $extensions: z.record(z.string(), extensionSchema).readonly().optional(),
  })
  .readonly();
export type Token = z.infer<typeof tokenSchema>;

/**
 * A token file, or a group of one: its members by name, each a token or a group. A group holds nothing else: no name of a member starts with `$`, so a group has no note of its own.
 * A type that refers to itself cannot be derived from its schema, so it is written here and the schema is checked against it (tokenTreeSchema).
 */
export type TokenTree = { readonly [name: string]: Token | TokenTree };

const memberSchema: z.ZodType<Token | TokenTree> = z.lazy(() => z.union([tokenSchema, tokenTreeSchema]));

/** The schema of a token tree. The type is recursive, so the schema is; the readers walk a tree with a loop. */
export const tokenTreeSchema: z.ZodType<TokenTree> = z.record(z.string().regex(/^[^$]/, 'the name of a member of a group does not start with $'), memberSchema).readonly();

/** True for a member that is a token, which has a `$value`, and false for a group. */
export const isToken = (member: Token | TokenTree): member is Token => '$value' in member;

const jsonSchema = z.json();
type Json = z.infer<typeof jsonSchema>;
const objectSchema = z.record(z.string(), jsonSchema);

const placeSchema = z.object({ place: z.array(z.string()).readonly(), member: jsonSchema }).readonly();
type Place = z.infer<typeof placeSchema>;

// The problem with one member of the file, or the members inside it when it is a group.
function inspect({ place, member }: Place): { readonly problem?: string; readonly inside: Place[] } {
  const name = place.length === 0 ? 'the file' : place.join('.');
  const object = objectSchema.safeParse(member);
  if (!object.success) return { problem: `${name}: this is neither a token nor a group`, inside: [] };
  if (!('$value' in object.data)) return { inside: Object.entries(object.data).map(([key, child]) => ({ place: [...place, key], member: child })) };
  const token = tokenSchema.safeParse(object.data);
  return token.success ? { inside: [] } : { problem: `${name}: ${z.prettifyError(token.error)}`, inside: [] };
}

// The first member of the file, in its order, that is not what the tree takes, and what is wrong with it. The schema of the tree says that a tree is wrong, and a
// union of a token and a group cannot say where, so this goes through the members again with the schema of a token. It works through the groups with a stack of its own.
function firstProblem(root: Json): string | undefined {
  const pending: Place[] = [{ place: [], member: root }];
  for (let next = pending.pop(); next !== undefined; next = pending.pop()) {
    const { problem, inside } = inspect(next);
    if (problem !== undefined) return problem;
    // The stack gives the last one pushed first, so the members go on it from the end.
    pending.push(...inside.reverse());
  }
  return undefined;
}

// The schema follows the groups of a file by calls, so a file whose groups are nested very deep (no token file is) would end the call stack. That is refused with the name of the file.
function safeParsed(data: ReturnType<typeof jsonValue>, file: string) {
  try {
    return tokenTreeSchema.safeParse(data);
  } catch (error) {
    if (error instanceof RangeError) throw new BuilderError(`${file}: the groups are nested too deep to read`);
    throw error;
  }
}

/** The token tree of a file as a typed value, from its text. `file` is the path of the file from the work directory and starts the message of an error. Text that is not JSON, or data that does not parse, is a builder error that names the file, the member, and the problem. */
export function parseTokenTree(text: string, file: string): TokenTree {
  const data = jsonValue(text, file);
  const result = safeParsed(data, file);
  if (result.success) return result.data;
  throw new BuilderError(`${file}: ${firstProblem(jsonSchema.parse(data)) ?? z.prettifyError(result.error)}`);
}

function textOf(workDir: string, file: string): string {
  try {
    return fs.readFileSync(path.join(workDir, file), 'utf8');
  } catch (error) {
    throw new BuilderError(`${file}: ${messageOf(error)}`);
  }
}

/** The token tree of a file of the work directory, by the path of the file from it (one of listTokenFiles). A file that is missing, is not JSON, or does not parse is a builder error that names the file. */
export const readTokenTree = (workDir: string, file: string): TokenTree => parseTokenTree(textOf(workDir, file), file);

/** The merged token tree of a theme of the work directory (DESIGN_TOKENS), which the CDN step wrote. A file that is missing, is not JSON, or does not parse is a builder error that names the file. */
export const readDesignTokens = (workDir: string, theme: 'light' | 'dark'): TokenTree => readTokenTree(workDir, DESIGN_TOKENS[theme]);

/** The text of a token file for a tree, the way the engines write it. The tree is checked first: a tree that does not parse is a builder error that names `file` (a path from the work directory), the member, and the problem, and nothing is written from it. */
export function tokenTreeText(tree: TokenTree, file: string): string {
  const text = `${JSON.stringify(tree, null, 2)}\n`;
  parseTokenTree(text, file);
  return text;
}

/**
 * The source token files of the work directory (every file that ends with `.tokens.json` under foundations/tokens) as paths from the work directory with `/`,
 * in the order of the names: a folder is gone through at the place of its name among the files, so the order is the same on every machine and every run.
 * A work directory with no such folder is a builder error.
 */
export function listTokenFiles(workDir: string): string[] {
  try {
    return listFiles(path.join(workDir, TOKEN_SOURCES), (file) => file.endsWith(TOKEN_FILE_END)).map((file) => path.relative(workDir, file).split(path.sep).join('/'));
  } catch (error) {
    throw new BuilderError(`${TOKEN_SOURCES}: ${messageOf(error)}`);
  }
}
