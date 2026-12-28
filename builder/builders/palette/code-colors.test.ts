import { expect, it } from 'vitest';
import { CODE_COLOR_CHOICES_FILE, parseCodeColorChoices } from '../../boundaries/code-color-choices.ts';
import { registryOf } from '../../lib/engines/stock-registry.ts';
import { STOCK_FOLDER } from '../../pipeline/stock-folder.ts';
import { describeCodeColors, surfaceTokenOf } from './code-colors.ts';

const PATHS = ['color.background.surface-sunken', 'color.text.primary'];

it.each([
  ['the token that the background of the block is', '.zz-code-block { color: red; background: var(--zz-color-background-surface-sunken); }', ''],
  [
    'a block whose background is no token',
    '.zz-code-block { background: #eee; }',
    'The stylesheet of the code block has no background that is a token',
  ],
  [
    'a block whose background is a property that is no token',
    '.zz-code-block { background: var(--zz-shade); }',
    '--zz-shade, is not a token of the system',
  ],
])('finds the surface of the code: %s', (_what, css, fault) => {
  if (fault === '') {
    expect(surfaceTokenOf(css, 'zz', PATHS)).toBe('color.background.surface-sunken');
  } else {
    expect(() => surfaceTokenOf(css, 'zz', PATHS)).toThrow(fault);
  }
});

it.each([
  ['the surface of the code block', {}, 'The tokens have no color.background.surface-sunken, the surface of the code block.'],
  ['the colors of the code', { 'color.background.surface-sunken': '#FFFFFF' }, 'The palette has no neutral family'],
])('stops at token values that do not have %s', (_what, light, message) => {
  const choices = parseCodeColorChoices(registryOf(STOCK_FOLDER).text(CODE_COLOR_CHOICES_FILE));
  const source = {
    prefix: 'zz',
    theme: 'light' as const,
    roles: { primary: 'blue', neutral: 'slate' },
    surface: 'color.background.surface-sunken',
    light,
    dark: light,
    choices,
  };
  expect(() => describeCodeColors(source)).toThrow(message);
});
