// The theme of a config: everything in a built library that follows from its colors, fonts, corners, and lines. It is decided here without a file, so
// the build (make-theme.ts) and the brand builder of the website, which runs in a browser, make the same theme.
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
import { bandStopsOf, bandStopsRule } from './builders/values/band-stops.ts';
import type { KeyUse, ReadLogo } from './lib/engines/derive.ts';
import { generateTokens } from './lib/engines/index.ts';
import type { Registry } from './lib/engines/registry.ts';
import { parseTokenRoles, tokenOf } from './pipeline/token-roles.ts';
import { ICON_PATHS } from '../src/shared/icon/icon-paths.ts';
import type { JsonValue } from './pipeline/schemas.ts';

/** The prefix the source of the library is written with. */
export const SOURCE_PREFIX = 'cf';

/** What a theme is made from besides its config: the stock, the text of the stylesheet whose background is the surface that code stands on, and what reads the logo that a config may take its colors from. */
export interface ThemeSource {
  readonly registry: Registry;
  readonly codeBlockCss: string;
  readonly colorsOfLogo?: ReadLogo;
}

export interface Theme {
  /** What the token engines derived from the config, and the lines they report. */
  readonly data: JsonValue;
  readonly report: readonly string[];
  /** What the pages use each key color of the config for, in their order. Empty for a config without key colors. */
  readonly keyUses: readonly KeyUse[];
  readonly outputs: TokenOutputs;
  readonly palette: PaletteOutput;
  readonly codeColors: CodeColorsSource;
  readonly bandStops: ReturnType<typeof bandStopsOf>;
  /** The custom properties of the config as one stylesheet: the tokens, the picture of the band, the palette, and the colors of code. */
  readonly css: string;
  /** The stylesheet of the icons, drawn in the style of the config. */
  readonly icons: string;
}

/** The theme of a config. */
export function themeOf(config: Config, { registry, codeBlockCss, colorsOfLogo }: ThemeSource): Theme {
  const { prefix, theme } = config;
  const tokenRoles = parseTokenRoles(registry.text('token-roles.json'));
  const { data, files, report, keyUses } = generateTokens(config, { templatePrefix: SOURCE_PREFIX, registry, tokenRoles, colorsOfLogo });
  const outputs = buildTokens(files, { prefix, space: tokenOf(tokenRoles, 'tokens.space'), theme: theme.default });
  const palette = buildPalette(data, { prefix, choicesText: registry.text(PALETTE_CHOICES_FILE) });
  // The colors of code are made from the palette, the values of the tokens, and the surface that the stylesheet of the code block names.
  const codeColors: CodeColorsSource = {
    prefix,
    theme: theme.default,
    roles: { primary: palette.primary, neutral: palette.neutral },
    surface: surfaceTokenOf(codeBlockCss, SOURCE_PREFIX, Object.keys(outputs.light)),
    light: outputs.light,
    dark: outputs.dark,
    choices: parseCodeColorChoices(registry.text(CODE_COLOR_CHOICES_FILE)),
  };
  const bandStops = bandStopsOf(data, prefix);
  return {
    data,
    report: [...report, ...ignoredSettings(config)],
    keyUses,
    outputs,
    palette,
    codeColors,
    bandStops,
    css: outputs.css + bandStopsRule(bandStops) + palette.css + codeColorsCss(codeColors),
    icons: iconSheet(prefix, Object.entries(ICON_PATHS), readIconStyle(outputs.light)),
  };
}
