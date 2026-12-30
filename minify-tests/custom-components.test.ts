// Components of an application, from their folder to the page: `confection build` with a config that names the folder. The build holds the contact form and
// the components that it uses alone, so it takes seconds. The contact form of the guide How to use is built and used too, as the guide has it.
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, expect, it } from 'vitest';
import { libraryDescriptionSchema } from '../builder/boundaries/library-description.ts';
import { buildPackage } from '../builder/command/build-package.ts';
import { removeInside } from '../builder/pipeline/remove-tree.ts';

const USED = ['button', 'form', 'text-input', 'textarea', 'radio-group', 'radio'];

const PROJECT = path.resolve(import.meta.dirname, '..');
const ROOT = path.join(PROJECT, '.custom');
const LIBRARY = path.join(ROOT, 'library');
const COMPONENTS = path.join(PROJECT, 'src', 'components') + path.sep;
const isPart = (file: string): boolean =>
  !(file.startsWith(COMPONENTS) && /\.(tsx|samples\.ts)$/.test(file) && !USED.includes(path.basename(path.dirname(file))));

let browser: Browser;
let page: Page;
const errors: string[] = [];

const PAGE = `<!doctype html><html lang="en"><title>Contact</title><link rel="stylesheet" href="/styles.css">
<body>
<cf-contact-us><p>We answer in a day.</p><p slot="thanks">Thank you.</p></cf-contact-us>
<cf-step-list><p slot="build">Start with the test.</p></cf-step-list>
<script type="module">
  import { loadConfection } from '/html/confection.js';
  loadConfection();
  globalThis.heard = [];
  for (const element of document.querySelectorAll('body > *')) {
    for (const name of ['cf-send', 'cf-choose', 'cf-change', 'cf-submit', 'cf-invalid', 'cf-click']) {
      element.addEventListener(name, (event) => heard.push([event.type, event.target.localName, event.detail]));
    }
  }
</script></body></html>`;

const GUIDE = fs.readFileSync(path.join(PROJECT, 'site', 'pages', 'how-to-use', 'page.md'), 'utf8');
/** The code in the guide with this title. Its component gets a name of its own here, because the build holds another contact form. */
const guideCode = (title: string): string => {
  const [, code = ''] = new RegExp(`\n\`\`\`\\w+ ${title}\n([^]*?)\n\`\`\``).exec(GUIDE) ?? [];
  return code.replaceAll('cf-contact-us', 'cf-guide-contact');
};
const GUIDE_PAGE = PAGE.replace(/<cf-contact-us>[^]*<\/cf-step-list>/, guideCode('In the body of the page with the form'));

const TYPES: Readonly<Record<string, string>> = { '.js': 'text/javascript', '.css': 'text/css' };

const config = (components: readonly string[]): string => {
  const file = path.join(ROOT, 'config.json');
  fs.writeFileSync(file, JSON.stringify({ components }));
  return file;
};

beforeAll(async () => {
  removeInside(PROJECT, ROOT);
  fs.mkdirSync(ROOT);
  fs.cpSync(path.join(import.meta.dirname, 'components'), path.join(ROOT, 'components'), { recursive: true });
  fs.mkdirSync(path.join(ROOT, 'components', 'guide-contact'));
  for (const file of ['component.json', 'template.html', 'handlers.js']) {
    fs.writeFileSync(path.join(ROOT, 'components', 'guide-contact', file), guideCode(file));
  }
  await buildPackage({ confection: PROJECT, application: ROOT }, { config: config(['./components']), out: 'library', isPart });

  browser = await chromium.launch();
  page = await browser.newPage();
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
  await page.route('**/*', async (route) => {
    const { pathname } = new URL(route.request().url());
    const file = path.join(LIBRARY, pathname);
    const type = TYPES[path.extname(pathname)];
    await (pathname === '/' || pathname === '/guide'
      ? route.fulfill({ contentType: 'text/html', body: pathname === '/' ? PAGE : GUIDE_PAGE })
      : route.fulfill({ path: file, ...(type && { contentType: type }) }));
  });
  await page.goto('http://localhost/');
  await page.evaluate(() => {
    Object.assign(document.querySelector('cf-contact-us') ?? {}, { topics: [{ value: 'sales', label: 'Sales' }] });
    Object.assign(document.querySelector('cf-step-list') ?? {}, {
      steps: [
        { name: 'plan', title: 'Plan' },
        { name: 'build', title: 'Build' },
      ],
    });
  });
});

afterAll(async () => {
  await browser.close();
});

const heard = (): Promise<string> => page.evaluate(() => JSON.stringify(Reflect.get(globalThis, 'heard')));

it('draws the settings, the state, a list and the slots of the template', async () => {
  await page.getByRole('heading', { name: 'Contact us' }).waitFor();
  await page.getByRole('radio', { name: 'Sales' }).waitFor();
  expect(await page.getByText('We answer in a day.').isVisible()).toBe(true);
  expect(await page.getByText('Thank you.').isVisible()).toBe(false);
  expect(await page.locator('cf-step-list li').allInnerTexts()).toEqual(['Plan (plan)', expect.stringContaining('Build (build)')]);
  expect(await page.getByText('Start with the test.').isVisible()).toBe(true);
});

it('sends its own event of a template with the entry of the list, when no handler has the name', async () => {
  await page.getByRole('button', { name: 'Build (build)' }).click();
  await expect.poll(heard).toContain('["cf-choose","cf-step-list",{"name":"build","title":"Build"}]');
});

it('gives the page one event for the whole form, and none of the parts inside', async () => {
  await page.evaluate(() => Reflect.set(globalThis, 'heard', []));
  await page.getByLabel('Email address').fill('ana@example.com');
  await page.getByLabel('Question').fill('Do you deliver on Saturday?');
  await page.getByRole('radio', { name: 'Sales' }).check();
  await page.getByRole('button', { name: 'Send' }).click();
  await page.getByText('Thank you.').waitFor();
  expect(JSON.parse(await heard())).toEqual([
    ['cf-send', 'cf-contact-us', expect.objectContaining({ email: 'ana@example.com', question: 'Do you deliver on Saturday?', topic: 'sales' })],
  ]);
  expect(await page.getByLabel('Email address').count()).toBe(0);
});

it('does what the guide says with the files of the guide', async () => {
  await page.goto('http://localhost/guide');
  await page.getByLabel('Email address').fill('ana@example.com');
  await page.getByLabel('Question').fill('Do you deliver on Saturday?');
  const told = page.waitForEvent('console');
  await page.getByRole('button', { name: 'Send' }).click();
  const [detail] = (await told).args();
  expect(await detail?.jsonValue()).toEqual({ email: 'ana@example.com', question: 'Do you deliver on Saturday?' });
  await page.getByText('Thank you.').waitFor();
  expect(await page.getByRole('heading', { name: 'Contact us' }).isVisible()).toBe(true);
  expect(await page.getByLabel('Email address').count()).toBe(0);
});

it('has no error on the page', () => {
  expect(errors).toEqual([]);
});

it('is an item of the library like any other: in its description, its component library and every framework', () => {
  const description = libraryDescriptionSchema.parse(JSON.parse(fs.readFileSync(path.join(LIBRARY, 'library.json'), 'utf8')));
  const item = description.items.find(({ id }) => id === 'contact-us');
  expect(item).toMatchObject({ category: 'custom-components', samples: [{ name: 'With topics' }, { name: 'With a heading of its own' }] });
  expect(item?.components[0]).toMatchObject({ tag: 'cf-contact-us', events: [{ name: 'cf-send' }], slots: [{ name: '' }, { name: 'thanks' }] });
  const holds = (folder: string): boolean =>
    fs
      .readdirSync(path.join(LIBRARY, folder), { recursive: true, encoding: 'utf8' })
      .filter((file) => /\.(js|ts)$/.test(file))
      .some((file) => /ContactUs|contact-us/.test(fs.readFileSync(path.join(LIBRARY, folder, file), 'utf8')));
  const folders = ['html', 'storybook', 'react', 'vue', 'solid', 'ember', 'astro', 'hydrate'];
  expect(folders.filter((folder) => !holds(folder))).toEqual([]);
});

it('stops before the compile when a name repeats, with every place', async () => {
  fs.mkdirSync(path.join(ROOT, 'more', 'button'), { recursive: true });
  fs.cpSync(path.join(ROOT, 'components', 'contact-us'), path.join(ROOT, 'more', 'contact-us'), { recursive: true });
  fs.cpSync(path.join(ROOT, 'components', 'step-list'), path.join(ROOT, 'more', 'button'), { recursive: true });
  const build = buildPackage({ confection: PROJECT, application: ROOT }, { config: config(['./components', './more']), out: 'second', isPart });
  await expect(build).rejects.toThrow(
    /more\/button: the library has a component <cf-button> already[^]*more\/contact-us: <cf-contact-us> is in .*components\/contact-us already/,
  );
  expect(fs.existsSync(path.join(ROOT, 'second'))).toBe(false);
});
