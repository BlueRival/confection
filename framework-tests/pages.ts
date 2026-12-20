// The four pages of the contact sheet: one for each way an application loads the library. Each page is an index.html and one script, sheet.js, that
// esbuild bundles from a source written here. The plain page writes the tags themselves; the other three render the same sheet through the wrappers
// of React, Vue, and Angular.
import fs from 'node:fs';
import path from 'node:path';
import { build } from 'esbuild';
import type { Plugin } from 'esbuild';
import { z } from 'zod';
import { roomNeeded } from './room.ts';
import { DEFAULT_SLOT, DURATION, LABEL, wrapperName } from './sheet.ts';
import type { SheetSample } from './samples.ts';
import type { Sheet, SheetComponent } from './sheet.ts';

export const TARGETS = ['plain', 'react', 'vue', 'angular'] as const;
export type Target = (typeof TARGETS)[number];

/** Where a page finds the built library: the address of the folder dist. */
export const PACKAGE_PATH = '/package';
const PACKAGE = 'confection';
// The stylesheet of the elements holds the tokens too. The tokens come after it, so a page shown in another brand takes the tokens of that brand.
const SHEETS = ['components/elements.css', 'components/tokens.css', 'components/icons.css', 'fonts/fonts.css'];

const indexHtml = (target: Target): string => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Contact sheet: ${target}</title>
${SHEETS.map((sheet) => `<link rel="stylesheet" href="${PACKAGE_PATH}/${sheet}">`).join('\n')}
<style>
/* Each sample is a room of its own: what it fixes to the window stays inside it, and the script of the page makes it as tall as what it draws,
   so an open menu or calendar does not cover the next sample. It is also the container that the components measure their width against, as the
   region of a page that holds them is. */
[data-sheet="sample"] { display: block; box-sizing: border-box; margin: 0 1rem 2rem; container-type: inline-size; contain: layout; }
/* A component of the bare list that fixes itself to the window stays on the sheet, where the list has it. */
#sheet, [data-sheet="component"] { contain: layout; }
/* Each sample has its name above it, so a person who looks at the page knows what each one shows. The name stays above what opens upward. */
[data-sheet="sample"]::before { content: attr(title); display: block; position: relative; top: calc(-1 * var(--room-above, 0px)); margin-bottom: 0.5rem; font: 0.75rem/1.4 monospace; }
</style>
</head>
<body>
<main id="sheet"></main>
<script type="module" src="/sheet.js"></script>
</body>
</html>
`;

// The sheet as HTML. The plain page and the Angular page both write it: in Angular it is the template, where each tag is a wrapper.
const slotHtml = (slot: string): string => (slot === DEFAULT_SLOT ? 'content' : `<span slot="${slot}">${slot}</span>`);
const componentHtml = ({ tag, slots, labelled, timed }: SheetComponent): string => `<${tag} data-sheet="component"${labelled ? ` ${LABEL}="${LABEL}"` : ''}${timed ? ` ${DURATION}="0"` : ''}>${slots.map(slotHtml).join('')}</${tag}>`;
/** The id of the component of a sample on a page, by the place of the sample on the sheet. */
const sampleId = (index: number): string => `sample-${index}`;
const sampleTitle = (sample: SheetSample): string => `${sample.element}: ${sample.name}`;
// A sample as HTML: a section with the component in it, or with the HTML of the sample alone. `open` writes the start of the component, which is
// where the pages differ: the plain page sets the settings from its script, and the Angular page binds each one.
type OpenTag = (sample: SheetSample, index: number) => string;
const sampleHtml =
  (open: OpenTag, content: (html: string) => string) =>
  (sample: SheetSample, index: number): string => {
    const inside = sample.tag === undefined ? content(sample.html) : `<${open(sample, index)}>${content(sample.html)}</${sample.tag}>`;
    return `<section data-sheet="sample" title="${sampleTitle(sample)}">${inside}</section>`;
  };
const sheetHtml = (sheet: Sheet, sample: (one: SheetSample, index: number) => string): string =>
  [
    ...sheet.tokens.map((token) => `<p data-sheet="token" style="--applied: var(${token})">${token}</p>`),
    ...sheet.components.map(componentHtml),
    ...sheet.classes.map((name) => `<div data-sheet="class" class="${name}">${name}</div>`),
    ...sheet.samples.map(sample),
  ].join('\n');
const asWritten = (html: string): string => html;

// Gives each sample room for everything it draws, in the frame after a component draws and after the fonts load. A component marks its first
// drawing with a class on itself; from then on, what it draws inside itself is watched too, because a component may draw again. A sample only
// grows: every sample is measured first and then written, so the page is laid out once. It grows up and down only. The samples are in one column with nothing
// beside them, and a component that chooses its place from the sides of the window would choose by whether it or this script came first.
const MAKE_ROOM = `let roomAsked = false;
const roomNeeded = ${roomNeeded.toString()};
const NAME_ROOM = 60;
const grown = (now, more) => parseFloat(now) + more + 'px';
// Only the samples in which something changed are measured: a page holds about a thousand samples, and one of them changes at a time.
let everySample = true;
const changed = new Set();
const sampleOf = (node) => {
  let at = node;
  for (let root = at.getRootNode(); root instanceof ShadowRoot; root = at.getRootNode()) at = root.host;
  return at instanceof Element ? at.closest('[data-sheet="sample"]') : null;
};
const makeRoom = () => {
  roomAsked = false;
  const sections = everySample ? [...document.querySelectorAll('[data-sheet="sample"]')] : [...changed];
  everySample = false;
  changed.clear();
  // The exact height, because offsetHeight is rounded: a sample that needs a part of a pixel would go back and forth between two heights without end.
  const needs = sections.map((section) => ({ ...roomNeeded(section), height: section.getBoundingClientRect().height }));
  sections.forEach((section, index) => {
    const { top, bottom, height } = needs[index];
    const margin = getComputedStyle(section);
    if (top > 0) {
      // One more line of room, for the name of the sample above what opened upward.
      section.style.marginTop = grown(margin.marginTop, top + NAME_ROOM);
      section.style.setProperty('--room-above', section.style.marginTop);
    }
    if (bottom > 0) section.style.minHeight = Math.ceil(height + bottom) + 'px';
    // What is placed against the middle of its sample moves when the sample grows, so a sample that grew is measured again until it needs no more.
    if (top > 0 || bottom > 0) changed.add(section);
  });
  window.roomRounds = (window.roomRounds || 0) + 1;
  window.roomLast = [...changed].slice(0, 5).map((one) => one.title + ' ' + one.style.minHeight + ' ' + one.style.marginTop);
  if (changed.size === 0) return;
  // An open list has its place on the page, and a component puts it beside its field again when the window changes. Here the samples moved instead.
  window.dispatchEvent(new Event('resize'));
  askForRoom();
};
// Asks for room in the next frame: for the samples of the nodes given, for every sample when a node is in none, and for the samples that just
// grew when no node is given.
const askForRoom = (nodes = []) => {
  const samples = nodes.map(sampleOf);
  if (samples.includes(null)) everySample = true;
  samples.forEach((sample) => { if (sample !== null) changed.add(sample); });
  if (roomAsked) return;
  roomAsked = true;
  requestAnimationFrame(makeRoom);
};
const insides = new MutationObserver((changes) => askForRoom(changes.map((change) => change.target)));
const watched = new WeakSet();
const watchInside = (one) => {
  if (one.shadowRoot === null || watched.has(one)) return;
  watched.add(one);
  insides.observe(one.shadowRoot, { attributes: true, childList: true, subtree: true });
};
new MutationObserver((changes) => {
  changes.forEach((change) => watchInside(change.target));
  askForRoom(changes.map((change) => change.target));
}).observe(document.documentElement, { attributes: true, attributeFilter: ['class'], subtree: true });
// A component that drew before this script ran is watched from here on.
document.querySelectorAll('*').forEach(watchInside);
document.fonts.ready.then(() => askForRoom([document]));
askForRoom([document]);
`;

// The end of the script of every page: it gives the components inside each sample the settings that an attribute cannot hold. The component is
// found inside the section of its sample, by its attribute data-inner.
const setInner = (sheet: Sheet): string => `const inner = ${JSON.stringify(sheet.samples.map((sample) => sample.inner))};
[...document.querySelectorAll('[data-sheet="sample"]')].forEach((section, index) => {
  for (const [name, values] of Object.entries(inner[index] ?? {})) Object.assign(section.querySelector('[data-inner="' + name + '"]') ?? {}, values);
});
`;

const plainSource = (sheet: Sheet): string => `import { defineAll } from '${PACKAGE}/define-all';
defineAll();
document.getElementById('sheet').innerHTML = ${JSON.stringify(sheetHtml(sheet, sampleHtml((sample, index) => `${sample.tag} id="${sampleId(index)}"`, asWritten)))};
const settings = ${JSON.stringify(sheet.samples.map((sample) => sample.settings))};
settings.forEach((one, index) => Object.assign(document.getElementById('sample-' + index) ?? {}, one));
${setInner(sheet)}`;

// The children of a component in a script: a word for the slot with no name, and an element for each slot with a name. \`make\` is the function of the
// framework that makes an element.
// The settings of a component in a script.
const settings = (one: SheetComponent): string => `{ 'key': '${one.tag}', 'data-sheet': 'component'${one.labelled ? `, '${LABEL}': '${LABEL}'` : ''}${one.timed ? `, '${DURATION}': 0` : ''} }`;
const slotCalls = (slots: readonly string[], make: string): string => slots.map((slot) => (slot === DEFAULT_SLOT ? "'content'" : `${make}('span', { slot: '${slot}', key: '${slot}' }, '${slot}')`)).join(', ');

const reactSource = (sheet: Sheet): string => `import { createElement as e } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import * as library from '${PACKAGE}/react';
const sheet = ${JSON.stringify(sheet)};
const wrapperName = (tag) => tag.split('-').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join('');
const items = [
  ...sheet.tokens.map((token) => e('p', { 'key': token, 'data-sheet': 'token', 'style': { '--applied': 'var(' + token + ')' } }, token)),
${sheet.components.map((one) => `  e(library.${wrapperName(one.tag)}, ${settings(one)}, ${slotCalls(one.slots, 'e')}),`).join('\n')}
  ...sheet.classes.map((name) => e('div', { 'key': name, 'data-sheet': 'class', 'className': name }, name)),
  ...sheet.samples.map((sample, index) => {
    const content = { dangerouslySetInnerHTML: { __html: sample.html } };
    const section = { 'key': 'sample-' + index, 'data-sheet': 'sample', 'title': sample.element + ': ' + sample.name };
    return sample.tag === undefined ? e('section', { ...section, ...content }) : e('section', section, e(library[wrapperName(sample.tag)], { ...sample.settings, ...content }));
  }),
];
flushSync(() => createRoot(document.getElementById('sheet')).render(items));
${setInner(sheet)}`;

const vueSource = (sheet: Sheet): string => `import { createApp, h } from 'vue';
import * as library from '${PACKAGE}/vue';
const sheet = ${JSON.stringify(sheet)};
const wrapperName = (tag) => tag.split('-').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join('');
const items = () => [
  ...sheet.tokens.map((token) => h('p', { 'key': token, 'data-sheet': 'token', 'style': { '--applied': 'var(' + token + ')' } }, token)),
${sheet.components.map((one) => `  h(library.${wrapperName(one.tag)}, ${settings(one)}, () => [${slotCalls(one.slots, 'h')}]),`).join('\n')}
  ...sheet.classes.map((name) => h('div', { 'key': name, 'data-sheet': 'class', 'class': name }, name)),
  ...sheet.samples.map((sample, index) => {
    const section = { 'key': 'sample-' + index, 'data-sheet': 'sample', 'title': sample.element + ': ' + sample.name };
    return sample.tag === undefined ? h('section', { ...section, innerHTML: sample.html }) : h('section', section, [h(library[wrapperName(sample.tag)], { ...sample.settings, innerHTML: sample.html })]);
  }),
];
createApp({ render: items }).mount('#sheet');
${setInner(sheet)}`;

// In an Angular template each setting of a sample is bound to its value, which the component of the page holds, and the characters that a template
// reads as its own syntax are written as character references. The template keeps its spaces, as the other pages do: by default Angular takes out
// the space between two elements.
const angularOpen: OpenTag = (sample, index) => [sample.tag ?? '', ...Object.keys(sample.settings).map((name) => `[${name}]="settings[${index}]['${name}']"`)].join(' ');
const ANGULAR_SYNTAX: Readonly<Record<string, string>> = { '{': '&#123;', '}': '&#125;', '@': '&#64;' };
const angularText = (html: string): string => html.replace(/[{}@]/g, (character) => ANGULAR_SYNTAX[character] ?? character);

const angularSource = (sheet: Sheet): string => `import '@angular/compiler';
import { Component, provideZonelessChangeDetection } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import * as library from '${PACKAGE}/angular';
const wrappers = Object.values(library).filter((one) => typeof one === 'function' && 'ɵcmp' in one);
const Sheet = Component({ selector: 'main', preserveWhitespaces: true, imports: wrappers, template: ${JSON.stringify(sheetHtml(sheet, sampleHtml(angularOpen, angularText)))} })(
  class Sheet {
    settings = ${JSON.stringify(sheet.samples.map((sample) => sample.settings))};
  },
);
await bootstrapApplication(Sheet, { providers: [provideZonelessChangeDetection()] });
${setInner(sheet)}`;

const SOURCES: Readonly<Record<Target, (sheet: Sheet) => string>> = { plain: plainSource, react: reactSource, vue: vueSource, angular: angularSource };

/** What the library offers an application by name, as its package.json states it. */
const packageSchema = z.object({ exports: z.record(z.string(), z.union([z.string(), z.object({ import: z.string() })])) });

// The file of the library that a name gives, as the package states it: `confection/react` is the file of its entry `./react`. An entry
// with a star takes any text in its place. Null when the package offers no such name.
function offeredOrNull(name: string, offered: Readonly<Record<string, string | { readonly import: string }>>): string | null {
  const wanted = `.${name.slice(PACKAGE.length)}`;
  for (const [entry, target] of Object.entries(offered)) {
    const file = typeof target === 'string' ? target : target.import;
    const [before, after] = entry.split('*');
    if (entry === wanted) return file;
    if (after !== undefined && before !== undefined && wanted.startsWith(before) && wanted.endsWith(after) && wanted.length > entry.length - 1) return file.replace('*', wanted.slice(before.length, wanted.length - after.length));
  }
  return null;
}

// The pages name the library as an application does, by the name of its package, and get the files that the package offers under that name.
function byPackageName(root: string): Plugin {
  const offered = packageSchema.parse(JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))).exports;
  return {
    name: 'by-package-name',
    setup(esbuild) {
      esbuild.onResolve({ filter: new RegExp(`^${PACKAGE}(/|$)`) }, (wanted) => {
        const file = offeredOrNull(wanted.path, offered);
        return file === null ? { errors: [{ text: `The package offers nothing by the name ${wanted.path}` }] } : { path: path.join(root, file) };
      });
    },
  };
}

/** Where the packages of each framework are: the library's own, and the ones the Angular wrappers are compiled with. */
export interface PageRoots {
  readonly root: string;
  readonly angularPackages: string;
}

/** Writes the page of one target to the folder `to`: index.html and sheet.js. Each sample on it gets room for everything it draws. */
export const writePage = (target: Target, sheet: Sheet, to: string, at: PageRoots): Promise<void> => writeFiles(target, SOURCES[target](sheet) + MAKE_ROOM, to, at);

/** Writes the plain page with the samples alone, each as wide as the window allows. A sample gets no extra room, because room would hide what runs off. */
export const writeNarrowPage = (samples: readonly SheetSample[], to: string, at: PageRoots): Promise<void> =>
  writeFiles('plain', plainSource({ prefix: '', tokens: [], components: [], classes: [], samples }), to, at);

async function writeFiles(target: Target, source: string, to: string, at: PageRoots): Promise<void> {
  fs.mkdirSync(to, { recursive: true });
  fs.writeFileSync(path.join(to, 'index.html'), indexHtml(target));
  await build({
    stdin: { contents: source, resolveDir: at.root, loader: 'js' },
    outfile: path.join(to, 'sheet.js'),
    bundle: true,
    format: 'esm',
    target: 'es2022',
    minify: true,
    logLevel: 'silent',
    nodePaths: [at.angularPackages],
    plugins: [byPackageName(at.root)],
    define: { 'process.env.NODE_ENV': '"production"', '__VUE_OPTIONS_API__': 'true', '__VUE_PROD_DEVTOOLS__': 'false', '__VUE_PROD_HYDRATION_MISMATCH_DETAILS__': 'false', 'ngDevMode': 'false' },
  });
}
