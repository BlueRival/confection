// The step before the Stencil build, whole, in a folder of its own: what it writes for a config with the names of the source and for two configs with
// other names. The folder holds links to the source of the library and a generated folder of its own, so nothing of the checkout is written.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { buildLibrary } from './build-library.ts';
import { parseConfig } from './config/parse-config.ts';
import { fixtureConfig } from './fixtures/token-pipeline.ts';

const SOURCE = path.join(import.meta.dirname, '..', 'src');
const GENERATED = ['custom-media.css', 'elements.css', 'email-templates.ts', 'heatmap-info-scale.css', 'icons.css', 'palette-shadow.css', 'palette.ts', 'tokens.css', 'tokens.d.mts', 'tokens.mjs', 'values.ts'];

let base = '';
const roots = new Map<string, string>();
const reports = new Map<string, readonly string[]>();
const at = (name: string, ...parts: string[]): string => path.join(roots.get(name) ?? '', ...parts);
const text = (name: string, ...parts: string[]): string => fs.readFileSync(at(name, ...parts), 'utf8');

// A root whose source is the source of the checkout by links, read only, with its own folders for what a build writes.
async function build(name: string, config: ReturnType<typeof parseConfig>): Promise<void> {
  const root = path.join(base, name);
  fs.mkdirSync(path.join(root, 'src'), { recursive: true });
  for (const name of fs.readdirSync(SOURCE).filter((one) => one !== 'generated')) fs.symlinkSync(path.join(SOURCE, name), path.join(root, 'src', name));
  // What an earlier build left, which this build must not keep.
  fs.mkdirSync(path.join(root, 'dist'));
  fs.writeFileSync(path.join(root, 'dist', 'old.js'), '');
  roots.set(name, root);
  reports.set(name, await buildLibrary(root, config));
}

beforeAll(async () => {
  base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'build-library-')));
  await build('source', parseConfig({ color: { seeds: { from: 'keys', keys: [{ hex: '#2557D6', name: 'blue' }, { hex: '#C2255C', name: 'pink' }] } }, brand: { officialSite: true, site: 'example.gov' } }));
  await build('lean', fixtureConfig('lean'));
  await build('public', parseConfig({ ...JSON.parse(fs.readFileSync(path.join(import.meta.dirname, 'fixtures', 'public.json'), 'utf8')), brand: { officialSite: false } }));
});
afterAll(() => {
  fs.rmSync(base, { recursive: true });
});

describe.each(['source', 'lean', 'public'])('the build of the config %s', (name) => {
  it('writes what the components import, and nothing else there', () => {
    expect(fs.readdirSync(at(name, 'src', 'generated')).sort()).toEqual(GENERATED);
  });

  it('writes the fonts and the types of the email module in the work folder', () => {
    expect(fs.existsSync(at(name, '.build', 'fonts', 'fonts.css'))).toBe(true);
    expect(text(name, '.build', 'email', 'index.d.ts')).toContain('export type EmailLayout = "alert-email" | "announcement-email" | "digest-email" | "single-column-email";');
  });

  it('leaves nothing of an earlier build in the output folder', () => {
    expect(fs.existsSync(at(name, 'dist'))).toBe(false);
  });
});

describe('a config with the names of the source and every item', () => {
  it('compiles the source itself', () => {
    expect(fs.existsSync(at('source', '.build', 'source.json'))).toBe(false);
    expect(fs.existsSync(at('source', '.build', 'src'))).toBe(false);
  });

  it('has the official banner in the stylesheet of the classes', () => {
    expect(text('source', 'src', 'generated', 'elements.css')).toContain('.bx-official-banner');
  });
});

describe('a config with another prefix and other color families', () => {
  it('compiles a copy of the source, which the Stencil build is told of', () => {
    expect(JSON.parse(text('lean', '.build', 'source.json'))).toEqual({ srcDir: path.join('.build', 'src'), tsconfig: path.join('.build', 'tsconfig.json') });
    expect(JSON.parse(text('lean', '.build', 'tsconfig.json'))).toEqual({ extends: '../tsconfig.json', include: ['src'] });
  });

  it('gives the lines that the engines report', () => {
    expect(reports.get('lean')?.length).toBeGreaterThan(0);
  });

  it('has its prefix in every tag of the copy and in the generated files', () => {
    expect(text('lean', '.build', 'src', 'components', 'actions', 'button', 'button.tsx')).toContain("tag: 'lnx-button'");
    expect(text('lean', 'src', 'generated', 'elements.css')).not.toMatch(/[.-]bx-/);
    expect(text('lean', '.build', 'src', 'generated', 'tokens.css')).toBe(text('lean', 'src', 'generated', 'tokens.css'));
  });

  it('leaves out the official banner, and the tag types that the Stencil build writes', () => {
    expect(fs.existsSync(at('lean', '.build', 'src', 'components', 'brand-identity', 'official-banner'))).toBe(false);
    expect(fs.existsSync(at('lean', '.build', 'src', 'components.d.ts'))).toBe(false);
    expect(text('lean', 'src', 'generated', 'elements.css')).not.toContain('official-banner');
  });
});

describe('a config with words of its own', () => {
  it('names the identifier and the account in its words, in the copy and in the stylesheet of the classes', () => {
    const identifier = text('public', '.build', 'src', 'components', 'brand-identity', 'county-identifier', 'county-identifier.tsx');
    expect(identifier).toContain("tag: 'ec-county-identifier'");
    expect(identifier).toContain("@Prop() department = '';");
    const sheet = text('public', 'src', 'generated', 'elements.css');
    expect(sheet).toContain('.ec-county-identifier__department');
    expect(sheet).not.toContain('site-identifier');
  });

  it('names the values of the email templates in its words', () => {
    const templates = text('public', 'src', 'generated', 'email-templates.ts');
    expect(templates).toContain('{{footer.department}}');
    expect(templates).not.toContain('{{footer.account}}');
  });

  it('copies the font files of its families', () => {
    expect(fs.readdirSync(at('public', '.build', 'fonts')).sort()).toEqual(['aleo', 'atkinson-hyperlegible-mono', 'atkinson-hyperlegible-next', 'fonts.css']);
  });
});
