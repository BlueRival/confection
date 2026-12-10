// The four pages of the contact sheet: one for each way an application loads the library. Each page is an index.html and one script, sheet.js, that
// esbuild bundles from a source written here. The plain page writes the tags themselves; the other three render the same sheet through the wrappers
// of React, Vue, and Angular.
import fs from 'node:fs';
import path from 'node:path';
import { build } from 'esbuild';
import type { Plugin } from 'esbuild';
import { z } from 'zod';
import { DEFAULT_SLOT, LABEL, wrapperName } from './sheet.ts';
import type { Sheet, SheetComponent } from './sheet.ts';

export const TARGETS = ['plain', 'react', 'vue', 'angular'] as const;
export type Target = (typeof TARGETS)[number];

/** Where a page finds the built library: the address of the folder dist. */
export const PACKAGE_PATH = '/package';
const PACKAGE = 'design-system-library';
const SHEETS = ['components/tokens.css', 'components/elements.css', 'components/icons.css', 'fonts/fonts.css'];

const indexHtml = (target: Target): string => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Contact sheet: ${target}</title>
${SHEETS.map((sheet) => `<link rel="stylesheet" href="${PACKAGE_PATH}/${sheet}">`).join('\n')}
</head>
<body>
<main id="sheet"></main>
<script type="module" src="/sheet.js"></script>
</body>
</html>
`;

// The sheet as HTML. The plain page and the Angular page both write it: in Angular it is the template, where each tag is a wrapper.
const slotHtml = (slot: string): string => (slot === DEFAULT_SLOT ? 'content' : `<span slot="${slot}">${slot}</span>`);
const componentHtml = ({ tag, slots, labelled }: SheetComponent): string => `<${tag} data-sheet="component"${labelled ? ` ${LABEL}="${LABEL}"` : ''}>${slots.map(slotHtml).join('')}</${tag}>`;
const sheetHtml = (sheet: Sheet): string =>
  [
    ...sheet.tokens.map((token) => `<p data-sheet="token" style="--applied: var(${token})">${token}</p>`),
    ...sheet.components.map(componentHtml),
    ...sheet.classes.map((name) => `<div data-sheet="class" class="${name}">${name}</div>`),
  ].join('\n');

const plainSource = (sheet: Sheet): string => `import { defineAll } from '${PACKAGE}/define-all';
defineAll();
document.getElementById('sheet').innerHTML = ${JSON.stringify(sheetHtml(sheet))};
`;

// The children of a component in a script: a word for the slot with no name, and an element for each slot with a name. \`make\` is the function of the
// framework that makes an element.
// The settings of a component in a script.
const settings = (one: SheetComponent): string => `{ 'key': '${one.tag}', 'data-sheet': 'component'${one.labelled ? `, '${LABEL}': '${LABEL}'` : ''} }`;
const slotCalls = (slots: readonly string[], make: string): string => slots.map((slot) => (slot === DEFAULT_SLOT ? "'content'" : `${make}('span', { slot: '${slot}', key: '${slot}' }, '${slot}')`)).join(', ');

const reactSource = (sheet: Sheet): string => `import { createElement as e } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import * as library from '${PACKAGE}/react';
const sheet = ${JSON.stringify(sheet)};
const items = [
  ...sheet.tokens.map((token) => e('p', { 'key': token, 'data-sheet': 'token', 'style': { '--applied': 'var(' + token + ')' } }, token)),
${sheet.components.map((one) => `  e(library.${wrapperName(one.tag)}, ${settings(one)}, ${slotCalls(one.slots, 'e')}),`).join('\n')}
  ...sheet.classes.map((name) => e('div', { 'key': name, 'data-sheet': 'class', 'className': name }, name)),
];
flushSync(() => createRoot(document.getElementById('sheet')).render(items));
`;

const vueSource = (sheet: Sheet): string => `import { createApp, h } from 'vue';
import * as library from '${PACKAGE}/vue';
const sheet = ${JSON.stringify(sheet)};
const items = () => [
  ...sheet.tokens.map((token) => h('p', { 'key': token, 'data-sheet': 'token', 'style': { '--applied': 'var(' + token + ')' } }, token)),
${sheet.components.map((one) => `  h(library.${wrapperName(one.tag)}, ${settings(one)}, () => [${slotCalls(one.slots, 'h')}]),`).join('\n')}
  ...sheet.classes.map((name) => h('div', { 'key': name, 'data-sheet': 'class', 'class': name }, name)),
];
createApp({ render: items }).mount('#sheet');
`;

const angularSource = (sheet: Sheet): string => `import '@angular/compiler';
import { Component, provideZonelessChangeDetection } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import * as library from '${PACKAGE}/angular';
const wrappers = Object.values(library).filter((one) => typeof one === 'function' && 'ɵcmp' in one);
const Sheet = Component({ selector: 'main', imports: wrappers, template: ${JSON.stringify(sheetHtml(sheet))} })(class Sheet {});
await bootstrapApplication(Sheet, { providers: [provideZonelessChangeDetection()] });
`;

const SOURCES: Readonly<Record<Target, (sheet: Sheet) => string>> = { plain: plainSource, react: reactSource, vue: vueSource, angular: angularSource };

/** What the library offers an application by name, as its package.json states it. */
const packageSchema = z.object({ exports: z.record(z.string(), z.union([z.string(), z.object({ import: z.string() })])) });

// The file of the library that a name gives, as the package states it: `design-system-library/react` is the file of its entry `./react`. An entry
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

/** Writes the page of one target to the folder `to`: index.html and sheet.js. */
export async function writePage(target: Target, sheet: Sheet, to: string, at: PageRoots): Promise<void> {
  fs.mkdirSync(to, { recursive: true });
  fs.writeFileSync(path.join(to, 'index.html'), indexHtml(target));
  await build({
    stdin: { contents: SOURCES[target](sheet), resolveDir: at.root, loader: 'js' },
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
