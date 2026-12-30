// From the folders of an application to the files that the build compiles, and every way in which a folder stops it.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { checkBuilt } from './check-built-library.ts';
import { readComponents } from './read-components.ts';
import type { ReadComponent } from './read-components.ts';
import { readSourceNames, sheetsOf } from './source-names.ts';
import { writeComponents } from './write-components.ts';

let application: string;
beforeEach(() => {
  application = fs.mkdtempSync(path.join(os.tmpdir(), 'custom-'));
});
afterEach(() => {
  fs.rmSync(application, { recursive: true });
});

const DEFINITION = JSON.stringify({
  description: 'A note */ of a visitor.',
  settings: {
    heading: { type: 'text', default: "It's", description: 'The words above.' },
    size: { type: 'choices', choices: ['sm', 'md'], default: 'md', description: 'How large.' },
    wide: { type: 'true-false', description: 'Whether it is wide.' },
    topics: { type: 'list', description: 'The topics.' },
  },
  state: { sent: false },
  slots: { thanks: 'Shown after.' },
  events: { 'page-change': 'When the page changes.' },
  stopsEvents: true,
  samples: [{ name: 'One', settings: { wide: true } }],
});
const TEMPLATE = `<h2 class="acme-stack own-{size}">{heading}: {topics.length}</h2><input required aria-label="">
<slot name="thanks" if="sent"></slot><acme-button each="topic in topics" if="!topic.off" icon-start="{topic.icon}" on-acme-click="save">Go</acme-button>`;

const put = (file: string, text: string): void => {
  const whole = path.join(application, file);
  fs.mkdirSync(path.dirname(whole), { recursive: true });
  fs.writeFileSync(whole, text);
};

const names = { tags: new Set(['acme-button']), sheets: new Map([['acme-stack', ['components/layout-primitives/stack/stack.css']]]) };
const read = (...roots: readonly string[]): Promise<readonly ReadComponent[]> =>
  readComponents(
    roots.map((root) => path.join(application, root)),
    { prefix: 'acme', names, application },
  );

describe('readComponents', () => {
  it('reads a folder, and writes it as a component of the library', async () => {
    put('ui/note/component.json', DEFINITION);
    put('ui/note/template.html', TEMPLATE);
    put(
      'ui/note/handlers.ts',
      "import { word } from './word.ts';\nexport function save({ send }: { send: (name: string, detail: string) => void }) { send('page-change', word); }",
    );
    put('ui/note/word.ts', "export const word: string = 'saved';");
    put('ui/note/styles.css', '.own-md { padding: var(--acme-space-1); }');
    put('ui/shared/readme.txt', 'No component.');
    const components = await read('ui');
    expect(components.map(({ id, sheets, handlers }) => ({ id, sheets, names: handlers?.names }))).toEqual([
      { id: 'note', sheets: ['components/layout-primitives/stack/stack.css'], names: ['save'] },
    ]);
    writeComponents(application, components, 'acme');
    const folder = path.join(application, 'src', 'components', 'custom-components', 'note');
    expect(fs.readdirSync(folder).toSorted()).toEqual(['note.handlers.d.ts', 'note.handlers.js', 'note.host.css', 'note.samples.ts', 'note.tsx']);
    expect(fs.readFileSync(path.join(folder, 'note.handlers.js'), 'utf8')).toContain('"saved"');
    expect(fs.readFileSync(path.join(folder, 'note.tsx'), 'utf8')).toMatchSnapshot();
  });

  it('writes a component without settings, state, events and handlers', async () => {
    put('ui/plain/component.json', JSON.stringify({ description: 'Plain.', samples: [{ name: 'One' }] }));
    put('ui/plain/template.html', '<p></p>');
    writeComponents(application, await read('ui'), 'acme');
    const source = fs.readFileSync(path.join(application, 'src/components/custom-components/plain/plain.tsx'), 'utf8');
    expect(source).toContain("import { Component, Element, h } from '@stencil/core';");
  });

  it('lists every problem of every folder at once, with its file and line', async () => {
    put('ui/button/component.json', '{');
    put('ui/button/template.html', '<p></p>');
    put('ui/Note/component.json', '{ "description": "A note.", "colour": 1, "samples": [{ "name": "One" }] }');
    put('ui/form/template.html', '<p></p>');
    put('ui/list/component.json', JSON.stringify({ description: 'A list.', samples: [{ name: 'One', html: '<b>' }] }));
    put('ui/list/template.html', '\n<acme-lst></acme-lst>');
    put('ui/list/styles.css', '\n.a { color: red; }');
    put('ui/list/guidance.md', 'Words.');
    put('ui/menu/component.json', JSON.stringify({ description: 'A menu.', samples: [{ name: 'One' }] }));
    put('ui/menu/template.html', '<b on-click="open"></b>');
    put('ui/menu/handlers.js', '\nexport function open( {');
    const failure = await read('ui').then(
      () => '',
      (error: Error) => error.message,
    );
    for (const line of [
      'ui/button: the library has a component <acme-button> already, so take another name',
      'ui/Note: "Note" cannot be the name of a component: use lower case words with a hyphen between them',
      'ui/form/component.json: is missing',
      'ui/Note/template.html: is missing',
      'ui/list/template.html:2: there is no component <acme-lst>',
      'ui/list/styles.css:2: "color: red" holds a color: use a token of a color',
      'ui/list/guidance.md: there is text before the first section',
      'ui/list/component.json: the sample "One": <b> is never closed',
    ]) {
      expect(failure).toContain(`  ${line}`);
    }
    expect(failure).toMatch(/ui\/button\/component\.json: is not JSON/);
    expect(failure).toMatch(/ui\/Note\/component\.json: .*colour/);
    expect(failure).toMatch(/ui\/menu\/handlers\.js:2: /);
    expect(failure).not.toContain('ui/menu/template.html');
  });

  it('stops at a name that two folders have, and at a root that is not there', async () => {
    for (const root of ['ui', 'more']) {
      put(`${root}/plain/component.json`, JSON.stringify({ description: 'Plain.', samples: [{ name: 'One' }] }));
      put(`${root}/plain/template.html`, '<p></p>');
    }
    await expect(read('ui', 'more')).rejects.toThrow(/more\/plain: <acme-plain> is in .*ui\/plain already, so take another name/);
    await expect(read('nowhere')).rejects.toThrow(/components: there is no folder .*nowhere/);
  });
});

describe('readSourceNames', () => {
  const found = readSourceNames(path.resolve(import.meta.dirname, '..', '..', 'src'), 'acme');

  it('finds the tags and the classes of the library in the prefix of the config', () => {
    expect(found.tags.has('acme-button')).toBe(true);
    expect([...found.tags].filter((tag) => !tag.startsWith('acme-'))).toEqual([]);
    expect(found.sheets.get('acme-stack')).toContain('components/layout-primitives/stack/stack.css');
  });

  it('takes the stylesheet named after the element, and else the first that holds the class', () => {
    const sheets = new Map([
      ['acme-stack--loose', ['a/box.css', 'a/stack.css']],
      ['acme-lead', ['a/text.css']],
    ]);
    expect(sheetsOf(['acme-stack--loose', 'acme-lead', 'own'], { tags: new Set(), sheets }, 'acme')).toEqual(['a/stack.css', 'a/text.css']);
  });
});

describe('checkBuilt', () => {
  const PLAIN = { filePath: '', tag: 'acme-plain', docs: '', props: [], events: [], methods: [], slots: [], parts: [], dependencies: [] };

  it('names the file of the application', async () => {
    put('ui/plain/component.json', JSON.stringify({ description: 'Plain.', samples: [{ name: 'One' }] }));
    put('ui/plain/template.html', '<acme-button on-acme-press="press"></acme-button>');
    put('ui/plain/handlers.js', 'export function press() {}');
    put('work/dist/docs.json', JSON.stringify({ components: [PLAIN], typeLibrary: {} }));
    put('work/src/generated/tokens.css', '');
    const work = path.join(application, 'work');
    const components = await read('ui');
    expect(() => checkBuilt(work, components, { prefix: 'acme', application })).toThrow(
      'ui/plain/template.html:1: no component has the event "acme-press"',
    );
    expect(() => checkBuilt(work, [], { prefix: 'acme', application })).not.toThrow();
  });
});
