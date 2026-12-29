// The themes on the project page: what each card says and shows is what the brand file of the brand sets, in the built library too.
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { z } from 'zod';

const SITE = path.resolve(import.meta.dirname, '..', 'site');
const PUBLIC = path.join(SITE, 'pages', 'overview', 'public');
const read = (...parts: string[]): string => fs.readFileSync(path.join(...parts), 'utf8');
const font = z.object({ family: z.string() });
const key = z.object({ hex: z.string() });
const seeded = z
  .object({ seeds: z.object({ keys: z.tuple([key, key]).rest(key) }) })
  .transform(({ seeds: { keys } }) => [keys[0].hex, keys[1].hex] as const);
const exact = z
  .object({ palette: z.object({ light: z.object({ primary: z.string(), accent: z.string() }) }) })
  .transform(({ palette: { light } }) => [light.primary, light.accent] as const);
const brandSchema = z.object({
  name: z.string(),
  // The two colors of the brand: its first key colors, or the main and the second color of its exact palette.
  color: z.union([seeded, exact]),
  type: z.object({ headings: font, body: font, plain: font }),
  shape: z.object({ corners: z.number(), lines: z.string() }),
});

const page = read(SITE, 'pages', 'overview', 'examples', '1-try.md');
const theme = read(SITE, 'public', 'theme.css');

/** The text between two marks, the first time it stands there. */
function between(text: string, start: string, end: string): string {
  const [, after = ''] = text.split(start, 2);
  return after.slice(0, after.indexOf(end));
}

const cardOf = (id: string): string => between(page, `<li class="confection-card confection-look-${id}">`, '\n</li>');
/** The themes that follow a known design system. */
const PLATFORMS = ['android', 'ios', 'material', 'nebular'];
const OWN_THEMES = ['harbor', 'orchard', 'voltage', 'gazette', 'lagoon'];
const THEMES = [...OWN_THEMES, ...PLATFORMS];
const DEVICE_FONTS: Readonly<Record<string, string>> = { 'System UI': 'system-ui, sans-serif', 'System Mono': 'ui-monospace, monospace' };

describe.each(THEMES)('the card of %s', (id) => {
  const brand = brandSchema.parse(JSON.parse(read(PUBLIC, 'brands', `${id}.json`)));
  const styles = read(PUBLIC, 'demo', id, 'styles.css');
  const card = cardOf(id);
  const look = between(theme, `.confection-look-${id} {`, '}');
  const [primary, secondary] = brand.color;
  const token = (name: string): string => between(styles, `--cf-${name}:`, ';').trim();
  const width = (name: string): string => /^\d+px/u.exec(token(`border-width-${name}`))?.[0] ?? 'none';

  it('names the theme and offers its file', () => {
    expect(card).toContain(`<h4>${brand.name}</h4>`);
    expect(card).toContain(`<a href="/oss/confection/overview/_assets/brands/${id}.json" download="${id}.json">Download the brand file</a>`);
  });

  it('says that the list of names is a list of fonts, and what each is for', () => {
    const fonts = between(card, '<h5>Fonts</h5>', '</dl>');
    expect(Array.from(fonts.matchAll(/<dt>([^<]+)<\/dt>/gu), ([, use]) => use)).toEqual(['Headings', 'Body', 'Plain']);
  });

  it('shows the two colors of the brand file with their values', () => {
    expect(card).toMatch(new RegExp(`Primary.*${primary}.*Secondary.*${secondary}`, 'u'));
    expect(look).toContain(`--first: ${primary.toLowerCase()};`);
    expect(look).toContain(`--second: ${secondary.toLowerCase()};`);
  });

  it('writes the name of each font in that font, from the files of the library', () => {
    for (const [use, { family }] of Object.entries({ heading: brand.type.headings, text: brand.type.body, code: brand.type.plain })) {
      expect(card).toContain(`<dd class="confection-font-${use}">${family}</dd>`);
      const device = DEVICE_FONTS[family];
      expect(look).toContain(`--${use}-font: ${device ?? `"Sample ${family}"`};`);
      const file = device ?? between(between(theme, `font-family: "Sample ${family}";`, '}'), '/overview/_assets/', '"');
      expect(device !== undefined || fs.existsSync(path.join(PUBLIC, file)), file).toBe(true);
    }
  });

  it('shows the corner of the library with its size', () => {
    const { corners } = brand.shape;
    expect(card).toContain(corners === 0 ? 'Square corners' : `<span>${corners}px corners</span>`);
    expect(look).toContain(corners === 0 ? '--corner: 0;' : `--corner: ${corners}px;`);
  });

  it('shows the outline that a card of the library has, or says that it has none', () => {
    const isPlain = token('color-border-container') === 'var(--cf-color-background-surface)';
    expect(card).toContain(isPlain ? '<span>No outline</span>' : `<span>${width('thin')} outline</span>`);
    expect(look).toContain(isPlain ? '--outline: 0;' : `--outline: ${width('thin')};`);
  });

  it('shows the accent line of the library, or says that it has none', () => {
    const hasEdge = !token('border-width-edge').startsWith('0');
    expect(card).toContain(`<span>${hasEdge ? width('edge') : 'No'} accent line</span>`);
    expect(between(look, '--accent-line:', ';').trim()).toBe(hasEdge ? width('edge') : '');
  });
});

/** The parts of a card, each as its opening tag. */
const partsOf = (id: string): string[] => Array.from(cardOf(id).matchAll(/^<(?:h4|h5|p|dl|div class|ul class)\b[^>]*>/gmu), ([part]) => part);

describe('the cards together', () => {
  it('have the same parts in the same order, one for each row of the grid, so that they are in line', () => {
    const rows = Number(/grid-row: span (\d+);/u.exec(between(theme, '.confection-card {', '}'))?.[1]);
    const alike = THEMES.map((id) =>
      partsOf(id).map((part) => part.replace(/^<\w+ class="confection-card-(?:like|platform)">$/u, 'similar in style')),
    );
    expect(alike).toEqual(THEMES.map(() => alike[0]));
    expect(alike[0]).toHaveLength(rows);
  });

  it('fill whole rows of three, as the links to the library and to each app do', () => {
    expect(THEMES.length % 3).toBe(0);
    for (const place of ['demo-library', 'big-demo-app', 'small-demo-app']) {
      const linked = Array.from(page.matchAll(new RegExp(`href="/oss/confection/${place}\\?theme=(\\w+)"`, 'gu')), ([, id]) => id);
      expect(linked).toEqual(THEMES);
    }
  });
});

// The three lists of links to a demo, each of nine: a wall of 27 buttons when all of them stand open.
describe.each([
  ['demo-library', 'Explore the component library', true],
  ['big-demo-app', 'Explore the parcel app', false],
  ['small-demo-app', 'Explore the support desk app', false],
] as const)('the links to %s', (place, title, open) => {
  const section = between(page, `<h4>${title}</h4>`, '\n</details>');
  const before = page.slice(0, page.indexOf(`<h4>${title}</h4>`));

  it('stand in a section that opens and closes without a script, and only the first one starts open', () => {
    expect(before.slice(before.lastIndexOf('<details'))).toBe(
      `<details class="confection-fold confection-explore"${open ? ' open' : ''}>\n<summary>`,
    );
    expect(Array.from(section.matchAll(new RegExp(`href="/oss/confection/${place}\\?theme=`, 'gu')))).toHaveLength(THEMES.length);
  });

  // The website reads a third-level heading as the start of a part of the page, and the three sections are one part.
  it('stand under the one heading of the three sections', () => {
    expect(
      before
        .split('\n### ')
        .slice(1)
        .map((part) => part.slice(0, part.indexOf('\n'))),
    ).toEqual(['Open examples in any theme']);
  });

  it('say in the handle of the section what the demo is, in one sentence that shows while the section is closed', () => {
    const handle = section.slice(0, section.indexOf('</summary>'));
    expect(handle).toMatch(/^<span>[^<.]+\.<\/span>\n$/u);
  });
});

describe.each(PLATFORMS)('the card of the platform %s', (id) => {
  it('names the design system and the component library that it follows', () => {
    const follows = between(cardOf(id), '<div class="confection-card-platform">', '</div>');
    expect(follows).toMatch(/<li>[^<]+, the design system<\/li>\n<li>[^<]+, the component library<\/li>/u);
  });
});

describe.each(OWN_THEMES)('the card of the theme %s', (id) => {
  it('lists real companies of a similar style, each with a drawing of its logo', () => {
    const companies = between(cardOf(id), '<ul class="confection-card-like">', '</ul>').match(/<li>.*<\/li>/gu) ?? [];
    expect(companies.length).toBeGreaterThan(2);
    expect(companies.filter((company) => !/^<li><svg [^>]*aria-hidden="true"[^>]*>.+<\/svg><span>[^<]+<\/span><\/li>$/u.test(company))).toEqual([]);
  });
});

describe('the words of the pages', () => {
  const pages = fs.globSync('pages/**/*.{md,yaml}', { cwd: SITE }).filter((file) => path.basename(file) !== 'history.md');

  it.each(pages)('call a theme a theme, and never a company or a sample brand: %s', (file) => {
    expect(read(SITE, file)).not.toMatch(/sample (?:brand|compan)|made-up (?:brand|compan)|(?:three|five|seven) (?:brands|companies)/iu);
  });
});
