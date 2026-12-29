// The brand builder of the website in each engine: a visitor customizes a theme, sees the change in the sample components, and downloads the brand file.
import fs from 'node:fs';
import path from 'node:path';
import { build } from 'esbuild';
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { stockTextOf } from '../builder/site-demo/brand-builder/stock-text.ts';
import { ENGINE_NAMES, launch } from './engines.ts';

const ROOT = path.resolve(import.meta.dirname, '..');
const PAGES = path.join(ROOT, 'site', 'pages');
const LIBRARY = path.join(PAGES, 'brand-builder', 'public', 'library');
const ORIGIN = 'https://demo.test';
const ADDRESS = '/oss/confection/brand-builder/_assets/builder';
const TYPES: Readonly<Record<string, string>> = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.woff2': 'font/woff2',
};
// The page of the website around the builder: its frame, and the address with the theme.
const AROUND = `<!doctype html><style>iframe{width:1300px;height:850px}</style><iframe src="${ADDRESS}"></iframe>`;

// The website serves a page without .html at its end.
function fileOf(pathname: string): string {
  const [, page = '', file = ''] = /^\/oss\/confection\/([a-z-]+)\/_assets\/(.*)$/u.exec(pathname) ?? [];
  const found = path.join(PAGES, page, 'public', file);
  return path.extname(found) === '' ? `${found}.html` : found;
}

describe('the files of the brand builder', () => {
  it('are those that its source and the stock give', async () => {
    const stock = stockTextOf(path.join(ROOT, 'builder', 'stock'), path.join(ROOT, 'src', 'components', 'content', 'code-block', 'code-block.css'));
    expect(fs.readFileSync(path.join(LIBRARY, 'stock.json'), 'utf8')).toBe(`${JSON.stringify(stock)}\n`);
    const { outputFiles } = await build({
      entryPoints: [path.join(ROOT, 'builder', 'site-demo', 'brand-builder', 'page', 'start.ts')],
      bundle: true,
      format: 'esm',
      platform: 'browser',
      target: 'es2022',
      minify: true,
      write: false,
    });
    expect(fs.readFileSync(path.join(LIBRARY, 'builder.js'), 'utf8') === outputFiles[0]?.text).toBe(true);
  });
});

describe.each(ENGINE_NAMES)('a visitor of the brand builder in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  const faults: string[] = [];

  beforeAll(async () => {
    browser = await launch(engine);
    page = await browser.newPage({ viewport: { width: 1350, height: 900 } });
    page.on('pageerror', ({ message }) => faults.push(message));
    await page.route('**/*', (route) => {
      const { pathname } = new URL(route.request().url());
      if (pathname === '/') {
        return route.fulfill({ contentType: 'text/html', body: AROUND });
      }
      const file = fileOf(pathname);
      if (!fs.existsSync(file)) {
        faults.push(`asked for ${route.request().url()}`);
        return route.abort();
      }
      return route.fulfill({ contentType: TYPES[path.extname(file)] ?? 'text/plain', body: fs.readFileSync(file) });
    });
  });
  afterAll(() => browser.close());

  it('customizes the theme of the address and downloads its brand file', async () => {
    await page.goto(`${ORIGIN}/?theme=harbor`);
    const builder = page.frameLocator('iframe');
    const button = builder.frameLocator('#samples').getByRole('button', { name: 'Main button' });
    const look = (): Promise<string> =>
      button.evaluate((one) => {
        const { backgroundImage, fontFamily } = getComputedStyle(one);
        return `${/rgb\([^)]*\)/u.exec(backgroundImage)?.[0] ?? ''} ${fontFamily.split(',')[0] ?? ''}`;
      });
    await expect.poll(look).toBe('rgb(11, 37, 69) Inter');
    const bottoms = await Promise.all(
      [builder.getByRole('textbox', { name: 'Color 1', exact: true }), builder.getByRole('combobox', { name: 'What is color 1 for?' })].map(
        async (field) => {
          const box = await field.first().boundingBox();
          return (box?.y ?? 0) + (box?.height ?? 0);
        },
      ),
    );
    expect(Math.abs((bottoms[0] ?? 0) - (bottoms[1] ?? 0))).toBeLessThan(8);
    await builder.getByRole('textbox', { name: 'Color 1', exact: true }).first().fill('#7A1F5C');
    await expect.poll(look).toBe('rgb(122, 31, 92) Inter');
    await builder.getByRole('radio', { name: 'Dark' }).click();
    await expect.poll(look).not.toBe('rgb(122, 31, 92) Inter');
    const [file] = await Promise.all([page.waitForEvent('download'), builder.getByRole('button', { name: 'Download brand file' }).click()]);
    expect(file.suggestedFilename()).toBe('harbor.json');
    expect(JSON.parse(fs.readFileSync(await file.path(), 'utf8'))).toMatchObject({
      color: { seeds: { keys: [{ hex: '#7A1F5C' }, { hex: '#B8860B' }] } },
    });
    expect(faults).toEqual([]);
  });

  it('shows the samples of the brand, and each font of a list in its own letters', async () => {
    const builder = page.frameLocator('iframe');
    const samples = builder.frameLocator('#samples');
    const loaded = (): Promise<string[]> =>
      builder
        .locator('body')
        .evaluate(() => [...document.fonts].filter(({ status }) => status === 'loaded').map(({ family }) => family.replaceAll('"', '')));
    expect(await loaded()).not.toContain('Aleo');
    await builder.getByRole('tab', { name: 'Fonts' }).click();
    const top = (): Promise<number> => samples.locator('#samples-fonts').evaluate((heading) => Math.round(heading.getBoundingClientRect().top));
    // A scrolled page stands at a whole pixel, and the heading may not: the engines round it differently.
    await expect.poll(async () => Math.abs((await top()) - 24)).toBeLessThanOrEqual(1);
    await builder.getByRole('combobox', { name: 'Heading font', exact: true }).click();
    const aleo = builder.getByRole('option', { name: 'Aleo' });
    expect(
      await aleo
        .locator('span')
        .first()
        .evaluate((label) => getComputedStyle(label).fontFamily),
    ).toMatch(/^"?Aleo"?,/u);
    await expect.poll(loaded).toContain('Aleo');
    await aleo.click();
    await expect.poll(() => samples.locator('#brand-font-headings').textContent()).toBe('Aleo');
    expect(
      await samples
        .locator('.brand__sample--headings')
        .first()
        .evaluate((sample) => getComputedStyle(sample).fontFamily),
    ).toMatch(/^"?Aleo"?,/u);
    expect(await samples.locator('#brand-colors li').count()).toBeGreaterThanOrEqual(4);
    expect(await samples.locator('#brand-colors li').count()).toBeLessThanOrEqual(6);
    expect(await samples.locator('#brand-more').isVisible()).toBe(false);
    await samples.getByText(/^Show \d+ more colors$/u).click();
    expect(await samples.locator('#brand-more').isVisible()).toBe(true);
    expect(await samples.getByText('Show only the main colors').isVisible()).toBe(true);
    const codes = await samples.locator('.brand__hex').allTextContents();
    expect(codes.length).toBeGreaterThan(50);
    expect(new Set(codes).size).toBe(codes.length);
    const drawn = await samples.locator('.brand__icons .cf-icon').evaluateAll((icons) => icons.map((icon) => getComputedStyle(icon).maskImage));
    expect(drawn.filter((mask) => mask.startsWith('url(')).length).toBe(20);
    await builder.getByRole('tab', { name: 'Preview app' }).click();
    await builder.frameLocator('#preview').getByRole('button', { name: 'New order' }).waitFor({ state: 'visible' });
    expect(faults).toEqual([]);
  });

  it('opens a brand file, and hears what is wrong with one', async () => {
    const builder = page.frameLocator('iframe');
    const open = async (text: string): Promise<void> => {
      await builder.locator('#file').setInputFiles({ name: 'lake.json', mimeType: 'application/json', buffer: Buffer.from(text) });
    };
    await open('{"name":"Lake","shape":{"corners":5}}');
    await builder.getByRole('button', { name: 'Replace brand' }).click();
    const problem = builder.locator('#problems');
    await problem.waitFor({ state: 'visible' });
    expect(await problem.innerText()).toContain('Corner roundness (px)');
    await open('{"name":"Lake","shape":{"corners":8}}');
    await problem.waitFor({ state: 'hidden' });
    await builder.getByRole('tab', { name: 'Brand file' }).click();
    await expect.poll(() => builder.locator('cf-code-block#code').textContent()).toContain('"corners": 8');
  });
});
