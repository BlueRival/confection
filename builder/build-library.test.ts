// The step before the Stencil build, whole, in a folder of its own: what it writes for a config with the names of the source and for two configs with
// other names. The folder holds links to the source of the library and a generated folder of its own, so nothing of the checkout is written.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { buildLibrary } from './build-library.ts';
import { removeWhole } from './pipeline/remove-tree.ts';
import type { JsonValue } from './pipeline/schemas.ts';
import { finishLibrary } from './finish-library.ts';
import { libraryDescriptionSchema, sourceItemsSchema } from './boundaries/library-description.ts';
import { stencilDocsSchema } from './boundaries/stencil-docs.ts';
import { parseConfig } from './config/parse-config.ts';
import { fixtureConfig } from './fixtures/token-pipeline.ts';

const SOURCE = path.join(import.meta.dirname, '..', 'src');
const GENERATED = [
  'custom-media.css',
  'elements.css',
  'email-templates.ts',
  'heatmap-info-scale.css',
  'icons.css',
  'palette-shadow.css',
  'palette.ts',
  'tokens.css',
  'tokens.d.mts',
  'tokens.mjs',
  'values.ts',
];

let base = '';
const roots = new Map<string, string>();
const reports = new Map<string, readonly string[]>();
const at = (name: string, ...parts: string[]): string => path.join(roots.get(name) ?? '', ...parts);
const text = (name: string, ...parts: string[]): string => fs.readFileSync(at(name, ...parts), 'utf8');

// A root whose source is the source of the checkout by links, read only, with its own folders for what a build writes.
async function build(name: string, config: ReturnType<typeof parseConfig>): Promise<void> {
  const root = path.join(base, name);
  fs.mkdirSync(path.join(root, 'src'), { recursive: true });
  for (const entry of fs.readdirSync(SOURCE).filter((one) => one !== 'generated' && one !== 'tsconfig.json')) {
    fs.symlinkSync(path.join(SOURCE, entry), path.join(root, 'src', entry));
  }
  // What an earlier build left, which this build must not keep.
  fs.mkdirSync(path.join(root, 'dist'));
  fs.writeFileSync(path.join(root, 'dist', 'old.js'), '');
  roots.set(name, root);
  reports.set(name, await buildLibrary(root, config, root));
}

// A config with the names of the source: nothing in it asks for a copy of the source.
const IN_SOURCE_NAMES = {
  color: {
    seeds: {
      from: 'keys',
      keys: [
        { hex: '#2557D6', name: 'blue' },
        { hex: '#C2255C', name: 'pink' },
      ],
    },
  },
  brand: { officialSite: true },
};

// The four builds share nothing, so they run at the same time. Four builds take about 3 seconds here, more on a small, busy machine, so the
// setup has a budget of its own above the default of 10 seconds.
const SETUP_BUDGET = 60_000;

beforeAll(async () => {
  base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'build-library-')));
  const publicConfig = {
    minify: false,
    ...JSON.parse(fs.readFileSync(path.join(import.meta.dirname, 'fixtures', 'public.json'), 'utf8')),
    brand: { officialSite: false },
  };
  await Promise.all([
    build('source', parseConfig(IN_SOURCE_NAMES)),
    build('lean', { ...fixtureConfig('lean'), sourceMaps: false }),
    build('hidden', parseConfig({ ...IN_SOURCE_NAMES, obfuscate: true, sourceMaps: false })),
    build('public', parseConfig(publicConfig)),
  ]);
}, SETUP_BUDGET);
afterAll(() => removeWhole(base));

describe.each(['source', 'lean', 'public'])('the build of the config %s', (name) => {
  it('writes what the components import, and nothing else there', () => {
    expect(fs.readdirSync(at(name, 'src', 'generated')).toSorted()).toEqual(GENERATED);
  });

  it('writes the fonts and the types of the email module in the work folder', () => {
    expect(fs.existsSync(at(name, '.build', 'fonts.css'))).toBe(true);
    expect(text(name, '.build', 'email', 'index.d.ts')).toContain(
      'export type EmailLayout = "alert-email" | "announcement-email" | "digest-email" | "single-column-email";',
    );
  });

  it('leaves nothing of an earlier build in the output folder', () => {
    expect(fs.existsSync(at(name, 'dist'))).toBe(false);
  });
});

const mapsOf = (name: string): JsonValue => JSON.parse(text(name, '.build', 'source-maps.tsconfig.json'));

describe('the source maps', () => {
  it('are on for a config that does not name them, and off for a config that turns them off', () => {
    expect([mapsOf('source'), mapsOf('lean')]).toEqual([{ compilerOptions: { sourceMap: true, inlineSources: true } }, { compilerOptions: {} }]);
  });
});

describe('the minified and the obfuscated library', () => {
  it('tells the Stencil build whether to minify the scripts: yes, unless the config turns it off', () => {
    expect(JSON.parse(text('source', '.build', 'minify.json'))).toEqual({ minify: true });
    expect(JSON.parse(text('public', '.build', 'minify.json'))).toEqual({ minify: false });
  });

  it('compiles a copy of the source with no private name in it, for a config that asks for an obfuscated library', () => {
    expect(JSON.parse(text('hidden', '.build', 'source.json'))).toEqual({ srcDir: path.join('.build', 'src'), tsconfig: 'tsconfig.build.json' });
    const scripts = fs.readdirSync(at('hidden', '.build', 'src'), { recursive: true, encoding: 'utf8' }).filter((file) => /\.tsx?$/.test(file));
    const declared = scripts.flatMap((file) =>
      [...text('hidden', '.build', 'src', file).matchAll(/^\s*(?:@\w+\([^)]*\) )?private (?!static |constructor\()(?:\w+ )*(\w+)/gm)].map(
        (found) => found[1] ?? '',
      ),
    );
    expect(declared.length).toBeGreaterThan(0);
    expect(declared.filter((name) => !/^_[0-9a-f]{8}$/.test(name))).toEqual([]);
  });
});

describe('a config with the names of the source', () => {
  it('compiles the source itself', () => {
    expect(fs.existsSync(at('source', '.build', 'source.json'))).toBe(false);
    expect(fs.existsSync(at('source', '.build', 'src'))).toBe(false);
  });
});

const tests = (folder: string): string[] =>
  fs.readdirSync(folder, { recursive: true, encoding: 'utf8' }).filter((file) => /\.(spec|test)\.ts$/.test(file));

describe('a config with another prefix and other color families', () => {
  it('compiles a copy of the source, which the Stencil build is told of', () => {
    expect(JSON.parse(text('lean', '.build', 'source.json'))).toEqual({ srcDir: path.join('.build', 'src'), tsconfig: 'tsconfig.build.json' });
  });

  // Stencil reads each entry of "include" as a path from the root of the library, and warns when none is the source folder it compiles.
  it('tells the Stencil build of a tsconfig whose include is the folder of the copy', () => {
    const tsconfig: JsonValue = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, '..', 'tsconfig.build.json'), 'utf8'));
    expect(tsconfig).toEqual({ extends: './tsconfig.json', include: [path.join('.build', 'src')], exclude: [] });
  });

  it('gives the lines that the engines report', () => {
    expect(reports.get('lean')?.length).toBeGreaterThan(0);
  });

  it('has its prefix in every tag of the copy and in the generated files', () => {
    expect(text('lean', '.build', 'src', 'components', 'actions', 'button', 'button.tsx')).toContain("tag: 'lnx-button'");
    expect(text('lean', 'src', 'generated', 'elements.css')).not.toMatch(/[.-]cf-/);
    expect(text('lean', '.build', 'src', 'generated', 'tokens.css')).toBe(text('lean', 'src', 'generated', 'tokens.css'));
  });

  it('leaves the spec files and the test files out of the copy', () => {
    expect(tests(at('lean', 'src')).some((file) => file.endsWith('.test.ts'))).toBe(true);
    expect(tests(at('lean', 'src')).some((file) => file.endsWith('.spec.ts'))).toBe(true);
    expect(tests(at('lean', '.build', 'src'))).toEqual([]);
  });

  it('leaves the files of guidance out of the copy', () => {
    expect(fs.existsSync(at('lean', 'src', 'components', 'actions', 'button', 'button.guidance.md'))).toBe(true);
    expect(fs.existsSync(at('lean', '.build', 'src', 'components', 'actions', 'button', 'button.guidance.md'))).toBe(false);
  });

  it('leaves the files of samples out of the copy', () => {
    expect(fs.existsSync(at('lean', 'src', 'components', 'actions', 'button', 'button.samples.ts'))).toBe(true);
    expect(fs.existsSync(at('lean', '.build', 'src', 'components', 'actions', 'button', 'button.samples.ts'))).toBe(false);
    expect(fs.existsSync(at('lean', '.build', 'src', 'examples', 'letterhead.example.ts'))).toBe(false);
  });

  it('leaves the tag types that the Stencil build writes out of the copy', () => {
    expect(fs.existsSync(at('lean', '.build', 'src', 'components.d.ts'))).toBe(false);
  });
});

describe('a config with words of its own', () => {
  it('names the account in its words, in the copy and in the stylesheet of the classes', () => {
    const identifier = text('public', '.build', 'src', 'components', 'page', 'page-header-block', 'page-header-block.tsx');
    expect(identifier).toContain("tag: 'ec-page-header-block'");
    expect(identifier).toContain("@Prop() department = '';");
    const sheet = text('public', 'src', 'generated', 'elements.css');
    expect(sheet).toContain('.ec-page-header-block__department');
    expect(sheet).not.toContain('page-header-block__account');
  });

  it('names the values of the email templates in its words', () => {
    const templates = text('public', 'src', 'generated', 'email-templates.ts');
    expect(templates).toContain('{{footer.department}}');
    expect(templates).not.toContain('{{footer.account}}');
  });

  it('copies the font files of its families', () => {
    expect(fs.readdirSync(at('public', '.build', 'fonts')).toSorted()).toEqual(['aleo', 'atkinson-hyperlegible-mono', 'atkinson-hyperlegible-next']);
  });
});

const itemsOf = (name: string) => sourceItemsSchema.parse(JSON.parse(text(name, '.build', 'items.json')));
const itemOf = (name: string, id: string) => itemsOf(name).items.find((item) => item.id === id);

const idsOf = (name: string): string[] => itemsOf(name).items.map((item) => item.id);

describe('the items that the step before the build hands on', () => {
  it('are the same items for every config', () => {
    expect(idsOf('source').length).toBeGreaterThan(0);
    expect(idsOf('lean')).toEqual(idsOf('source'));
  });

  it('carry the prefix of the config in their classes and their samples', () => {
    expect(itemsOf('lean').prefix).toBe('lnx');
    expect(itemOf('lean', 'heading')?.classes.blocks).toEqual(['lnx-heading']);
    expect(JSON.stringify(itemsOf('lean'))).not.toMatch(/\bcf-[a-z]/);
  });

  it('carry the classes of every rule that the build writes, with those of the base styles beside the items', () => {
    const scale = [...text('source', 'src', 'generated', 'heatmap-info-scale.css').matchAll(/\.(cf-[\w-]+)/g)].map((found) => found[1]);
    expect(scale.length).toBe(9);
    expect(itemOf('source', 'heatmap')?.classes.variants).toEqual(expect.arrayContaining(scale));
    expect(itemsOf('lean').baseClasses.blocks).toEqual(['lnx-whole']);
    expect(itemsOf('lean').icons).toEqual(expect.arrayContaining(['menu', 'search']));
  });

  it('carry the tokens that their stylesheets read, by the names of the config, with those of the host element and of the rules that the build writes', () => {
    const names = (name: string, id: string): string[] => (itemOf(name, id)?.tokens ?? []).map((token) => token.name);
    expect(itemOf('lean', 'button')?.tokens.find((token) => token.name === 'color.action.primary.background')?.properties).toContain('background');
    const known = new Set(itemsOf('lean').tokens.map((token) => token.name));
    expect(
      itemsOf('lean')
        .items.flatMap((item) => item.tokens)
        .filter((token) => !known.has(token.name)),
    ).toEqual([]);
    expect(names('source', 'heatmap').some((token) => token.startsWith('color.dataviz.'))).toBe(true);
    const host = fs.readFileSync(path.join(SOURCE, 'components', 'data-display', 'drill-down', 'drill-down.host.css'), 'utf8');
    const read = [...host.matchAll(/var\(--cf-([\w-]+)/g)].map((found) => found[1]);
    expect(names('source', 'drill-down').map((token) => token.replaceAll('.', '-'))).toEqual(expect.arrayContaining(read));
  });

  it('carry their guidance in the names of the config, every one of them', () => {
    const guidanceOf = ['source', 'public'].map((name) => JSON.stringify(itemOf(name, 'chart-tooltip')?.guidance));
    expect(guidanceOf).toEqual([expect.stringContaining('`cf-chart-tooltip`'), expect.stringContaining('`ec-chart-tooltip`')]);
    expect(
      itemsOf('source')
        .items.filter((item) => item.guidance === undefined)
        .map((item) => item.id),
    ).toEqual([]);
  });

  it('carry the words of the config in the settings of their samples', () => {
    const identifier = itemOf('public', 'page-header-block');
    expect(identifier?.samples[0]?.tag).toBe('ec-page-header-block');
    expect(Object.keys(identifier?.samples[0]?.settings ?? {})).toContain('department');
  });
});

// The step after the Stencil build, on the root of the config with its own words. What the Stencil build writes is stood in for by the few files that the
// step reads; the edits it makes to them are tested as text where they are defined.
describe('the step after the Stencil build', () => {
  const REACT = [
    "import type { StencilReactComponent, EventName } from '@stencil/react-output-target/runtime';",
    'export const EcButton: StencilReactComponent<EcButtonElement, EcButtonEvents, Components.EcButton> = /*@__PURE__*/ createComponent<EcButtonElement, EcButtonEvents, Components.EcButton>({',
    "    tagName: 'ec-button',",
    '    elementClass: EcButtonElement,',
    '});',
    '',
  ].join('\n');
  const DOCS = stencilDocsSchema.parse({
    components: [
      {
        filePath: '.build/src/components/actions/button/button.tsx',
        tag: 'ec-button',
        docs: 'Starts an action.',
        props: [],
        events: [],
        methods: [],
        slots: [],
        parts: [],
        dependencies: [],
      },
    ],
    typeLibrary: {},
  });
  const built = new Map([
    ['dist/html/index.d.ts', "export { EcButton, defineCustomElement as defineCustomElementEcButton } from './ec-button.js';\n"],
    ['dist/html/ec-button.d.ts', 'interface EcButton extends Components.EcButton, HTMLElement {}\n'],
    ['dist/types/components.d.ts', '    interface HTMLEcButtonElement extends Components.EcButton, HTMLStencilElement {\n'],
    [
      '.build/wrappers/angular/components.ts',
      "@Component({\n  outputs: ['ec-press'],\n})\nclass A {\n  @Output() ecPress = new EventEmitter();\n}\n",
    ],
    ['.build/wrappers/react/components.ts', REACT],
    ['.build/wrappers/vue/components.ts', "import { defineContainer } from '@stencil/vue-output-target/runtime';\n"],
  ]);

  beforeAll(async () => {
    for (const [file, content] of built) {
      fs.mkdirSync(path.dirname(at('public', file)), { recursive: true });
      fs.writeFileSync(at('public', file), content);
    }
    // The mock of the list of components holds the button, so the items that the step is handed are the button and one that is only classes.
    const { items, ...rest } = itemsOf('public');
    fs.writeFileSync(
      at('public', '.build', 'items.json'),
      JSON.stringify({ ...rest, items: items.filter((item) => ['button', 'heading'].includes(item.id)) }),
    );
    fs.writeFileSync(at('public', 'dist', 'docs.json'), JSON.stringify(DOCS));
    fs.writeFileSync(at('public', 'package.json'), JSON.stringify({ name: 'acme-ui' }));
    await finishLibrary(at('public'));
  });

  it('writes the description of the library, with the items and their components', () => {
    const { prefix, items } = libraryDescriptionSchema.parse(JSON.parse(text('public', 'dist', 'library.json')));
    expect(prefix).toBe('ec');
    expect(items.map((item) => [item.id, item.description, item.components.map((component) => component.tag)])).toEqual([
      ['button', 'Starts an action.', ['ec-button']],
      ['heading', expect.stringMatching(/^A heading is /), []],
    ]);
  });

  it('writes the entries for Astro, Ember and SolidJS, with what they run', () => {
    expect(fs.readdirSync(at('public', 'dist', 'astro'))).toEqual(expect.arrayContaining(['components', 'index.d.ts', 'runtime.js']));
    expect(text('public', 'dist', 'ember', 'index.js')).toContain("export { EcButton } from './components/ec-button.js';");
    expect(text('public', 'dist', 'ember', 'addon-main.cjs')).toContain('acme-ui');
    expect(text('public', 'dist', 'ember', 'runtime.js')).toContain('applySettings');
    expect(text('public', 'dist', 'solid', 'index.js')).toContain("component('ec-button', defineEcButton)");
    expect(text('public', 'dist', 'solid', 'runtime.js')).toContain('inSolid');
    expect(text('public', 'dist', 'solid-1', 'index.js')).toContain("import { inSolid1 } from '../solid/runtime.js';");
    expect(fs.readdirSync(at('public', 'dist', 'solid-1'))).toEqual(['index.d.ts', 'index.js']);
  });

  it('writes the module that registers every component, and gives the entry the types of the tags', () => {
    expect(text('public', 'dist', 'html', 'confection.js')).toContain('defineCustomElementEcButton();');
    expect(text('public', 'dist', 'html', 'confection.d.ts')).toContain('export declare function loadConfection(): void;');
    expect(text('public', 'dist', 'html', 'index.d.ts')).toContain("export type * from '../types/components';");
  });

  it('makes the element of every tag an HTML element, in the types and in the wrappers', () => {
    expect(text('public', 'dist', 'html', 'ec-button.d.ts')).toContain('Omit<Components.EcButton, keyof HTMLElement>');
    expect(text('public', 'dist', 'types', 'components.d.ts')).toContain('Omit<Components.EcButton, keyof HTMLStencilElement>');
    expect(text('public', '.build', 'wrappers', 'react', 'components.ts')).toContain('TagComponent<EcButtonEvents, Components.EcButton>');
    expect(text('public', '.build', 'wrappers', 'react', 'components.ts')).toContain("from './runtime.js'");
    expect(text('public', '.build', 'wrappers', 'angular', 'components.ts')).toContain("@Output('ec-press') ecPress");
  });

  it('gives the wrappers the runtimes that are in the library, with their types and licenses', () => {
    expect(text('public', '.build', 'wrappers', 'vue', 'components.ts')).toBe("import { defineContainer } from './runtime.js';\n");
    for (const framework of ['react', 'vue']) {
      expect(fs.readdirSync(at('public', 'dist', framework))).toEqual(expect.arrayContaining(['runtime.js', 'runtime.d.ts']));
    }
    expect(text('public', 'dist', 'THIRD-PARTY-LICENSES.txt')).toContain('@stencil/core');
  });

  it('writes an email module that runs with no browser and fills a layout in the words of the config', async () => {
    const email = await import(at('public', 'dist', 'email', 'index.js'));
    expect(Object.keys(email).length).toBeGreaterThan(0);
    expect(text('public', 'dist', 'email', 'index.js')).toContain('footer.department');
    expect(text('public', 'dist', 'email', 'index.d.ts')).toBe(text('public', '.build', 'email', 'index.d.ts'));
  });

  it('writes the email module as a script that can be read, for a config that turns minifying off', () => {
    expect(text('public', 'dist', 'email', 'index.js')).toMatch(/^ {2}return /m);
  });

  it('delivers one stylesheet, with the faces of the fonts, the elements and the icons', () => {
    const sheet = text('public', 'dist', 'styles.css');
    const parts = [
      ['.build', 'fonts.css'],
      ['src', 'generated', 'elements.css'],
      ['src', 'generated', 'icons.css'],
    ];
    expect(parts.map((part) => sheet.includes(text('public', ...part).trimEnd()))).toEqual([true, true, true]);
    const fonts = [...sheet.matchAll(/url\("(\.\/fonts\/[^"]+)"\)/g)].map(([, file = '']) => file);
    expect(fonts.length).toBeGreaterThan(0);
    expect(fonts.filter((file) => !fs.existsSync(at('public', 'dist', file)))).toEqual([]);
    expect(text('public', 'dist', 'custom-media.css')).toBe(text('public', 'src', 'generated', 'custom-media.css'));
  });

  it('delivers the fonts and the token values', () => {
    expect(fs.readdirSync(at('public', 'dist', 'fonts')).toSorted()).toEqual(fs.readdirSync(at('public', '.build', 'fonts')).toSorted());
    expect(text('public', 'dist', 'html', 'tokens.js')).toBe(text('public', 'src', 'generated', 'tokens.mjs'));
    expect(text('public', 'dist', 'html', 'tokens.d.ts')).toBe(text('public', 'src', 'generated', 'tokens.d.mts'));
  });

  it('leaves the entry as it is when it is run again', async () => {
    const before = text('public', 'dist', 'html', 'index.d.ts');
    fs.writeFileSync(at('public', '.build', 'wrappers', 'angular', 'components.ts'), built.get('.build/wrappers/angular/components.ts') ?? '');
    fs.writeFileSync(at('public', '.build', 'wrappers', 'react', 'components.ts'), REACT);
    await finishLibrary(at('public'));
    expect(text('public', 'dist', 'html', 'index.d.ts')).toBe(before);
  });

  it('stops at a built library with no component', async () => {
    fs.mkdirSync(at('lean', 'dist', 'html'), { recursive: true });
    fs.writeFileSync(at('lean', 'dist', 'html', 'index.d.ts'), '');
    await expect(finishLibrary(at('lean'))).rejects.toThrow('exports no component');
  });
});
