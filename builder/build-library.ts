// The step before the Stencil build: from a config it makes the token files with the engines and writes what the components import, in src/generated,
// the fonts, the types of the email module and the items of the library in the work folder, and, for a config whose names are not the names of the source, the copy of the
// source that the Stencil build compiles. Every folder it writes is under the root given.
import fs from 'node:fs';
import path from 'node:path';
import type { Config } from './config/schema.ts';
import { elementsSheet } from './builders/elements/elements-sheet.ts';
import { readItemSheets } from './builders/elements/read-item-sheets.ts';
import { classesOf } from './builders/describe/source-items.ts';
import { readExamples, readSourceItems } from './builders/describe/read-source-items.ts';
import { SOURCE_ITEMS_FILE } from './boundaries/library-description.ts';
import type { SourceItems } from './boundaries/library-description.ts';
import { copySource } from './builders/prefix/copy-source.ts';
import { hasTermRenames, renameTermPath, renameTerms } from './builders/prefix/rename-terms.ts';
import type { Terms } from './builders/prefix/rename-terms.ts';
import { hideNames } from './builders/obfuscate/hide-names.ts';
import { renamePrefix } from './builders/prefix/rename.ts';
import { hasRenames, renameFamilies, renamesOf } from './builders/prefix/rename-families.ts';
import type { Renames } from './builders/prefix/rename-families.ts';
import { describeCodeColors } from './builders/palette/code-colors.ts';
import { INFO_SCALE_ITEM, INFO_SCALE_SHEET, infoScaleSheet } from './builders/values/scale-alias.ts';
import { ICON_SHEET } from './builders/icons/icon-sheet.ts';
import { ICON_PATHS } from '../src/shared/icon/icon-paths.ts';
import { fontFamiliesOf, writeFonts } from './builders/fonts/font-files.ts';
import { buildValues, paletteModule, valuesModule } from './builders/values/build-values.ts';
import { STOCK_FOLDER } from './pipeline/stock-folder.ts';
import { removeInside } from './pipeline/remove-tree.ts';
import { transform } from 'esbuild';
import { emailModuleTypes, emailTemplatesModule, layoutTemplates } from './builders/email/email-templates.ts';
import type { TemplateFiles } from './builders/email/email-templates.ts';
import { readEmailTemplates } from './builders/email/read-email-templates.ts';
import { makeTheme, SOURCE_PREFIX, writeAll } from './make-theme.ts';

// How the names of the files end that are beside the source and are not part of what a build compiles: a spec file and a test file test the source, and a file of
// samples and an example hold elements as a page would use them. The tsconfig.json of the folder is for editors and the linter, and extends a file outside the source.
const BESIDE_THE_SOURCE = ['.spec.ts', '.test.ts', '.samples.ts', '.example.ts', '.guidance.md', 'tsconfig.json'];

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
    // The token files of the last build, which the token step reads. Not part of the library.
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
const renamed = (text: string, names: Names): string =>
  renamePrefix(renameFamilies(renameTerms(text, names.terms), names.families), SOURCE_PREFIX, names.prefix);

// The source that the Stencil build compiles. A config with the prefix, the color families and the words of the source compiles the
// source. Any other config, and one that asks for an obfuscated library, compiles a copy of it, in the work folder, in its own names, and with the
// tsconfig that takes the copy. The generated files are written in the names of the config, so they are copied as they are.
function prepareSource(at: Folders, names: Names, obfuscate: boolean): void {
  if (!obfuscate && names.prefix === SOURCE_PREFIX && !hasRenames(names.families) && !hasTermRenames(names.terms)) {
    return;
  }
  const copy = path.join(at.work, 'src');
  copySource(at.source, copy, {
    rename: (text) => (obfuscate ? hideNames(renamed(text, names)) : renamed(text, names)),
    renamePath: (relative) => renameTermPath(relative, names.terms),
    asIs: at.generated,
    isLeftOut: (file) => file === at.tagTypes || BESIDE_THE_SOURCE.some((end) => file.endsWith(end)),
  });
  fs.writeFileSync(at.sourceChoice, `${JSON.stringify({ srcDir: path.relative(at.root, copy), tsconfig: COPY_TSCONFIG })}\n`);
}

// The email layouts of a config: the templates of the source in its words, each with its shared parts put in.
function emailLayouts(at: Folders, config: Config, bandCount: number): TemplateFiles {
  const files = Object.entries(readEmailTemplates(path.join(at.source, 'email', 'templates'))).map(([name, text]) => [
    name,
    renameTerms(text, config.terms),
  ]);
  return layoutTemplates(Object.fromEntries(files), bandCount);
}

/** Builds what the Stencil build needs for the config, under the root of the library. A relative path in the config starts at the folder `references`. Gives the lines that the engines report. */
export async function buildLibrary(root: string, config: Config, references: string): Promise<readonly string[]> {
  const at = foldersOf(root);
  removeInside(at.root, at.work);
  removeInside(at.root, at.dist);
  const { data, report, outputs, palette, codeColors, bandStops, css, icons } = await makeTheme(config, { ...at, references });
  removeInside(at.root, at.generated);
  const values = buildValues(config, data);
  const infoScale = infoScaleSheet(values, config.prefix);
  const sheets = readItemSheets(at.components);
  const names: Names = { prefix: config.prefix, families: renamesOf(data), terms: config.terms };
  const inNames = (text: string): string => renamed(text, names);
  const elements = (
    await transform(
      elementsSheet({ prefix: config.prefix, tokens: css, base: inNames(sheets.base), items: [...sheets.items.map(inNames), infoScale] }),
      { loader: 'css', minify: true },
    )
  ).code;
  const emails = emailLayouts(at, config, values.band.count);
  writeAll(
    at.generated,
    new Map([
      ['tokens.css', css],
      ['elements.css', elements],
      ['custom-media.css', outputs.customMedia],
      ['tokens.mjs', outputs.mjs],
      ['tokens.d.mts', outputs.dts],
      ['values.ts', valuesModule(values)],
      ['palette-shadow.css', palette.shadowCss],
      [INFO_SCALE_SHEET, infoScale],
      [ICON_SHEET, icons],
      ['palette.ts', paletteModule(palette.offered)],
      ['email-templates.ts', emailTemplatesModule(emails)],
    ]),
  );
  const written = new Map([[INFO_SCALE_ITEM, infoScale]]);
  const tokenNames = new Map(outputs.described.map(({ name, property }) => [property, name]));
  const described: SourceItems = {
    prefix: config.prefix,
    ...(config.name !== undefined && { name: config.name }),
    baseClasses: classesOf([inNames(sheets.base)], config.prefix),
    icons: Object.keys(ICON_PATHS),
    tokens: outputs.described,
    palette: palette.colors,
    codeColors: describeCodeColors(codeColors),
    ...(bandStops && { bandStops }),
    items: await readSourceItems(at.components, {
      prefix: config.prefix,
      rename: inNames,
      renamePath: (relative) => renameTermPath(relative, config.terms),
      written,
      tokens: tokenNames,
    }),
    examples: await readExamples(path.join(path.dirname(at.components), 'examples'), inNames),
  };
  writeAll(
    at.work,
    new Map([
      [SOURCE_ITEMS_FILE, JSON.stringify(described)],
      ['email/index.d.ts', emailModuleTypes(emails)],
      [SOURCE_MAPS, sourceMapsTsconfig(config.sourceMaps)],
      [MINIFY, `${JSON.stringify({ minify: config.minify })}\n`],
    ]),
  );
  writeFonts(fontFamiliesOf(data), path.join(STOCK_FOLDER, 'fonts'), at.work);
  prepareSource(at, names, config.obfuscate);
  return report;
}
