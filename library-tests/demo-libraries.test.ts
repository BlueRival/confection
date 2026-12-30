// The demo libraries of the website, site/pages/demo-library: each shows the library as it is now, and the page shows the brand file it was
// built from. demo-visitor.test.ts uses them in the browsers.
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { libraryDescriptionSchema } from '../builder/boundaries/library-description.ts';
import { sourceOf } from '../builder/site-demo/source-of-demos.ts';
import { MADE_FROM } from '../builder/site-demo/write-demo-libraries.ts';

const ROOT = path.resolve(import.meta.dirname, '..');
const PAGES = path.join(ROOT, 'site', 'pages');
const BRANDS = path.join(PAGES, 'overview', 'public', 'brands');
const brands = fs.readdirSync(BRANDS).map((file) => path.basename(file, '.json'));
const read = (...parts: string[]): string => fs.readFileSync(path.join(...parts), 'utf8');
const PAGE = path.join(PAGES, 'demo-library');
const libraryOf = (brand: string): string => path.join(PAGE, 'public', 'library', brand);

describe.each(brands)('the demo library of %s', (brand) => {
  it('was built from the library as it is now. If not, run npm run -s build:all and then npm run -s build:site-demo', () => {
    const { source } = z.object({ source: z.string() }).parse(JSON.parse(read(libraryOf(brand), MADE_FROM)));
    expect(source).toBe(sourceOf(ROOT, path.join(BRANDS, `${brand}.json`)));
  });

  it('has every sample of every component', () => {
    const { items } = libraryDescriptionSchema.parse(JSON.parse(read(ROOT, 'dist', 'library.json')));
    const { entries } = z
      .object({ entries: z.record(z.string(), z.object({ type: z.string(), title: z.string() })) })
      .parse(JSON.parse(read(libraryOf(brand), 'index.json')));
    const stories = Object.values(entries).filter(
      ({ type, title }) => type === 'story' && title.startsWith('Components/') && !title.endsWith('/All charts'),
    );
    expect(stories).toHaveLength(items.flatMap(({ samples }) => samples).length);
  });

  it('is on the page, which shows the whole brand file, offers it as a file, offers the brand as a choice, and is linked from the project page', () => {
    const page = read(PAGE, 'page.md');
    const [, shown] = new RegExp(`\`\`\`javascript ${brand}\\.json\\n(.*?)\`\`\``, 's').exec(page) ?? [];
    expect(shown?.trim()).toBe(read(BRANDS, `${brand}.json`).trim());
    expect(page).toContain(`href="/oss/confection/overview/_assets/brands/${brand}.json" download=`);
    expect(page).toContain(`type="radio" name="confection-choice" value="${brand}"`);
    expect(read(PAGES, 'overview', 'examples', '1-try.md')).toContain(`href="/oss/confection/demo-library?theme=${brand}"`);
  });
});
