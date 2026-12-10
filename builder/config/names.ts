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

/** The names that a brand color may not have: the group of the band stops and the group of source values. */
export const RESERVED_BRAND_NAMES = ['spectrum', 'official'] as const;
