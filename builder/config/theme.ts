// theme, compat, and shape: the small choices of how the design system looks.
import { choice } from './kinds.ts';
import { section } from './structure.ts';

export const theme = section({ default: choice(['dark', 'light']) });

// Settings that exist only to reproduce a reference file byte for byte.
export const compat = section({ fontSizeOrder: choice(['ascending', 'trailing']).optional() });

export const shape = section({
  corners: choice([0, 2, 4, 8, 12, 16, 24]).optional(),
  // How thick borders, rules and strokes are.
  lines: choice(['fine', 'regular', 'strong']).optional(),
  containers: choice(['same', 'rounder']).optional(),
  badges: choice(['pill', 'same']).optional(),
  elevation: choice(['flat', 'soft', 'layered']).optional(),
  shadowColor: choice(['ink', 'neutral']).optional(),
});
