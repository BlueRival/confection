// The buttons on the website that ask for a custom component: a few lines of text above each, and an e-mail subject that says where it was clicked.
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const PAGES = path.resolve(import.meta.dirname, '..', 'site', 'pages');
const LABEL = 'Request a custom component';
/** A box of a page: a heading, a paragraph and the button. */
const BOX =
  /<div class="confection-request">\n<h3>(?<heading>[^<]+)<\/h3>\n<p>(?<words>[^<]+)<\/p>\n<p><a class="[^"]+" href="mailto:support@bluerival\.com\?subject=(?<subject>[^"]+)">(?<label>[^<]+)<\/a><\/p>\n<\/div>/gu;
/** The section of the project page: a heading over a paragraph, a second heading over another one, and the button. */
const STRIP =
  /^## (?<heading>.+) \{#custom\}\n\n(?<words>.+\n\n### .+\n\n.+)\n\n<p><a class="[^"]+" href="mailto:support@bluerival\.com\?subject=(?<subject>[^"]+)">(?<label>[^<]+)<\/a><\/p>\n$/gu;

const files = fs
  .readdirSync(PAGES, { recursive: true, encoding: 'utf8' })
  .filter((file) => file.endsWith('.md') && !file.includes('public'))
  .map((file) => ({ page: file.split(path.sep)[0] ?? '', text: fs.readFileSync(path.join(PAGES, file), 'utf8') }));
const requests = files.flatMap(({ page, text }) =>
  [...text.matchAll(BOX), ...text.matchAll(STRIP)].map(({ groups }) => ({
    page,
    heading: groups?.['heading'] ?? '',
    words: groups?.['words'] ?? '',
    subject: groups?.['subject'] ?? '',
    label: groups?.['label'] ?? '',
  })),
);

describe('the buttons that ask for a custom component', () => {
  it('are on every page', () => {
    expect(new Set(requests.map(({ page }) => page))).toEqual(new Set(fs.readdirSync(PAGES)));
  });

  it('all have the same words, and each has a few lines above it', () => {
    expect(new Set(requests.map(({ label }) => label))).toEqual(new Set([LABEL]));
    expect(files.flatMap(({ text }) => text.match(new RegExp(LABEL, 'gu')) ?? [])).toHaveLength(requests.length);
    expect(requests.filter((request) => request.words.length < 60)).toEqual([]);
  });

  it('are in one section of the project page, between the samples and the instructions', () => {
    expect(requests.filter(({ page }) => page === 'overview')).toHaveLength(1);
    expect(fs.readdirSync(path.join(PAGES, 'overview', 'examples'))).toEqual(['1-try.md', '2-custom.md', '3-use.md']);
  });

  it('never say the same twice on one page', () => {
    const said = requests.flatMap(({ page, heading, words }) => [`${page}: ${heading}`, `${page}: ${words}`]);
    expect(new Set(said).size).toBe(said.length);
  });

  it('each have a subject of their own, which says the page and the place', () => {
    const subjects = requests.map((request) => decodeURIComponent(request.subject));
    expect(new Set(subjects).size).toBe(subjects.length);
    expect(subjects.filter((subject) => !/^Custom component: .+ page, .+$/u.test(subject))).toEqual([]);
  });
});
