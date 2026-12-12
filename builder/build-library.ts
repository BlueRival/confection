// The step before the Stencil build: from a config it makes the token files with the engines and writes what the components import, in src/generated,
// the fonts, the types of the email module and the items of the library in the work folder, and, for a config whose names are not the names of the source, the copy of the
// source that the Stencil build compiles. Every folder it writes is under the root given.
import fs from 'node:fs';
import path from 'node:path';
import type { Config } from './config/schema.ts';
import { elementsSheet } from './builders/elements/elements-sheet.ts';
import { readItemSheets } from './builders/elements/read-item-sheets.ts';
import { classesOf } from './builders/describe/source-items.ts';
import { readSourceItems } from './builders/describe/read-source-items.ts';
import { SOURCE_ITEMS_FILE } from './boundaries/library-description.ts';
import type { SourceItems } from './boundaries/library-description.ts';
import { copySource } from './builders/prefix/copy-source.ts';
import { hasTermRenames, renameTermPath, renameTerms } from './builders/prefix/rename-terms.ts';
import type { Terms } from './builders/prefix/rename-terms.ts';
import { leavesOut, leftOutOf } from './builders/prefix/left-out.ts';
import type { LeftOutSource } from './builders/prefix/left-out.ts';
import { hideNames } from './builders/obfuscate/hide-names.ts';
import { renamePrefix } from './builders/prefix/rename.ts';
import { hasRenames, renameFamilies, renamesOf } from './builders/prefix/rename-families.ts';
import type { Renames } from './builders/prefix/rename-families.ts';
import { CODE_COLOR_CHOICES_FILE, parseCodeColorChoices } from './boundaries/code-color-choices.ts';
import { buildPalette, PALETTE_CHOICES_FILE } from './builders/palette/build-palette.ts';
import type { PaletteOutput } from './builders/palette/build-palette.ts';
import { codeColorsCss, describeCodeColors, surfaceTokenOf } from './builders/palette/code-colors.ts';
import type { CodeColorsSource } from './builders/palette/code-colors.ts';
import { buildTokens } from './builders/tokens/build-tokens.ts';
import type { TokenOutputs } from './builders/tokens/build-tokens.ts';
import { bandImageOf, bandImageRule } from './builders/values/band-image.ts';
import { INFO_SCALE_ITEM, INFO_SCALE_SHEET, infoScaleSheet } from './builders/values/scale-alias.ts';
import { ICON_SHEET, iconSheet, readIconStyle } from './builders/icons/icon-sheet.ts';
import { ICON_PATHS } from '../src/shared/icon/icon-paths.ts';
import { FONTS_FOLDER, fontFamiliesOf, writeFonts } from './builders/fonts/font-files.ts';
import { buildValues, paletteModule, valuesModule } from './builders/values/build-values.ts';
import { generateTokens } from './lib/engines/index.ts';
import { registryOf } from './lib/engines/registry.ts';
import type { Registry } from './lib/engines/registry.ts';
import { STOCK_FOLDER } from './pipeline/stock-folder.ts';
import { parseTokenRoles, tokenOf } from './pipeline/token-roles.ts';
import { removeInside } from './pipeline/remove-tree.ts';
import { transform } from 'esbuild';
import { emailModuleTypes, emailTemplatesModule, layoutTemplates } from './builders/email/email-templates.ts';
import type { TemplateFiles } from './builders/email/email-templates.ts';
import { readEmailTemplates } from './builders/email/read-email-templates.ts';


// How the names of the files end that are beside the source and are not part of what a build compiles: a spec file and a test file test the source, and a file of
// samples holds the element as a page would use it.
const BESIDE_THE_SOURCE = ['.spec.ts', '.test.ts', '.samples.ts', '.guidance.md'];

// The prefix the source of the library is written with.
const SOURCE_PREFIX = 'bx';
// The tsconfig that compiles the copy of the source. It sits in the root of the library, so Stencil and TypeScript read its "include" alike.
const COPY_TSCONFIG = 'tsconfig.build.json';
// What tells every compiler whether to write source maps. The tsconfigs of the wrappers extend it; the Stencil build and the step after it read it.
const SOURCE_MAPS = 'source-maps.tsconfig.json';
// What tells the Stencil build and the step after it whether to minify the scripts.
const MINIFY = 'minify.json';
const sourceMapsTsconfig = (on: boolean): string => `${JSON.stringify({ compilerOptions: on ? { sourceMap: true, inlineSources: true } : {} })}\n`;

/** The folders and files of a build under the root of the library. */
function foldersOf(root: string) {
  const source = path.join(root, 'src');
  const work = path.join(root, '.build');
  const components = path.join(source, 'components');
  return {
    root,
    source,
    components,
    // The token files of the last build, which Style Dictionary reads. Not part of the library.
    work,
    // What the components import.
    generated: path.join(source, 'generated'),
    // What a build delivers. Every build starts with none of it, so nothing of an earlier config is left in it.
    dist: path.join(root, 'dist'),
    // The types of the tags, which the Stencil build writes from the components. A copy of the source gets its own from its build, in its own names.
    tagTypes: path.join(source, 'components.d.ts'),
    // What tells the Stencil build which source to compile: the source itself, or its copy in the names of the config.
    sourceChoice: path.join(work, 'source.json'),
    // The stylesheet whose background is the surface that code stands on.
    codeBlockSheet: path.join(components, 'content', 'code-block', 'code-block.css'),
  } as const;
}
type Folders = ReturnType<typeof foldersOf>;

/** The names of a config: its prefix, its color families, and its words. */
interface Names {
  readonly prefix: string;
  readonly families: Renames;
  readonly terms: Terms;
}

// The text of a source file or a stylesheet in the names of a config: its words, then its color families, then its prefix.
const renamed = (text: string, names: Names): string => renamePrefix(renameFamilies(renameTerms(text, names.terms), names.families), SOURCE_PREFIX, names.prefix);

// The source that the Stencil build compiles. A config with the prefix, the color families and the words of the source, and with every item, compiles
// the source. Any other config, and one that asks for an obfuscated library, compiles a copy of it, in the work folder, in its own names and without
// the items it leaves out, and with the tsconfig that takes the copy. The generated files are written in the names of the config, so they are copied as they are.
function prepareSource(at: Folders, names: Names, brand: LeftOutSource, obfuscate: boolean): void {
  if (!obfuscate && names.prefix === SOURCE_PREFIX && !hasRenames(names.families) && !hasTermRenames(names.terms) && !leavesOut(brand)) return;
  const copy = path.join(at.work, 'src');
  const leftOut = leftOutOf(brand, at.components);
  copySource(at.source, copy, { rename: (text) => (obfuscate ? hideNames(renamed(text, names)) : renamed(text, names)), renamePath: (relative) => renameTermPath(relative, names.terms), asIs: at.generated, isLeftOut: (file) => file === at.tagTypes || BESIDE_THE_SOURCE.some((end) => file.endsWith(end)) || leftOut(file) });
  fs.writeFileSync(at.sourceChoice, `${JSON.stringify({ srcDir: path.relative(at.root, copy), tsconfig: COPY_TSCONFIG })}\n`);
}

function writeAll(folder: string, files: ReadonlyMap<string, string>): string[] {
  return [...files].map(([name, text]) => {
    const file = path.join(folder, name);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, text);
    return file;
  });
}

// What the colors of code are made from: the palette, the values of the tokens, and the surface that the stylesheet of the code block names.
function codeColorsSource(at: Folders, prefix: string, { outputs, palette, registry }: { readonly outputs: TokenOutputs; readonly palette: PaletteOutput; readonly registry: Registry }): CodeColorsSource {
  return {
    prefix,
    roles: { primary: palette.primary, neutral: palette.neutral },
    surface: surfaceTokenOf(fs.readFileSync(at.codeBlockSheet, 'utf8'), SOURCE_PREFIX, Object.keys(outputs.light)),
    light: outputs.light,
    dark: outputs.dark,
    choices: parseCodeColorChoices(registry.text(CODE_COLOR_CHOICES_FILE)),
  };
}

// The email layouts of a config: the templates of the source in its words, each with its shared parts put in.
function emailLayouts(at: Folders, config: Config, bandCount: number): TemplateFiles {
  const files = Object.entries(readEmailTemplates(path.join(at.source, 'email', 'templates'))).map(([name, text]) => [name, renameTerms(text, config.terms)]);
  return layoutTemplates(Object.fromEntries(files), bandCount);
}

/** Builds what the Stencil build needs for the config, under the root of the library. Gives the lines that the engines report. */
export async function buildLibrary(root: string, config: Config): Promise<readonly string[]> {
  const at = foldersOf(root);
  const registry = registryOf(STOCK_FOLDER);
  const tokenRoles = parseTokenRoles(registry.text('token-roles.json'));
  const tokens = generateTokens(config, { templatePrefix: SOURCE_PREFIX, registry, tokenRoles });
  removeInside(at.root, at.work);
  removeInside(at.root, at.dist);
  const tokenFiles = writeAll(at.work, tokens.files).filter((file) => file.endsWith('.tokens.json'));
  const outputs = await buildTokens(tokenFiles, { prefix: config.prefix, space: tokenOf(tokenRoles, 'tokens.space') });
  removeInside(at.root, at.generated);
  const values = buildValues(config, tokens.data);
  const palette = buildPalette(tokens.data, { prefix: config.prefix, choicesText: registry.text(PALETTE_CHOICES_FILE) });
  const codeColors = codeColorsSource(at, config.prefix, { outputs, palette, registry });
  const bandImage = bandImageOf(tokens.data, config.prefix);
  // The custom properties of a config as one minified stylesheet: the tokens, the picture of the band, the palette, and the colors of code.
  const css = (await transform(outputs.css + bandImageRule(bandImage) + palette.css + codeColorsCss(codeColors), { loader: 'css', minify: true })).code;
  const infoScale = infoScaleSheet(values, config.prefix);
  const isLeftOut = leftOutOf(values.brand, at.components);
  const sheets = readItemSheets(at.components, isLeftOut);
  const names: Names = { prefix: config.prefix, families: renamesOf(tokens.data), terms: config.terms };
  const inNames = (text: string): string => renamed(text, names);
  const elements = (await transform(elementsSheet({ prefix: config.prefix, tokens: css, base: inNames(sheets.base), items: [...sheets.items.map(inNames), infoScale] }), { loader: 'css', minify: true })).code;
  const emails = emailLayouts(at, config, values.band.count);
  const icons = iconSheet(config.prefix, Object.entries(ICON_PATHS), readIconStyle(outputs.light));
  writeAll(at.generated, new Map([['tokens.css', css], ['elements.css', elements], ['custom-media.css', outputs.customMedia], ['tokens.mjs', outputs.mjs], ['tokens.d.mts', outputs.dts], ['values.ts', valuesModule(values)], ['palette-shadow.css', palette.shadowCss], [INFO_SCALE_SHEET, infoScale], [ICON_SHEET, icons], ['palette.ts', paletteModule(palette.offered)], ['email-templates.ts', emailTemplatesModule(emails)]]));
  const written = new Map([[INFO_SCALE_ITEM, infoScale]]);
  const tokenNames = new Map(outputs.described.map(({ name, property }) => [property, name]));
  const described: SourceItems = {
    prefix: config.prefix,
    baseClasses: classesOf([inNames(sheets.base)], config.prefix),
    icons: Object.keys(ICON_PATHS),
    tokens: outputs.described,
    palette: palette.colors,
    codeColors: describeCodeColors(codeColors),
    ...(bandImage && { bandImage }),
    items: await readSourceItems(at.components, { prefix: config.prefix, rename: inNames, renamePath: (relative) => renameTermPath(relative, config.terms), isLeftOut, written, tokens: tokenNames }),
  };
  writeAll(at.work, new Map([[SOURCE_ITEMS_FILE, JSON.stringify(described)], ['email/index.d.ts', emailModuleTypes(emails)], [SOURCE_MAPS, sourceMapsTsconfig(config.sourceMaps)], [MINIFY, `${JSON.stringify({ minify: config.minify })}\n`]]));
  writeFonts(fontFamiliesOf(tokens.data), path.join(STOCK_FOLDER, 'fonts'), path.join(at.work, FONTS_FOLDER));
  prepareSource(at, names, values.brand, config.obfuscate);
  return tokens.report;
}
