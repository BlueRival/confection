// The demos of the website, written with the command and the Storybook of the repository.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { removeWhole } from '../pipeline/remove-tree.ts';
import { writeSite } from './write-site.ts';

let root = '';
const write = (file: string, text: string): void => {
  fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
  fs.writeFileSync(path.join(root, file), text);
};

// Mocks of the two commands: each writes the smallest result that the demos need.
const COMMAND = `
import fs from 'node:fs';
const out = process.argv.at(-1);
fs.mkdirSync(out + '/html', { recursive: true });
fs.mkdirSync(out + '/fonts');
fs.writeFileSync(out + '/html/cf-button.js', '');
for (const name of ['styles.css', 'LICENSE', 'NOTICE', 'THIRD-PARTY-LICENSES.txt']) fs.writeFileSync(out + '/' + name, name);
`;
const STORYBOOK = `
const fs = require('node:fs');
const out = process.argv[process.argv.indexOf('--output-dir') + 1];
fs.mkdirSync(out);
fs.copyFileSync('node_modules/design-system/styles.css', out + '/index.html');
`;

beforeEach(() => {
  root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'write-site-')));
  for (const folder of ['src', 'builder/storybook', 'builder/builders/storybook', 'builder/site-demo/browser']) {
    fs.mkdirSync(path.join(root, folder), { recursive: true });
  }
  write('builder/compiled/package.json', '{"type":"module"}');
  write('builder/compiled/confection.js', COMMAND);
  write('node_modules/storybook/dist/bin/dispatcher.js', STORYBOOK);
  write('site/pages/overview/public/brands/harbor.json', '{"name":"Harbor"}');
  write('site/pages/overview/public/demo/harbor.html', '<cf-button>Save</cf-button>');
  write('site/pages/overview/public/app/app.js', "el('cf-button')");
  write('site/pages/brand-builder/public/builder.html', '<main></main>');
  write('site/pages/brand-builder/public/preview.html', '<cf-button>Save</cf-button>');
  write('site/pages/brand-builder/public/samples.html', '<cf-button>Save</cf-button>');
  write('site/pages/brand-builder/public/library/old.js', '');
  write('builder/site-demo/brand-builder/page/start.ts', "const make = (tag: string): string => tag;\nconsole.log(make('cf-button'));");
  write('builder/stock/fonts.json', '{"families":{"Inter":{},"System UI":{"system":true}}}');
  write('builder/stock/fonts/inter/faces.json', '{"family":"Inter","license":"OFL-1.1","source":"","faces":[]}');
  write('src/components/content/code-block/code-block.css', '.code{}');
});
afterEach(() => removeWhole(root));

describe('the demos of the website', () => {
  it('are the small app and the demo library of each brand, both from the commands of the repository', async () => {
    expect(await writeSite(root)).toEqual([
      'Wrote the demo of harbor: 1 scripts.',
      'Wrote the demo library of harbor.',
      'Wrote the brand builder: 1 scripts.',
    ]);
    const pages = path.join(root, 'site', 'pages');
    expect(fs.existsSync(path.join(pages, 'overview', 'public', 'demo', 'harbor', 'html', 'cf-button.js'))).toBe(true);
    expect(fs.readFileSync(path.join(pages, 'demo-library', 'public', 'library', 'harbor', 'index.html'), 'utf8')).toBe('styles.css');
  });

  it('are also the scripts, the fonts and the stock of the brand builder', async () => {
    await writeSite(root);
    const library = path.join(root, 'site', 'pages', 'brand-builder', 'public', 'library');
    const files = [
      'LICENSE',
      'NOTICE',
      'THIRD-PARTY-LICENSES.txt',
      'builder-elements.js',
      'builder.js',
      'fonts',
      'fonts.css',
      'html',
      'preview-elements.js',
      'samples-elements.js',
      'stock.json',
      'styles.css',
    ];
    expect(fs.readdirSync(library).toSorted()).toEqual(files);
    expect(fs.readFileSync(path.join(library, 'builder-elements.js'), 'utf8')).toBe(
      "import { defineCustomElement as define0 } from './html/cf-button.js';\ndefine0();\n",
    );
    expect(fs.readFileSync(path.join(library, 'stock.json'), 'utf8')).toContain('"codeBlockCss":".code{}"');
    expect(fs.existsSync(path.join(library, 'fonts', 'inter', 'faces.json'))).toBe(true);
  });
});
