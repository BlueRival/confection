// A band in each engine: it spans the width around it, the brand kind takes the brand color with the text and the buttons for a brand surface, and its
// container lines up with a container outside it.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, registerLibrary } from './open-library.ts';

const BODY = `<div id="frame" style="width: 900px">
  <div id="brand" class="cf-band cf-band--brand"><div class="cf-container"><p id="brand-text">Name</p><p id="caption" class="cf-caption-text">Team</p><p id="title" class="cf-page-title">Title</p><cf-card><p id="in-card" class="cf-body-text">In a card</p></cf-card><cf-button id="button" variant="secondary">Help</cf-button></div></div>
  <div id="plain" class="cf-band"><div class="cf-container"><p id="plain-text">Name</p></div></div>
  <div id="tight" class="cf-band cf-band--tight"><p>Name</p></div>
  <div id="loose" class="cf-band cf-band--loose"><p>Name</p></div>
  <div class="cf-container"><p id="outside">Content</p></div>
  <p id="on-brand" style="color: var(--cf-color-text-on-brand); background: var(--cf-color-background-brand)">Probe</p>
</div>`;

describe.each(ENGINE_NAMES)('a band in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, BODY);
    await registerLibrary(page, ['cf-button', 'cf-card']);
  });
  afterAll(() => browser.close());

  const styleOf = (id: string, property: string) =>
    page.evaluate(([name, key]) => getComputedStyle(document.getElementById(name) ?? document.body).getPropertyValue(key), [id, property] as const);

  it('takes the brand color, with the text of a brand surface', async () => {
    expect(await styleOf('brand', 'background-color')).toBe(await styleOf('on-brand', 'background-color'));
    expect(await styleOf('brand-text', 'color')).toBe(await styleOf('on-brand', 'color'));
    expect(await styleOf('plain-text', 'color')).not.toBe(await styleOf('on-brand', 'color'));
  });

  it('gives the text styles in a brand band the text color of a brand surface', async () => {
    const onBrand = await styleOf('on-brand', 'color');
    expect([await styleOf('caption', 'color'), await styleOf('title', 'color')]).toEqual([onBrand, onBrand]);
  });

  it('leaves text in a card in a brand band with the color of the card', async () => {
    expect(await styleOf('in-card', 'color')).toBe(await styleOf('plain-text', 'color'));
  });

  it('gives a secondary button in a brand band the text of a brand surface', async () => {
    const color = await page.evaluate(() => {
      const inner = document.getElementById('button')?.shadowRoot?.querySelector('button, a');
      return inner ? getComputedStyle(inner).color : '';
    });
    expect(color).toBe(await styleOf('on-brand', 'color'));
  });

  it('spans the frame, and its container lines up with a container outside it', async () => {
    const lefts = await page.evaluate(() =>
      ['brand', 'brand-text', 'outside'].map((id) => Math.round(document.getElementById(id)?.getBoundingClientRect().left ?? -1)),
    );
    const width = await page.evaluate(() => Math.round(document.getElementById('brand')?.getBoundingClientRect().width ?? 0));
    expect(width).toBe(900);
    expect(lefts[1]).toBe(lefts[2]);
    expect(lefts[1]).toBeGreaterThan(lefts[0] ?? 0);
  });

  it('has less room above and below when tight, and more when loose', async () => {
    const heights = await page.evaluate(() =>
      ['tight', 'plain', 'loose'].map((id) => document.getElementById(id)?.getBoundingClientRect().height ?? 0),
    );
    expect(heights[0]).toBeLessThan(heights[1] ?? 0);
    expect(heights[1]).toBeLessThan(heights[2] ?? 0);
  });
});
