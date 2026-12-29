// The choice of the build target in the guide: a reader chooses once, and sees the steps of that target only.
import fs from 'node:fs';
import path from 'node:path';
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';

const SITE = path.resolve(import.meta.dirname, '..', 'site');
const GUIDE = path.join(SITE, 'pages', 'how-to-use');
const ADDRESS = 'https://site.test/guide';
const TARGETS = ['react', 'vue', 'angular', 'astro', 'ember', 'solid', 'html'];
const style = fs.readFileSync(path.join(SITE, 'public', 'theme.css'), 'utf8').replaceAll(/@font-face \{[^}]*\}/gu, '');
const script = fs.readFileSync(path.join(GUIDE, 'public', 'target-choice.js'), 'utf8');
// The HTML of the guide without its text and code. Each step is as high as its text would make it, and the steps of each target have another height.
const steps = fs
  .readFileSync(path.join(GUIDE, 'page.md'), 'utf8')
  .replaceAll(/^```.*?^```$/gmsu, '<p style="height: 200px">Code</p>')
  .replaceAll(/`[^`\n]+`/gu, 'code')
  .replaceAll(/^## (.*) \{#([a-z]+)\}$/gmu, '<h2 id="$2">$1</h2>');
const documentOf = (withScript: boolean): string =>
  `<!doctype html><title>Guide</title><style>${style}</style><main>${steps}</main>${withScript ? `<script>${script}</script>` : ''}`;

const shownIn = (page: Page): Promise<string[]> =>
  page
    .locator('.confection-target:has(> .confection-target-name)')
    .evaluateAll((parts) => [
      ...new Set(parts.filter((part) => part.getClientRects().length > 0).map((part) => part.getAttribute('data-target') ?? '')),
    ]);

describe.each(ENGINE_NAMES)('a reader of the guide in %s', (engine) => {
  let browser: Browser;
  beforeAll(async () => {
    browser = await launch(engine);
  });
  afterAll(() => browser.close());

  const open = async (after = '', withScript = true, width = 1000): Promise<Page> => {
    const page = await browser.newPage({ viewport: { width, height: 700 } });
    await page.route('https://site.test/**', (route) => route.fulfill({ contentType: 'text/html', body: documentOf(withScript) }));
    await page.goto(`${ADDRESS}${after}`);
    return page;
  };

  it('sees the steps of one target, and those of another one after choosing it', async () => {
    const page = await open();
    expect(await shownIn(page)).toEqual(['react']);
    const [first, second] = await page.getByRole('group', { name: 'Build target' }).all();
    expect(await first?.getByRole('radio').count()).toBe(TARGETS.length);
    for (const [index, name] of ['React', 'Vue', 'Angular', 'Astro', 'Ember', 'SolidJS', 'Plain HTML'].entries()) {
      await first?.getByRole('radio', { name }).check();
      expect(await shownIn(page)).toEqual([TARGETS[index]]);
      expect(await second?.getByRole('radio', { name }).isChecked()).toBe(true);
    }
    expect(new URL(page.url()).searchParams.get('target')).toBe('html');
    await page.close();
  });

  it('opens the guide for the target and the part that the address names', async () => {
    const page = await open('?target=vue#existing');
    expect(await shownIn(page)).toEqual(['vue']);
    expect(Math.abs(await page.locator('#existing').evaluate((heading) => heading.getBoundingClientRect().top))).toBeLessThan(2);
    await page.close();
  });

  it('chooses with the arrow keys, and the choice stays where it is while the steps above it change', async () => {
    const page = await open('?target=react#existing');
    const second = page.getByRole('group', { name: 'Build target' }).last();
    const top = (): Promise<number> => second.evaluate((choice) => choice.getBoundingClientRect().top);
    await second.getByRole('radio', { name: 'React' }).focus();
    const before = await top();
    await page.keyboard.press('ArrowRight');
    expect(await shownIn(page)).toEqual(['vue']);
    expect(Math.abs((await top()) - before)).toBeLessThan(2);
    await page.close();
  });

  it('sees the steps of every target under its name when the script does not run, and the page fits a phone', async () => {
    const plain = await open('', false);
    expect(await shownIn(plain)).toEqual(TARGETS);
    expect(await plain.getByRole('radio').count()).toBe(0);
    expect(await plain.locator('.confection-target-name').first().isVisible()).toBe(true);
    await plain.close();
    const phone = await open('', true, 360);
    const box = await phone.locator('.confection-target-choice').first().boundingBox();
    expect((box?.x ?? 0) + (box?.width ?? 999)).toBeLessThanOrEqual(360);
    await phone.close();
  });
});
