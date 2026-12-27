// The demo libraries of the website, site/pages/<brand>-demo-library: each shows the library as it is now, and its page shows the brand file it was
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
const pageOf = (brand: string): string => path.join(PAGES, `${brand}-demo-library`);
const libraryOf = (brand: string): string => path.join(pageOf(brand), 'public', 'library');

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
    const stories = Object.values(entries).filter(({ type, title }) => type === 'story' && title.startsWith('Components/'));
    expect(stories).toHaveLength(items.flatMap(({ samples }) => samples).length);
  });

  it('has a page that shows the whole brand file, offers it as a file, and is linked from the project page', () => {
    const page = read(pageOf(brand), 'page.md');
    const [, shown] = new RegExp(`\`\`\`javascript ${brand}\\.json\\n(.*?)\`\`\``, 's').exec(page) ?? [];
    expect(shown?.trim()).toBe(read(BRANDS, `${brand}.json`).trim());
    expect(page).toContain(`href="/oss/confection/overview/_assets/brands/${brand}.json" download=`);
    const [beforeTheApp = ''] = read(PAGES, 'overview', 'examples', '1-try.md').split('```oss-demo');
    expect(beforeTheApp).toContain(`href="/oss/confection/${brand}-demo-library"`);
  });
});
