// A theme whose colors come from a logo, made the way the command makes it.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterAll, beforeAll, expect, it } from 'vitest';
import { parseConfig } from './config/parse-config.ts';
import { makeTheme } from './make-theme.ts';
import { removeWhole } from './pipeline/remove-tree.ts';

const codeBlockSheet = path.join(import.meta.dirname, '..', 'src', 'components', 'content', 'code-block', 'code-block.css');
let base = '';
const themeOf = (logo: string) =>
  makeTheme(parseConfig({ color: { seeds: { from: 'logo', logo } } }), { work: path.join(base, 'work'), codeBlockSheet, references: base });

beforeAll(() => {
  base = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), 'make-theme-'));
  fs.writeFileSync(path.join(base, 'logo.svg'), '<svg><path fill="#2D6A4F" d="M0 0h9v9H0z"/></svg>');
  fs.writeFileSync(path.join(base, 'notes.txt'), 'no picture');
});
afterAll(() => removeWhole(base));

it('takes the brand colors from the logo that the config names, and says which it read', async () => {
  const theme = await themeOf('logo.svg');
  expect(theme.report[0]).toBe('Key colors read from the logo logo.svg, strongest first: 1. #2D6A4F (100.0 percent).');
  expect(theme.css.toUpperCase()).toContain('#2D6A4F');
});

it.each([
  ['is not there', 'none.svg', 'cannot be read'],
  ['is no picture', 'notes.txt', 'Logo colors need an SVG'],
])('names the setting and the file when the logo %s', async (_what, logo, message) => {
  await expect(themeOf(logo)).rejects.toThrow('config.color.seeds.logo');
  await expect(themeOf(logo)).rejects.toThrow(logo);
  await expect(themeOf(logo)).rejects.toThrow(message);
});
