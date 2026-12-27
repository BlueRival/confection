// Names that a config may not use for its own things, because the token files use them for something else.

/** The names of groups in the token files. A color family may not be named one of them. */
export const RESERVED_TOKEN_NAMES = [
  'white',
  'black',
  'brand',
  'chart',
  'background',
  'text',
  'border',
  'action',
  'status',
  'dataviz',
  'severity',
  'signature',
  'control',
  'state',
] as const;

/** How the chroma of a color family runs over its grades. `bell`: strongest at the grade of the brand color and lower toward both ends. `muted` and `vivid`: the same, lower or higher at every grade. `even`: that of the brand color at every grade. */
export const RAMP_CHROMAS = ['bell', 'even', 'vivid', 'muted'] as const;
/** What the hue of a color family does over its grades. `none`: it stays. `natural`: lighter grades turn a little toward yellow and darker ones toward blue, as colors do in light and in shade. */
export const HUE_DRIFTS = ['none', 'natural'] as const;

/** The names that a brand color may not have: the group of the band stops and the group of source values. */
export const RESERVED_BRAND_NAMES = ['spectrum', 'official'] as const;

/** How the colors that the brand states meet. `none`: each stands alone. `gradient`: one runs into the next. `stripes`: they stand side by side. */
export const BLENDS = ['none', 'gradient', 'stripes'] as const;

/** The colors of the whole system that a brand can state for a theme. */
export const PALETTE_COLORS = [
  'page',
  'surface',
  'raised',
  'quiet',
  'brand',
  'text',
  'mutedText',
  'line',
  'outline',
  'primary',
  'onPrimary',
  'selected',
  'accent',
  'success',
  'warning',
  'error',
  'info',
] as const;
