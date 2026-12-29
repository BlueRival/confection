// What the brand builder says under each color of the visitor: what the pages use it for.
import type { KeyUse } from '../../lib/engines/derive.ts';

const LINES: Readonly<Record<KeyUse, string>> = {
  primary: 'Buttons and links use it.',
  accent: 'Buttons like the one labeled "Accent button" use it.',
  error: 'Error messages, errors under form fields and delete buttons use it.',
  warning: 'Warning messages use it.',
  success: 'Messages that say something worked use it.',
  info: 'Messages that only give information use it.',
  visited: "Links you've already opened use it.",
  // A color with a hue that no use is left for: the accent and the meaning of its hue have a color already.
  unused: 'The samples stay the same. Buttons, links and messages already use the colors above.',
  // A gray, a black or a white: the build makes the grays of the pages from the main color.
  'no-hue': "Gray, black or white won't change the samples. Their grays come from the main color.",
};

/** The line under a color: what the pages use it for, or why they do not use it. Empty when the build does not say. */
export const useLine = (use: KeyUse | undefined): string => (use === undefined ? '' : LINES[use]);
