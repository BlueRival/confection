// The theme of a config, made in a build: from the stock and the files on this computer, with its stylesheet minified. A library that is already built
// shows another brand with the stylesheets of that brand's theme in place of its own, so the theme is made apart from the rest of a build.
import fs from 'node:fs';
import path from 'node:path';
import { transform } from 'esbuild';
import type { Config } from './config/schema.ts';
import { seedsFromLogo } from './lib/engines/logo-seeds.ts';
import { registryOf } from './lib/engines/stock-registry.ts';
import { referenceReader } from './pipeline/read-reference.ts';
import { STOCK_FOLDER } from './pipeline/stock-folder.ts';
import { themeOf } from './theme.ts';
import type { Theme } from './theme.ts';

/** The files a theme is made from: the stylesheet whose background is the surface that code stands on, and the folder that a relative path of the config starts at. */
export interface ThemePlace {
  readonly codeBlockSheet: string;
  readonly references: string;
}

/** Writes each file of `files` under `folder`. */
export function writeAll(folder: string, files: ReadonlyMap<string, string>): void {
  for (const [name, text] of files) {
    const file = path.join(folder, name);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, text);
  }
}

/** Makes the theme of a config. */
export async function makeTheme(config: Config, at: ThemePlace): Promise<Theme> {
  const read = referenceReader(at.references);
  const theme = themeOf(config, {
    registry: registryOf(STOCK_FOLDER),
    codeBlockCss: fs.readFileSync(at.codeBlockSheet, 'utf8'),
    colorsOfLogo: (reference) => seedsFromLogo(read(reference)),
  });
  const { code } = await transform(theme.css, { loader: 'css', minify: true });
  return { ...theme, css: code };
}
