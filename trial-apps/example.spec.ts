import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { removeWhole } from '../builder/pipeline/remove-tree.ts';
import { exampleStyles, placeExample } from './example.ts';

describe('the styles of the Angular example', () => {
  it('are the list of the angular.json part on the project page', () => {
    expect(exampleStyles('"styles": [\n  "design-system/styles.css",\n  "own.css"\n]\n')).toEqual(['design-system/styles.css', 'own.css']);
  });

  it('fail when the part is not a list of styles', () => {
    expect(() => exampleStyles('"styles": "styles.css"')).toThrow();
  });
});

describe('the example placed into an application', () => {
  let folder = '';
  afterEach(() => {
    if (folder !== '') {
      removeWhole(folder);
    }
  });
  const made = (files: Readonly<Record<string, string>>): string => {
    folder = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'example-')));
    for (const [name, text] of Object.entries(files)) {
      fs.writeFileSync(path.join(folder, name), text);
    }
    return folder;
  };

  it('copies each file of the React example into example/ as it stands', () => {
    const app = made({});
    fs.mkdirSync(path.join(app, 'example'));
    placeExample('react', app);
    expect(fs.readFileSync(path.join(app, 'example', 'main.jsx'), 'utf8')).toBe(
      fs.readFileSync(path.join(import.meta.dirname, '..', 'site/pages/overview/public/react/main.jsx'), 'utf8'),
    );
  });

  it('adds the Astro example as a page of its own', () => {
    const app = made({});
    fs.mkdirSync(path.join(app, 'src', 'pages'), { recursive: true });
    placeExample('astro', app);
    expect(fs.readFileSync(path.join(app, 'src/pages/example.astro'), 'utf8')).toBe(
      fs.readFileSync(path.join(import.meta.dirname, '..', 'site/pages/overview/public/astro/index.astro'), 'utf8'),
    );
  });

  it('gives the Angular example the styles of the project page', () => {
    const workspace = {
      projects: { trial: { architect: { build: { options: { styles: [] }, configurations: { example: { browser: 'example/main.ts' } } } } } },
    };
    const app = made({ 'angular.json': JSON.stringify(workspace) });
    fs.mkdirSync(path.join(app, 'example'));
    placeExample('angular', app);
    const written = JSON.parse(fs.readFileSync(path.join(app, 'angular.json'), 'utf8'));
    expect(written.projects.trial.architect.build.configurations.example).toEqual({
      browser: 'example/main.ts',
      styles: expect.arrayContaining(['design-system/styles.css']),
    });
    expect(fs.existsSync(path.join(app, 'example', 'main.ts'))).toBe(true);
  });

  it('loads the plain HTML example from the folder that its application builds the library into', () => {
    const app = made({});
    placeExample('html', app);
    const [, folderOfLibrary = 'none'] = /--out (\S+)"/u.exec(fs.readFileSync(path.join(import.meta.dirname, 'html', 'package.json'), 'utf8')) ?? [];
    expect(fs.readFileSync(path.join(app, 'example.html'), 'utf8')).toContain(`'./${folderOfLibrary}/html/confection.js'`);
  });

  it('writes the plain HTML example as example.html', () => {
    const app = made({});
    placeExample('html', app);
    expect(fs.readFileSync(path.join(app, 'example.html'), 'utf8')).toContain('<cf-button variant="secondary">Cancel</cf-button>');
  });
});
