// The folder site, which bluerival.com reads for the page of this project: what the page says is true of the built library, its examples use only what
// the library offers, and its demo works in each engine as a visitor uses it.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type { Browser, BrowserContext } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { z } from 'zod';
import { parseConfig } from '../builder/config/parse-config.ts';
import { ENGINE_NAMES, launch } from './engines.ts';

const ROOT = path.resolve(import.meta.dirname, '..');
const PAGE = path.join(ROOT, 'site', 'pages', 'overview');
const PUBLIC = path.join(PAGE, 'public');
const GUIDE = path.join(ROOT, 'site', 'pages', 'how-to-use', 'page.md');
const read = (...parts: string[]): string => fs.readFileSync(path.join(...parts), 'utf8');
const libraryJson = z
  .object({ items: z.array(z.object({ components: z.array(z.object({ tag: z.string() })) })) })
  .parse(JSON.parse(read(ROOT, 'dist', 'library.json')));
const tags = new Set(libraryJson.items.flatMap((item) => item.components.map((component) => component.tag)));
const exportsOf = z.object({ exports: z.record(z.string(), z.unknown()) }).parse(JSON.parse(read(ROOT, 'package.json'))).exports;
const EXAMPLE_FILES = [
  'html/index.html',
  'angular/angular.json',
  'angular/main.ts',
  'react/main.jsx',
  'vue/main.js',
  'vue/App.vue',
  'astro/astro.config.mjs',
  'astro/index.astro',
  'ember/main.gjs',
  'solid/main.jsx',
];
const EXAMPLES = [...EXAMPLE_FILES, 'html/cdn.html', 'html/single.html'].map((file) => read(PUBLIC, file));
/** The steps of one build target in the guide. */
const TARGET = /<div class="confection-target" data-target="(?<target>[a-z]+)">\n(?<text>.*?)\n<\/div>/gsu;
const DEMO_PAGES = fs.readdirSync(path.join(PUBLIC, 'demo')).filter((file) => file.endsWith('.html'));

describe('what the page says', () => {
  it('names the package, its license, its repository and the Node.js it needs as package.json does', () => {
    const own = z
      .object({ name: z.string(), license: z.string(), repository: z.object({ url: z.string() }), engines: z.object({ node: z.string() }) })
      .parse(JSON.parse(read(ROOT, 'package.json')));
    const project = read(ROOT, 'site', 'project.yaml');
    expect(project).toContain(`\nname: ${own.name}\n`);
    expect(project).toContain(`\nlicense: ${own.license}\n`);
    expect(project).toContain(`\nrepository: ${own.repository.url.replace(/^git\+/, '').replace(/\.git$/, '')}\n`);
    expect(project).toContain(`\n  Node.js: ${own.engines.node.replace(/^>=([\d.]+)$/, '$1 or newer')}\n`);
  });

  it('shows the badges of the README, in the same order', () => {
    const badges = Array.from(
      read(ROOT, 'README.md').matchAll(/^\[!\[(?<text>[^\]]+)\]\((?<picture>[^)]+)\)\]\((?<href>[^)]+)\)$/gm),
      ({ groups }) => `  - text: '${groups?.['text']}'\n    picture: ${groups?.['picture']}\n    href: ${groups?.['href']}\n`,
    );
    expect(badges.length).toBeGreaterThan(0);
    const [, list] = read(ROOT, 'site', 'project.yaml').split('\nbadges:\n');
    expect(list).toBe(badges.join(''));
  });

  it('links to the README as the way on from the overview, and no release publishes a site of its own', () => {
    const [overview = ''] = read(PAGE, 'overview.md').split(/^(?=## (?!Overview))/mu);
    expect(overview.trimEnd()).toMatch(/\n\n\[[^\]]+\]\(https:\/\/github\.com\/BlueRival\/confection#readme\)$/u);
    expect(read(ROOT, '.github', 'workflows', 'release.yml')).not.toContain('deploy-pages');
  });

  // bluerival.com takes no page with a longer paragraph, and then none of the pages change there.
  it('gives every page of the menu the address that its menu label says', () => {
    const pages = path.join(ROOT, 'site', 'pages');
    const listed = (/^pages: \[(?<names>[^\]]*)\]$/mu.exec(read(ROOT, 'site', 'project.yaml'))?.groups?.['names'] ?? '').split(', ');
    const labels = listed.map((folder) => /^label: '(?<label>[^']*)'$/mu.exec(read(pages, folder, 'page.yaml'))?.groups?.['label'] ?? '');
    expect(labels.map((label) => label.toLowerCase().replaceAll(' ', '-'))).toEqual(listed);
    expect(labels).toEqual(expect.arrayContaining(['Big demo app', 'Small demo app']));
    // Every folder of a page is in the menu, but the overview, which is the project page itself.
    expect(fs.readdirSync(pages).filter((folder) => folder !== 'overview')).toEqual(listed.toSorted((a, b) => a.localeCompare(b, 'en')));
  });

  it('has no paragraph of more than 260 characters', () => {
    const paragraphs = fs
      .readdirSync(path.join(ROOT, 'site', 'pages'), { recursive: true, encoding: 'utf8' })
      .filter((file) => file.endsWith('.md') && !file.includes('public') && !file.endsWith('history.md'))
      .flatMap((file) =>
        read(ROOT, 'site', 'pages', file)
          .replaceAll(/^```.*?^```/gmsu, '')
          .split(/\n{2,}|<\/p>/u),
      )
      .map((text) =>
        Array.from(text.matchAll(/(?:^|>)(?<words>[^<>]+)/gu), ({ groups }) => groups?.['words'] ?? '')
          .join('')
          .replaceAll(/\]\([^)]*\)|[[`*]/gu, '')
          .trim(),
      )
      .filter((text) => !/^(?:[-#|]|\d+\.)/u.test(text) && !text.includes('\n'));
    expect(paragraphs.length).toBeGreaterThan(50);
    expect(paragraphs.filter((text) => text.length > 260)).toEqual([]);
  });

  it('has no opening text of more than 260 characters', () => {
    const openings = fs.readdirSync(path.join(ROOT, 'site', 'pages')).flatMap((page) => {
      const file = path.join(ROOT, 'site', 'pages', page, 'page.yaml');
      const [, text] = fs.existsSync(file) ? (/^ +lead: (.*)$/mu.exec(read(file)) ?? []) : [];
      return text === undefined ? [] : [text.replaceAll(/^'|'$/gu, '').replaceAll("''", "'")];
    });
    expect(openings.length).toBeGreaterThan(4);
    expect(openings.filter((text) => text.length > 260)).toEqual([]);
  });

  it('gives a true number of components and layouts wherever it names one, and the README the same', () => {
    const pages = fs
      .readdirSync(path.join(ROOT, 'site', 'pages'), { recursive: true, encoding: 'utf8' })
      .filter((file) => /\.(?:md|yaml)$/u.test(file) && !file.includes('public'))
      .map((file) => read(ROOT, 'site', 'pages', file));
    const named = [read(ROOT, 'README.md'), ...pages].flatMap((text) =>
      Array.from(text.matchAll(/\bover (?<count>\d{3})\b/giu), ({ groups }) => Number(groups?.['count'])),
    );
    expect(named.length).toBeGreaterThan(1);
    expect(new Set(named).size).toBe(1);
    // "Over 250" is true from 251 on. With 60 more than that, the number is too low to say.
    const beyond = libraryJson.items.length - (named[0] ?? 0);
    expect(beyond).toBeGreaterThan(0);
    expect(beyond).toBeLessThanOrEqual(60);
  });

  it('shows a brand.json in the guide that the command takes', () => {
    const [, block = ''] = /```javascript brand\.json\n(.*?)```/s.exec(read(GUIDE)) ?? [];
    expect(() => parseConfig(JSON.parse(block))).not.toThrow();
  });
});

describe('the examples of the page', () => {
  it('are shown as their files have them, each in the steps of its framework', () => {
    const [newProject = '', existingProject = ''] = read(GUIDE).split(/\n## (?:Add confection to an existing project|Make a component of your own)/);
    const [, firstButtons = ''] = newProject.split('Step 3. Show the first buttons</h3>');
    const steps = Array.from(firstButtons.matchAll(TARGET), ({ groups }) => ({
      target: groups?.['target'],
      code: Array.from((groups?.['text'] ?? '').matchAll(/```\w+ \S+\n(.*?)```/gs), (match) => match[1]),
    }));
    const codeOf = (folder: string) => EXAMPLE_FILES.filter((file) => file.startsWith(folder)).map((file) => read(PUBLIC, file));
    expect(steps).toEqual([
      { target: 'react', code: codeOf('react/') },
      { target: 'vue', code: codeOf('vue/') },
      { target: 'angular', code: codeOf('angular/') },
      { target: 'astro', code: codeOf('astro/') },
      { target: 'html', code: codeOf('html/') },
    ]);
    // An app that exists gets single lines of the same files. minify-tests/custom-components.test.ts builds the example of a component of your own.
    const lines = Array.from(
      existingProject.matchAll(/```(?:markup|javascript) (?:In|At) [^\n]+\n(?<code>.*?)```/gs),
      ({ groups }) => groups?.['code'] ?? '',
    )
      .join('')
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
    const inFiles = EXAMPLES.join('\n');
    expect(lines.length).toBeGreaterThan(12);
    expect(lines.filter((line) => !inFiles.includes(line))).toEqual([]);
  });

  it('has the three commands of the build once in the guide, before the choice of the target', () => {
    const [shared = '', ...rest] = read(GUIDE).split('\n## Start a new project');
    expect(shared).toContain('\n```shell Install confection, build');
    expect(rest.join('')).not.toContain('```shell Install confection, build');
  });

  it('are reached from the contents of the guide, which name every part of it in order', () => {
    const parts = Array.from(read(GUIDE).matchAll(/^## .*\{#(?<id>[a-z]+)\}$/gm), ({ groups }) => groups?.['id']);
    const contents = Array.from(read(path.dirname(GUIDE), 'page.yaml').matchAll(/^ {4}- id: (?<id>[a-z]+)$/gm), ({ groups }) => groups?.['id']);
    expect(contents).toEqual(parts);
    const links = Array.from(read(GUIDE).matchAll(/how-to-use#(?<id>[a-z]+)\)/g), ({ groups }) => groups?.['id']);
    expect(links.filter((id) => !parts.includes(id))).toEqual([]);
  });

  it('install and load the library from the folder that the build command names', () => {
    const guide = read(GUIDE);
    const [, folder = 'none'] = /confection build brand\.json --out (\S+)/.exec(guide) ?? [];
    expect(guide).toContain(`\nnpm install ./${folder}\n`);
    expect(guide).toContain(`"design-system": "confection build brand.json --out ${folder}",`);
    expect(read(PUBLIC, 'html', 'single.html')).toContain(`from './${folder}/html/cf-button.js'`);
    expect(read(PUBLIC, 'html', 'index.html')).toContain(`from './${folder}/html/confection.js'`);
  });

  it('show the parts for a CDN and for single components as their files have them', () => {
    const guide = read(GUIDE);
    for (const file of ['cdn.html', 'single.html']) {
      expect(guide).toContain(`\`\`\`markup index.html\n${read(PUBLIC, 'html', file)}\`\`\``);
    }
  });

  it('print the checksum of the styles with a command that a browser accepts', () => {
    const [, script = ''] = /\nnode -p "(.*crypto.*)"\n/.exec(read(GUIDE)) ?? [];
    const printed = execFileSync(process.execPath, ['-p', script.replace('packages/design-system', 'dist')], { cwd: ROOT, encoding: 'utf8' });
    const digest = createHash('sha384').update(fs.readFileSync(path.join(ROOT, 'dist', 'styles.css')));
    expect(printed.trim()).toBe(`sha384-${digest.digest('base64')}`);
    expect(read(PUBLIC, 'html', 'cdn.html')).toContain('integrity="PASTE_THE_PRINTED_VALUE"');
  });

  it('start in three commands on the project page, the same ones as in the guide', () => {
    const [, commands = 'none'] = /```shell [^\n]+\n(.*?)```/s.exec(read(PAGE, 'examples', '3-use.md')) ?? [];
    const guide = read(GUIDE);
    expect(
      commands
        .trim()
        .split('\n')
        .filter((command) => !guide.includes(`\n${command}\n`)),
    ).toEqual([]);
  });

  it('load only files and entries that the built library offers', () => {
    const named = EXAMPLES.flatMap((code) =>
      Array.from(
        code.matchAll(/['"](?:\.\/|https:\/\/cdn\.example\.com\/)?(?:packages\/)?design-system\/(?:1\.0\.0\/)?([^'"]+)['"]/g),
        (match) => match[1] ?? '',
      ),
    );
    const missing = named.filter((entry) => !(`./${entry}` in exportsOf) && !fs.existsSync(path.join(ROOT, 'dist', entry)));
    expect(named.length).toBeGreaterThan(5);
    expect(missing).toEqual([]);
  });

  it('use only elements of the library, in the examples and in the demo', () => {
    const used = [...EXAMPLES, read(PUBLIC, 'demo', 'screen.js')].flatMap((code) => [
      ...Array.from(code.matchAll(/<(cf-[a-z0-9-]+)/g), (match) => match[1] ?? ''),
      ...Array.from(code.matchAll(/\bCf([A-Z][A-Za-z]*)\b/g), (match) => `cf-${(match[1] ?? '').replaceAll(/(?<!^)([A-Z])/g, '-$1').toLowerCase()}`),
    ]);
    expect(used.filter((tag) => !tags.has(tag))).toEqual([]);
  });
});

const ORIGIN = 'https://site.test';
const ASSETS = '/oss/confection/overview/_assets/';
const TYPES: Readonly<Record<string, string>> = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2' };

// The engines do not wait for each other, so each test has an `expect` of its own.
describe.concurrent.each(ENGINE_NAMES)('a visitor of the demo in %s', (engine) => {
  let browser: Browser;
  let context: BrowserContext;

  beforeAll(async () => {
    browser = await launch(engine);
    context = await browser.newContext({ viewport: { width: 1000, height: 900 }, reducedMotion: 'reduce' });
    await context.route(`${ORIGIN}/**`, (route) => {
      const { pathname } = new URL(route.request().url());
      const file = path.join(PUBLIC, pathname.slice(ASSETS.length));
      if (!pathname.startsWith(ASSETS) || !fs.existsSync(file)) {
        return route.fulfill({ status: 404 });
      }
      return route.fulfill({ contentType: TYPES[path.extname(file)] ?? 'text/plain', body: fs.readFileSync(file) });
    });
  });
  afterAll(() => browser.close());

  it.for(DEMO_PAGES)('fills in and saves the form of %s, with no fault on the page', async (file, { expect: engineExpect }) => {
    const faults: string[] = [];
    const page = await context.newPage();
    page.on('console', (message) => {
      if (['error', 'warning'].includes(message.type())) {
        faults.push(message.text());
      }
    });
    page.on('pageerror', (error) => faults.push(error.message));
    page.on('requestfailed', (request) => faults.push(`${request.url()} failed`));
    page.on('response', (response) => {
      if (!response.ok()) {
        faults.push(`${response.url()} ${response.status()}`);
      }
    });
    // A file that does not load leaves its elements undefined for good, so the test waits for the elements or for the first fault, whichever comes.
    const fault = new Promise<void>((resolve) => {
      page.on('pageerror', () => resolve());
      page.on('response', (response) => {
        if (!response.ok()) {
          resolve();
        }
      });
    });
    await page.goto(`${ORIGIN}${ASSETS}demo/${file}`);
    await Promise.race([page.waitForFunction(() => ['cf-select', 'cf-button', 'cf-callout'].every((tag) => customElements.get(tag))), fault]);
    engineExpect(faults).toEqual([]);
    await page.locator('cf-select').evaluate((select) => Object.assign(select, { value: 'chat' }));
    await page.getByRole('button', { name: 'Save' }).click();
    await engineExpect
      .poll(() => page.locator('#saved').textContent())
      .toBe('"Long waits" goes out in team chat, once an hour, when a customer waits longer than 30 minutes.');
    const undefinedTags = await page.evaluate(() =>
      [...new Set([...document.querySelectorAll('*')].map((node) => node.localName))].filter(
        (name) => name.startsWith('cf-') && !customElements.get(name),
      ),
    );
    engineExpect(undefinedTags).toEqual([]);
    engineExpect(faults).toEqual([]);
    await page.close();
  });
});
