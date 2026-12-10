import type { z } from 'zod';
import type { NormalizedConfig } from './config.ts';
import type { makePalette } from './palette.mjs';
import type { buildSemanticColor } from './semantic-color.ts';
import type { Registry } from './registry.mjs';
import type { TokenRoles } from '../../pipeline/token-roles.ts';

/** The data that the template receives from the token engines: the colors, the families, the fonts, the icons, the band, the theme, and the actions. */
export function buildData(
  cfg: NormalizedConfig,
  parts: { readonly files: ReadonlyMap<string, string>; readonly palette: ReturnType<typeof makePalette>; readonly semantic: ReturnType<typeof buildSemanticColor>; readonly registry: Registry; readonly tokenRoles: TokenRoles },
): z.infer<ReturnType<typeof z.json>>;
