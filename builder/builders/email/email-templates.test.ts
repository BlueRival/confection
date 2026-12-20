import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { bandPartial, emailModuleTypes, emailTemplatesModule, layoutTemplates, templateFilesSchema } from './email-templates.ts';
import { readEmailTemplates } from './read-email-templates.ts';

const FILES = { 'note-email': '<a>{{> head }}{{> brand-band}}</a>', head: '<b>{{> deep}}</b>', deep: 'x', 'other-email': 'plain' };

describe('layoutTemplates', () => {
  it('gives each layout with its shared parts put in, and no shared part alone', () => {
    const made = layoutTemplates(FILES, 0);
    expect(Object.keys(made)).toEqual(['note-email', 'other-email']);
    expect(made['note-email']).toBe(`<a><b>x</b>${bandPartial(0)}</a>`);
  });

  it.each([
    ['a part that does not exist', { 'a-email': '{{> gone}}' }, 'a-email: unknown partial gone'],
    ['a part that holds itself', { 'a-email': '{{> loop}}', loop: '{{> loop}}' }, 'a-email: the partials nest too deep'],
    ['no layout', { head: 'x' }, 'there is no email layout'],
  ])('refuses %s', (_what, files, message) => {
    expect(() => layoutTemplates(files, 0)).toThrow(message);
  });
});

describe('bandPartial', () => {
  it.each([
    [1, ['100']],
    [3, ['33.33', '33.33', '33.33']],
    [4, ['25', '25', '25', '25']],
  ])('gives %i cells of equal width', (count, widths) => {
    const cells = [...bandPartial(count).matchAll(/<td width="([0-9.]+)%"/g)].map((cell) => cell[1]);
    expect(cells).toEqual(widths);
  });

  it('gives no row for a brand with no band', () => {
    expect(bandPartial(0)).not.toContain('<tr>');
  });
});

describe('the email module', () => {
  it('names every layout in the module and in its types', () => {
    const made = layoutTemplates(FILES, 2);
    expect(emailTemplatesModule(made)).toContain('export type EmailLayout = "note-email" | "other-email";');
    expect(emailModuleTypes(made)).toContain('export type EmailLayout = "note-email" | "other-email";');
  });
});

describe('the templates of the source', () => {
  it('are read by name, and every layout finds its shared parts', () => {
    const files = readEmailTemplates(path.join(import.meta.dirname, '..', '..', '..', 'src', 'email', 'templates'));
    expect(templateFilesSchema.parse(files)).toEqual(files);
    const made = layoutTemplates(files, 4);
    expect(Object.keys(made)).toEqual(['alert-email', 'announcement-email', 'digest-email', 'single-column-email']);
    expect(Object.values(made).join('')).not.toContain('{{>');
  });
});
