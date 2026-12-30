// theme and shape: the small choices of how the design system looks.
import { choice } from './kinds.ts';
import { CHART_PALETTES } from './names.ts';
import { section } from './structure.ts';

export const theme = section({ default: choice(['dark', 'light']) });

// The set of colors of every chart and status display that names none itself.
export const chart = section({ defaultPalette: choice(CHART_PALETTES).default('standard') });

export const shape = section(
  {
    corners: choice([0, 2, 4, 8, 12, 16, 24]).optional(),
    // How thick borders, rules and strokes are. The lines of the icons follow it (config/icon-style.ts).
    lines: choice(['fine', 'regular', 'strong']).optional(),
    elevation: choice(['flat', 'soft', 'layered']).optional(),
  },
  {
    removed: {
      containers: 'the corners of cards and dialogs follow shape.corners',
      badges: 'the corners of badges follow shape.corners',
      shadowColor: 'shadows use color.ink when the brand states one',
    },
  },
);
