// The builder of the library: it reads a config, makes the token files with the engines, and writes what the components import, in src/generated. The
// Stencil build then compiles, tree-shakes, and minifies the library from src. Usage: node builder/build.ts [config.json]. Without a file the config is {}.
import fs from 'node:fs';
import path from 'node:path';
import { configSchema } from './config/schema.ts';
import type { Config } from './config/schema.ts';
import { elementsSheet } from './builders/elements/elements-sheet.ts';
import { readItemSheets } from './builders/elements/read-item-sheets.ts';
import { copySource } from './builders/prefix/copy-source.ts';
import { hasTermRenames, renameTermPath, renameTerms } from './builders/prefix/rename-terms.ts';
import type { Terms } from './builders/prefix/rename-terms.ts';
import { leavesOut, leftOutOf } from './builders/prefix/left-out.ts';
import type { LeftOutSource } from './builders/prefix/left-out.ts';
import { renamePrefix } from './builders/prefix/rename.ts';
import { hasRenames, renameFamilies, renamesOf } from './builders/prefix/rename-families.ts';
import type { Renames } from './builders/prefix/rename-families.ts';
import { CODE_COLOR_CHOICES_FILE, parseCodeColorChoices } from './boundaries/code-color-choices.ts';
import { buildPalette, PALETTE_CHOICES_FILE } from './builders/palette/build-palette.ts';
import { codeColorsCss, surfaceTokenOf } from './builders/palette/code-colors.ts';
import { buildTokens } from './builders/tokens/build-tokens.ts';
import { bandImageRule } from './builders/values/band-image.ts';
import { INFO_SCALE_SHEET, infoScaleSheet } from './builders/values/scale-alias.ts';
import { ICON_SHEET, iconSheet, readIconStyle } from './builders/icons/icon-sheet.ts';
import { ICON_PATHS } from '../src/shared/icon-paths.ts';
import { FONTS_FOLDER, fontFamiliesOf, writeFonts } from './builders/fonts/font-files.ts';
import { buildValues, paletteModule, valuesModule } from './builders/values/build-values.ts';
import { generateTokens } from './lib/engines/index.ts';
import { registryOf } from './lib/engines/registry.ts';
import { STOCK_FOLDER } from './pipeline/stock-folder.ts';
import { parseTokenRoles, tokenOf } from './pipeline/token-roles.ts';
import { removeInside } from './pipeline/remove-tree.ts';
import { transform } from 'esbuild';
import { emailModuleTypes, emailTemplatesModule, layoutTemplates } from './builders/email/email-templates.ts';
import { readEmailTemplates } from './builders/email/read-email-templates.ts';

const ROOT = path.resolve(import.meta.dirname, '..');
// The token files of the last build, which Style Dictionary reads. Not part of the library.
const WORK = path.join(ROOT, '.build');
// What the components import.
const GENERATED = path.join(ROOT, 'src', 'generated');
// What a build delivers. Every build starts with none of it, so nothing of an earlier config is left in it.
const DIST = path.join(ROOT, 'dist');
// The prefix the source of the library is written with.
const SOURCE_PREFIX = 'bx';
const SOURCE = path.join(ROOT, 'src');
const COMPONENTS = path.join(SOURCE, 'components');
// The types of the tags, which the Stencil build writes from the components. A copy of the source gets its own from its build, in its own names.
const TAG_TYPES = path.join(SOURCE, 'components.d.ts');
// What tells the Stencil build which source to compile: the source itself, or its copy with the prefix of the config.
const SOURCE_CHOICE = path.join(WORK, 'source.json');
// The stylesheet whose background is the surface that code stands on.
const CODE_BLOCK_SHEET = path.join(COMPONENTS, 'content', 'code-block', 'code-block.css');

// The text of a source file or a stylesheet in the names of a config: its color families, then its prefix.
/** The names of a config: its prefix, its color families, and its words. */
interface Names {
  readonly prefix: string;
  readonly families: Renames;
  readonly terms: Terms;
}

const renamed = (text: string, names: Names): string => renamePrefix(renameFamilies(renameTerms(text, names.terms), names.families), SOURCE_PREFIX, names.prefix);

// The source that the Stencil build compiles. A config with the prefix and the color families of the source, and with every item, compiles the
// source. Any other config compiles a copy of it, in the work folder, with both renamed and without the items it leaves out, and with a tsconfig of
// its own that takes the copy. The generated files are written in the names of the config, so they are copied as they are.
function prepareSource(names: Names, brand: LeftOutSource): void {
  if (names.prefix === SOURCE_PREFIX && !hasRenames(names.families) && !hasTermRenames(names.terms) && !leavesOut(brand)) return;
  const copy = path.join(WORK, 'src');
  const leftOut = leftOutOf(brand, COMPONENTS);
  copySource(SOURCE, copy, { rename: (text) => renamed(text, names), renamePath: (relative) => renameTermPath(relative, names.terms), asIs: GENERATED, isLeftOut: (file) => file === TAG_TYPES || leftOut(file) });
  fs.writeFileSync(path.join(WORK, 'tsconfig.json'), `${JSON.stringify({ extends: '../tsconfig.json', include: ['src'] }, null, 2)}\n`);
  fs.writeFileSync(SOURCE_CHOICE, `${JSON.stringify({ srcDir: path.relative(ROOT, copy), tsconfig: path.relative(ROOT, path.join(WORK, 'tsconfig.json')) })}\n`);
}

function readConfig(file: string | undefined): Config {
  const raw: unknown = file === undefined ? {} : JSON.parse(fs.readFileSync(file, 'utf8'));
  const result = configSchema.safeParse(raw);
  if (!result.success) throw new Error(`The config is not valid:\n${result.error.issues.map((issue) => `  ${issue.path.join('.') || '(top)'}: ${issue.message}`).join('\n')}`);
  return result.data;
}

function writeAll(folder: string, files: ReadonlyMap<string, string>): string[] {
  return [...files].map(([name, text]) => {
    const file = path.join(folder, name);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, text);
    return file;
  });
}

async function main(): Promise<void> {
  const config = readConfig(process.argv[2]);
  const registry = registryOf(STOCK_FOLDER);
  const tokenRoles = parseTokenRoles(registry.text('token-roles.json'));
  const tokens = generateTokens(config, { templatePrefix: SOURCE_PREFIX, registry, tokenRoles });
  removeInside(ROOT, WORK);
  removeInside(ROOT, DIST);
  const tokenFiles = writeAll(WORK, tokens.files).filter((file) => file.endsWith('.tokens.json'));
  const outputs = await buildTokens(tokenFiles, { prefix: config.prefix, space: tokenOf(tokenRoles, 'tokens.space') });
  removeInside(ROOT, GENERATED);
  const values = buildValues(config, tokens.data);
  const palette = buildPalette(tokens.data, { prefix: config.prefix, choicesText: registry.text(PALETTE_CHOICES_FILE) });
  const codeColors = codeColorsCss({
    prefix: config.prefix,
    roles: { primary: palette.primary, neutral: palette.neutral },
    surface: surfaceTokenOf(fs.readFileSync(CODE_BLOCK_SHEET, 'utf8'), SOURCE_PREFIX, Object.keys(outputs.light)),
    light: outputs.light,
    dark: outputs.dark,
    choices: parseCodeColorChoices(registry.text(CODE_COLOR_CHOICES_FILE)),
  });
  const css = (await transform(outputs.css + bandImageRule(tokens.data, config.prefix) + palette.css + codeColors, { loader: 'css', minify: true })).code;
  const infoScale = infoScaleSheet(values, config.prefix);
  const families = renamesOf(tokens.data);
  const sheets = readItemSheets(COMPONENTS, leftOutOf(values.brand, COMPONENTS));
  const names: Names = { prefix: config.prefix, families, terms: config.terms };
  const inNames = (text: string): string => renamed(text, names);
  const elements = (await transform(elementsSheet({ prefix: config.prefix, tokens: css, base: inNames(sheets.base), items: [...sheets.items.map(inNames), infoScale] }), { loader: 'css', minify: true })).code;
  const emailFiles = Object.entries(readEmailTemplates(path.join(SOURCE, 'email', 'templates'))).map(([name, text]) => [name, renameTerms(text, config.terms)]);
  const emails = layoutTemplates(Object.fromEntries(emailFiles), values.band.count);
  writeAll(GENERATED, new Map([['tokens.css', css], ['elements.css', elements], ['custom-media.css', outputs.customMedia], ['tokens.mjs', outputs.mjs], ['tokens.d.mts', outputs.dts], ['values.ts', valuesModule(values)], ['palette-shadow.css', palette.shadowCss], [INFO_SCALE_SHEET, infoScale], [ICON_SHEET, iconSheet(config.prefix, Object.entries(ICON_PATHS), readIconStyle(outputs.light))], ['palette.ts', paletteModule(palette.offered)], ['email-templates.ts', emailTemplatesModule(emails)]]));
  writeAll(WORK, new Map([['email/index.d.ts', emailModuleTypes(emails)]]));
  writeFonts(fontFamiliesOf(tokens.data), path.join(STOCK_FOLDER, 'fonts'), path.join(WORK, FONTS_FOLDER));
  prepareSource(names, values.brand);
  for (const line of tokens.report) console.log(line);
}

await main();
