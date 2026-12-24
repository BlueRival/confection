// The theme that a page has, for each default of the config, each theme that the page names, and each setting of the device: read from the stylesheets
// that the builder makes, in every engine.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { Page } from 'playwright';
import { parseConfig } from '../builder/config/parse-config.ts';
import { makeTheme } from '../builder/make-theme.ts';
import { removeWhole } from '../builder/pipeline/remove-tree.ts';
import { ENGINE_NAMES, launch } from './engines.ts';

const DEFAULTS = ['light', 'dark'] as const;
const NAMED = [null, 'light', 'dark', 'system'] as const;
const DEVICES = ['light', 'dark'] as const;
const codeBlockSheet = path.resolve(import.meta.dirname, '..', 'src', 'components', 'content', 'code-block', 'code-block.css');
const sheets = new Map<string, string>();
let base = '';

beforeAll(async () => {
  base = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), 'default-theme-'));
  await Promise.all(
    DEFAULTS.map(async (theme) => {
      const config = parseConfig({ theme: { default: theme } });
      sheets.set(theme, (await makeTheme(config, { work: path.join(base, theme), codeBlockSheet, references: base })).css);
    }),
  );
});
afterAll(() => removeWhole(base));

// What tells the themes apart: the canvas, a color of the palette, a color of code, and how the browser draws its own parts.
const look = (page: Page, theme: string | null): Promise<readonly string[]> =>
  page.evaluate((name) => {
    const root = document.documentElement;
    root.removeAttribute('data-theme');
    if (name !== null) {
      root.setAttribute('data-theme', name);
    }
    const style = getComputedStyle(root);
    const names = ['--cf-color-background-canvas', '--cf-palette-blue-10-background', '--cf-code-block-syntax-keyword'];
    return [...names.map((property) => style.getPropertyValue(property)), style.colorScheme];
  }, theme);

const isDark = (byDefault: string, named: string | null, device: string): boolean => {
  const theme = named ?? (byDefault === 'dark' ? 'dark' : 'system');
  return theme === 'system' ? device === 'dark' : theme === 'dark';
};

describe.each(ENGINE_NAMES)('in %s', (engine) => {
  it.each(DEFAULTS)('a page of a library that is %s by default has the theme it names, or else the default', async (byDefault) => {
    const browser = await launch(engine);
    try {
      const page = await browser.newPage();
      await page.setContent(`<style>${sheets.get(byDefault)}</style>`);
      await page.emulateMedia({ media: 'print', colorScheme: 'dark' });
      const light = await look(page, 'dark');
      await page.emulateMedia({ media: 'screen', colorScheme: 'light' });
      const dark = await look(page, 'dark');
      expect([light[3], dark[3]]).toEqual(['light', 'dark']);
      expect(light.filter((value, index) => value === '' || value === dark[index])).toEqual([]);
      for (const device of DEVICES) {
        await page.emulateMedia({ colorScheme: device });
        for (const named of NAMED) {
          expect([device, named, await look(page, named)]).toEqual([device, named, isDark(byDefault, named, device) ? dark : light]);
        }
      }
    } finally {
      await browser.close();
    }
  });
});
