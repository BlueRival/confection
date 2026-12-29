// The brand file of someone who starts with nothing.
import type { Brand } from './brand-file.ts';

/** The color that a new brand file starts with. */
export const FIRST_COLOR = '#2557D6';

export const NEW_BRAND: Brand = {
  schema: 1,
  name: 'My brand',
  color: { seeds: { from: 'keys', keys: [{ hex: FIRST_COLOR }] } },
  type: {
    headings: { family: 'Atkinson Hyperlegible Next' },
    body: { family: 'Atkinson Hyperlegible Next' },
    plain: { family: 'Atkinson Hyperlegible Mono' },
  },
  shape: { corners: 4, lines: 'regular', elevation: 'soft' },
};
