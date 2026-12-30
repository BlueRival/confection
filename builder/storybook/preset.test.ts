// The icon of the tab of a component browser.
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { favicon, staticDirs } from './preset.ts';

const OURS = path.join(import.meta.dirname, 'favicon.svg');

describe('the icon of the tab', () => {
  it.each([
    undefined,
    '/app/node_modules/storybook/assets/browser/favicon.svg',
    String.raw`C:\app\node_modules\storybook\assets\browser\favicon.svg`,
  ])('is that of the library in place of the one of Storybook: %s', (existing) => expect(favicon(existing)).toBe(OURS));

  it('stays that of the application, when it has one', () => {
    expect(favicon('/app/public/favicon.svg')).toBe('/app/public/favicon.svg');
  });
});

describe('the files that Storybook serves', () => {
  it('are those of the application, then the maps of the samples', () => {
    expect(staticDirs(['../public'])).toEqual(['../public', { from: path.join(import.meta.dirname, 'sample-maps'), to: '/sample-maps' }]);
    expect(staticDirs()).toHaveLength(1);
  });
});
