// The tests of the built library: what a build delivers in dist, read as an application reads it. They need a whole build (npm run build:all) and test
// what it wrote, whatever config it was built for: the names come from the list of components that the build writes. The builder has its own tests.
import fs from 'node:fs';
import path from 'node:path';
import { beforeAll, describe, expect, it } from 'vitest';
import { z } from 'zod';
import { DESCRIPTION_FILE, libraryDescriptionSchema } from '../builder/boundaries/library-description.ts';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIST = path.join(ROOT, 'dist');
const COMPONENTS = path.join(DIST, 'html');

/** The list of components that the build writes, as far as these tests read it. */
const docsSchema = z.object({ components: z.array(z.object({ tag: z.string(), encapsulation: z.enum(['shadow', 'scoped', 'none']) })).min(1) });
/** What the server rendering gives back, as far as these tests read it. */
const renderedSchema = z.object({
  html: z.string(),
  diagnostics: z.array(z.object({ level: z.string(), messageText: z.string() })),
  components: z.array(z.object({ tag: z.string() })),
});
const hydrateSchema = z.object({
  renderToString: z.custom<(html: string, options: { fullDocument: boolean }) => Promise<z.input<typeof renderedSchema>>>(
    (value) => typeof value === 'function',
  ),
});
const packageSchema = z.object({ exports: z.record(z.string(), z.union([z.string(), z.record(z.string(), z.string())])) });

/** Whether the build was asked for source maps, as the builder tells the compilers. */
const sourceMapsSchema = z.object({ compilerOptions: z.object({ sourceMap: z.boolean().default(false) }) });
const mapSchema = z.object({ sources: z.array(z.string()), sourcesContent: z.array(z.string()).default([]), mappings: z.string() });
/** The modules that the build writes itself, as they are delivered: they are their own source. */
const WRITTEN_WHOLE = ['confection.js', 'tokens.js', 'runtime.js'];
/** A module that only hands on what another module exports has nothing of the source to show, so its map is empty. */
const handsOn = (script: string): boolean => !/\bclass\b|\bfunction\b|=>/.test(script);

const read = (file: string): string => fs.readFileSync(file, 'utf8');
const pascal = (tag: string): string =>
  tag
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join('');

let tags: readonly string[] = [];
let prefix = '';
let render: (html: string) => Promise<z.infer<typeof renderedSchema>> = () => Promise.reject(new Error('The library is not loaded'));

beforeAll(async () => {
  if (!fs.existsSync(path.join(DIST, 'hydrate', 'index.mjs'))) {
    throw new Error('There is no built library in dist. Build it first: npm run build:all');
  }
  const docs = docsSchema.parse(JSON.parse(read(path.join(DIST, 'docs.json'))));
  tags = docs.components.map((component) => component.tag);
  prefix = (tags[0] ?? '').split('-')[0] ?? '';
  const hydrate = hydrateSchema.parse(await import(path.join(DIST, 'hydrate', 'index.mjs')));
  render = async (html) => renderedSchema.parse(await hydrate.renderToString(html, { fullDocument: false }));
});

describe('the files of the package', () => {
  it('has a script and a types file for every component', () => {
    const missing = tags.flatMap((tag) => [`${tag}.js`, `${tag}.d.ts`]).filter((file) => !fs.existsSync(path.join(COMPONENTS, file)));
    expect(missing).toEqual([]);
  });

  it('registers every component in the module that registers all, and no other', () => {
    const calls = [...read(path.join(COMPONENTS, 'confection.js')).matchAll(/^ {2}defineCustomElement(\w+)\(\);$/gm)].map((found) => found[1] ?? '');
    expect(calls.toSorted()).toEqual(tags.map(pascal).toSorted());
  });

  it('has every file that the package offers to an application', () => {
    const offered = Object.values(packageSchema.parse(JSON.parse(read(path.join(ROOT, 'package.json')))).exports).flatMap((entry) =>
      typeof entry === 'string' ? [entry] : Object.values(entry),
    );
    const missing = offered.filter((file) => !file.includes('*') && !fs.existsSync(path.join(ROOT, file)));
    expect(offered.length).toBeGreaterThan(0);
    expect(missing).toEqual([]);
  });

  // The script for a server is not here: Stencil writes no map for it, and does not minify it.
  it('has a source map with the text of the source for every compiled script, or for none when the config turns them off', () => {
    const on = sourceMapsSchema.parse(JSON.parse(read(path.join(ROOT, '.build', 'source-maps.tsconfig.json')))).compilerOptions.sourceMap;
    const scripts = ['html', 'react', 'vue', 'angular', 'email'].flatMap((folder) =>
      fs
        .readdirSync(path.join(DIST, folder))
        .filter((name) => /\.m?js$/.test(name) && !WRITTEN_WHOLE.includes(name))
        .map((name) => path.join(DIST, folder, name)),
    );
    const mapOf = (file: string): z.infer<typeof mapSchema> | undefined =>
      fs.existsSync(`${file}.map`) ? mapSchema.parse(JSON.parse(read(`${file}.map`))) : undefined;
    const complete = (file: string): boolean => {
      const map = mapOf(file);
      return (
        map !== undefined &&
        (map.mappings !== '' || handsOn(read(file))) &&
        map.sourcesContent.length === map.sources.length &&
        read(file)
          .trimEnd()
          .endsWith(`//# sourceMappingURL=${path.basename(file)}.map`)
      );
    };
    const wrong = scripts.filter((file) => (on ? !complete(file) : mapOf(file) !== undefined || read(file).includes('sourceMappingURL=')));
    expect(scripts.length).toBeGreaterThan(tags.length);
    expect(wrong.map((file) => path.relative(DIST, file))).toEqual([]);
  });

  it('has the same prefix on every component', () => {
    expect(tags.filter((tag) => !tag.startsWith(`${prefix}-`))).toEqual([]);
  });
});

const described = () => libraryDescriptionSchema.parse(JSON.parse(read(path.join(DIST, DESCRIPTION_FILE))));

describe('the description of the library', () => {
  it('holds every component of the library once, under an item, with the prefix of the library', () => {
    const { prefix: stated, items } = described();
    expect(stated).toBe(prefix);
    expect(items.flatMap((item) => item.components.map((component) => component.tag)).toSorted()).toEqual([...tags].toSorted());
  });

  it('holds every class that a page can use: each class of the stylesheet of the elements belongs to an item or to the base styles', () => {
    const { baseClasses, items } = described();
    const named = new Set(
      [baseClasses, ...items.map((item) => item.classes)].flatMap((classes) => [...classes.blocks, ...classes.elements, ...classes.variants]),
    );
    const sheet = read(path.join(ROOT, 'src', 'generated', 'elements.css')).replace(/\/\*[\s\S]*?\*\//g, '');
    const used = [...sheet.matchAll(new RegExp(`\\.(${prefix}-[A-Za-z0-9_-]+)`, 'g'))].map((found) => found[1] ?? '');
    expect(used.length).toBeGreaterThan(0);
    expect([...new Set(used)].filter((name) => !named.has(name))).toEqual([]);
  });

  it('holds every custom property that the stylesheet of the tokens sets, and no other', () => {
    const { tokens, palette, codeColors, bandImage } = described();
    const parts = palette.flatMap(({ name, light }) => Object.keys(light).map((part) => `--${prefix}-palette-${name}-${part}`));
    const held = [...tokens, ...codeColors, ...(bandImage ? [bandImage] : [])].map((one) => one.property);
    // The four properties with no name of a color are what the attribute data-color sets on one element.
    const onElement = ['background', 'foreground', 'border', 'icon'].map((part) => `--${prefix}-palette-${part}`);
    const set = [...read(path.join(ROOT, 'src', 'generated', 'tokens.css')).matchAll(/(?<=[{;])(--[\w-]+):/g)].map((found) => found[1] ?? '');
    expect([...held, ...parts, ...onElement].toSorted()).toEqual([...new Set(set)].toSorted());
  });

  it('holds the declaration of every type that a declaration in it names, but for those of the browser and of TypeScript', () => {
    // The list of icons is in the description itself, as names.
    const OUTSIDE = new Set([
      'Array',
      'ArrayBufferView',
      'Date',
      'Element',
      'Function',
      'HTMLElement',
      'ICON_PATHS',
      'Map',
      'Node',
      'Omit',
      'Partial',
      'Promise',
      'Readonly',
      'ReadonlyArray',
      'Record',
      'VNode',
    ]);
    const nameless = described()
      .items.flatMap((item) => item.components)
      .flatMap(({ tag, types }) => {
        const own = new Set(types.map((type) => type.name));
        const named = types.flatMap(({ declaration }) => declaration.replace(/\/\*[\s\S]*?\*\/|\/\/.*|'[^'\n]*'/g, '').match(/\b[A-Z]\w*/g) ?? []);
        return [...new Set(named)].filter((name) => !own.has(name) && !OUTSIDE.has(name)).map((name) => `${tag}: ${name}`);
      });
    expect(nameless).toEqual([]);
  });

  it('lists the values of every setting that takes one of a fixed set', () => {
    // A setting with one of these names picks a look or a place that the library draws. Any other text would draw nothing of its own.
    const FIXED = new Set([
      'align',
      'density',
      'direction',
      'format',
      'layout',
      'orientation',
      'placement',
      'scale',
      'sentiment',
      'size',
      'tone',
      'variant',
    ]);
    const settings = described()
      .items.flatMap((item) => item.components)
      .flatMap(({ tag, properties }) => properties.map((property) => ({ tag, ...property })));
    const fixed = settings.filter(({ name, type }) => FIXED.has(name) && type !== 'number');
    expect(fixed.length).toBeGreaterThan(0);
    expect(fixed.filter(({ values = [] }) => values.length < 2).map(({ tag, name, type }) => `${tag} ${name}: ${type}`)).toEqual([]);
  });

  it('says nothing of the machine or the tools that built it', () => {
    expect(read(path.join(DIST, DESCRIPTION_FILE))).not.toMatch(/\.build\/|\/src\/|"timestamp"|compiler|stencil/i);
  });
});

describe('the library rendered on a server', () => {
  it('renders every component, with no error', async () => {
    const rendered = await render(tags.map((tag) => `<${tag}></${tag}>`).join(''));
    expect(rendered.diagnostics).toEqual([]);
    expect(rendered.components.map((component) => component.tag).toSorted()).toEqual([...tags].toSorted());
    expect(tags.filter((tag) => !new RegExp(`<${tag} [^>]*class="[^"]*hydrated`).test(rendered.html))).toEqual([]);
  });

  it('renders a component with its settings, its content, and its own styles inside it', async () => {
    const { html } = await render(`<${prefix}-button variant="secondary">Save</${prefix}-button>`);
    expect(html).toMatch(new RegExp(`<${prefix}-button [^>]*variant="secondary"[^>]*><template shadowrootmode="open"`));
    const button = /<button [^>]*>/.exec(html)?.[0] ?? '';
    expect(button).toContain(`class="${prefix}-button ${prefix}-button--secondary`);
    expect(button).toContain('part="button"');
    expect(html).toMatch(/<template shadowrootmode="open"[^>]*><style[^>]*>[^<]+<\/style>/);
    expect(html).toMatch(new RegExp(`Save\\s*</${prefix}-button>`));
  });

  it('gives a setting that was left out its default', async () => {
    const { html } = await render(`<${prefix}-button></${prefix}-button>`);
    expect(html).toMatch(new RegExp(`<button [^>]*class="${prefix}-button ${prefix}-button--primary`));
  });
});
