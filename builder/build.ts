// The builder of the library: it reads a config, makes the token files with the engines, and writes what the components import, in src/generated. The
// Stencil build then compiles, tree-shakes, and minifies the library from src. Usage: node builder/build.ts [config.json]. Without a file the config is {}.
import fs from 'node:fs';
import path from 'node:path';
import { configSchema } from './config/schema.ts';
import type { Config } from './config/schema.ts';
import { elementsSheet } from './builders/elements/elements-sheet.ts';
import { readItemSheets } from './builders/elements/read-item-sheets.ts';
import { copySource } from './builders/prefix/copy-source.ts';
import { renamePrefix } from './builders/prefix/rename.ts';
import { buildPalette, PALETTE_CHOICES_FILE } from './builders/palette/build-palette.ts';
import { buildTokens } from './builders/tokens/build-tokens.ts';
import { bandImageRule } from './builders/values/band-image.ts';
import { infoScaleRule } from './builders/values/scale-alias.ts';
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
// The prefix the source of the library is written with.
const SOURCE_PREFIX = 'bx';
const SOURCE = path.join(ROOT, 'src');
// What tells the Stencil build which source to compile: the source itself, or its copy with the prefix of the config.
const SOURCE_CHOICE = path.join(WORK, 'source.json');

// The source that the Stencil build compiles. A config with the prefix of the source compiles the source. Any other prefix compiles a copy of it,
// in the work folder, with the prefix renamed, and with a tsconfig of its own that takes the copy.
function prepareSource(prefix: string): void {
  if (prefix === SOURCE_PREFIX) return;
  const copy = path.join(WORK, 'src');
  copySource(SOURCE, copy, { from: SOURCE_PREFIX, to: prefix });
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
  const tokenFiles = writeAll(WORK, tokens.files).filter((file) => file.endsWith('.tokens.json'));
  const outputs = await buildTokens(tokenFiles, { prefix: config.prefix, space: tokenOf(tokenRoles, 'tokens.space') });
  removeInside(ROOT, GENERATED);
  const values = buildValues(config, tokens.data);
  const palette = buildPalette(tokens.data, { prefix: config.prefix, choicesText: registry.text(PALETTE_CHOICES_FILE) });
  const css = (await transform(outputs.css + bandImageRule(tokens.data, config.prefix) + infoScaleRule(values, config.prefix) + palette.css, { loader: 'css', minify: true })).code;
  const elements = (await transform(renamePrefix(elementsSheet({ prefix: SOURCE_PREFIX, tokens: css, ...readItemSheets(path.join(SOURCE, 'components')) }), SOURCE_PREFIX, config.prefix), { loader: 'css', minify: true })).code;
  const emails = layoutTemplates(readEmailTemplates(path.join(SOURCE, 'email', 'templates')), values.band.count);
  writeAll(GENERATED, new Map([['tokens.css', css], ['elements.css', elements], ['custom-media.css', outputs.customMedia], ['tokens.mjs', outputs.mjs], ['tokens.d.mts', outputs.dts], ['values.ts', valuesModule(values)], ['palette-shadow.css', palette.shadowCss], ['palette.ts', paletteModule(palette.offered)], ['email-templates.ts', emailTemplatesModule(emails)]]));
  writeAll(WORK, new Map([['email/index.d.ts', emailModuleTypes(emails)]]));
  prepareSource(config.prefix);
  for (const line of tokens.report) console.log(line);
}

await main();
