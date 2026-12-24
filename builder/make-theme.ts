// The theme of a config: everything in a built library that follows from its colors, fonts, corners, and lines. A library that is already built
// shows another brand with the stylesheets of that brand's theme in place of its own, so the theme is made here, apart from the rest of a build.
import fs from 'node:fs';
import path from 'node:path';
import { transform } from 'esbuild';
import { ignoredSettings } from './config/ignored-settings.ts';
import type { Config } from './config/schema.ts';
import { CODE_COLOR_CHOICES_FILE, parseCodeColorChoices } from './boundaries/code-color-choices.ts';
import { iconSheet, readIconStyle } from './builders/icons/icon-sheet.ts';
import { buildPalette, PALETTE_CHOICES_FILE } from './builders/palette/build-palette.ts';
import type { PaletteOutput } from './builders/palette/build-palette.ts';
import { codeColorsCss, surfaceTokenOf } from './builders/palette/code-colors.ts';
import type { CodeColorsSource } from './builders/palette/code-colors.ts';
import { buildTokens } from './builders/tokens/build-tokens.ts';
import type { TokenOutputs } from './builders/tokens/build-tokens.ts';
import { bandImageOf, bandImageRule } from './builders/values/band-image.ts';
import { generateTokens } from './lib/engines/index.ts';
import { registryOf } from './lib/engines/registry.ts';
import { referenceReader } from './pipeline/read-reference.ts';
import { STOCK_FOLDER } from './pipeline/stock-folder.ts';
import { parseTokenRoles, tokenOf } from './pipeline/token-roles.ts';
import { ICON_PATHS } from '../src/shared/icon/icon-paths.ts';
import type { JsonValue } from './pipeline/schemas.ts';

/** The prefix the source of the library is written with. */
export const SOURCE_PREFIX = 'cf';

/** Where a theme is made: the folder its token files are written to, the stylesheet whose background is the surface that code stands on, and the folder that a relative path of the config starts at. */
export interface ThemePlace {
  readonly work: string;
  readonly codeBlockSheet: string;
  readonly references: string;
}

export interface Theme {
  /** What the token engines derived from the config, and the lines they report. */
  readonly data: JsonValue;
  readonly report: readonly string[];
  readonly outputs: TokenOutputs;
  readonly palette: PaletteOutput;
  readonly codeColors: CodeColorsSource;
  readonly bandImage: ReturnType<typeof bandImageOf>;
  /** The custom properties of the config as one minified stylesheet: the tokens, the picture of the band, the palette, and the colors of code. */
  readonly css: string;
  /** The stylesheet of the icons, drawn in the style of the config. */
  readonly icons: string;
}

/** Writes each file of `files` under `folder`, and gives the paths. */
export function writeAll(folder: string, files: ReadonlyMap<string, string>): string[] {
  return [...files].map(([name, text]) => {
    const file = path.join(folder, name);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, text);
    return file;
  });
}

/** Makes the theme of a config. */
export async function makeTheme(config: Config, at: ThemePlace): Promise<Theme> {
  const { prefix, theme } = config;
  const registry = registryOf(STOCK_FOLDER);
  const tokenRoles = parseTokenRoles(registry.text('token-roles.json'));
  const { data, files, report } = generateTokens(config, {
    templatePrefix: SOURCE_PREFIX,
    registry,
    tokenRoles,
    readReference: referenceReader(at.references),
  });
  const tokenFiles = writeAll(at.work, files).filter((file) => file.endsWith('.tokens.json'));
  const outputs = buildTokens(tokenFiles, { prefix, space: tokenOf(tokenRoles, 'tokens.space'), theme: theme.default });
  const palette = buildPalette(data, { prefix, choicesText: registry.text(PALETTE_CHOICES_FILE) });
  // The colors of code are made from the palette, the values of the tokens, and the surface that the stylesheet of the code block names.
  const codeColors: CodeColorsSource = {
    prefix,
    theme: theme.default,
    roles: { primary: palette.primary, neutral: palette.neutral },
    surface: surfaceTokenOf(fs.readFileSync(at.codeBlockSheet, 'utf8'), SOURCE_PREFIX, Object.keys(outputs.light)),
    light: outputs.light,
    dark: outputs.dark,
    choices: parseCodeColorChoices(registry.text(CODE_COLOR_CHOICES_FILE)),
  };
  const bandImage = bandImageOf(data, prefix);
  const css = (await transform(outputs.css + bandImageRule(bandImage) + palette.css + codeColorsCss(codeColors), { loader: 'css', minify: true }))
    .code;
  return {
    data,
    report: [...report, ...ignoredSettings(config)],
    outputs,
    palette,
    codeColors,
    bandImage,
    css,
    icons: iconSheet(prefix, Object.entries(ICON_PATHS), readIconStyle(outputs.light)),
  };
}
