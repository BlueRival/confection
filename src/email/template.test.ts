// The template language of the emails: what each tag puts in the message, and the mistakes it names.
import { describe, expect, it } from 'vitest';
import { renderTemplate } from './template.ts';
import type { EmailValue } from './template.ts';

const shown = (value: EmailValue): string => renderTemplate('{{#if v}}yes{{else}}no{{/if}}{{#unless v}} none{{/unless}}', { v: value });

describe('an email template', () => {
  it('writes a value as text, and as it is inside three braces', () => {
    expect(renderTemplate('{{ a }} {{{a}}} {{b.c}} {{n}}', { a: `<"R&D's">`, b: { c: 'deep' }, n: 0 })).toBe(
      `&lt;&quot;R&amp;D&#39;s&quot;&gt; <"R&D's"> deep 0`,
    );
  });

  it('shows a section when its value says something, and the other one when it does not', () => {
    expect(['text', 0, [1], true].map(shown)).toEqual(['yes', 'yes', 'yes', 'yes']);
    expect(['', false, null, undefined, []].map(shown)).toEqual(Array(5).fill('no none'));
  });

  it('repeats a section for each item, which is read before the rest of the data', () => {
    const source = '{{#each rows}}{{#unless @first}}, {{/unless}}{{name}} of {{site}}{{#if @last}}.{{/if}}{{/each}}';
    expect(renderTemplate(source, { site: 'all', name: 'none', rows: [{ name: 'a' }, { name: 'b', site: 'two' }] })).toBe('a of all, b of two.');
    expect(renderTemplate('{{#each words}}[{{.}}]{{/each}}', { words: ['a', 'b'] })).toBe('[a][b]');
    expect(renderTemplate('-{{#each words}}x{{/each}}-', { words: undefined })).toBe('--');
  });

  it('reads the names of a section from its value first, and leaves the section out when there is none', () => {
    const source = '{{#with person}}{{name}} {{#if phone}}{{phone}}{{/if}} {{site}}{{/with}}';
    expect(renderTemplate(source, { site: 's', person: { name: 'A', phone: '1' } })).toBe('A 1 s');
    expect(renderTemplate(source, { site: 's' })).toBe('');
  });

  it('names a value that the data lacks', () => {
    expect(() => renderTemplate('{{person.name}}', { person: {} })).toThrow('Template value is missing: person.name');
  });

  it('names a value that is a list or an object, which has no text of its own', () => {
    for (const person of [['Ada'], { name: 'Ada' }]) {
      expect(() => renderTemplate('{{person}}', { person })).toThrow('Template value is a list or an object, not a text: person');
    }
  });

  it('names a tag that is not closed, not opened, not known, or out of place', () => {
    expect(() => renderTemplate('{{#if a}}', {})).toThrow('Unclosed {{#if}}');
    expect(() => renderTemplate('{{/if}}', {})).toThrow('Unexpected {{/if}}');
    expect(() => renderTemplate('{{#loop a}}{{/loop}}', {})).toThrow('Unknown section: loop a');
    expect(() => renderTemplate('{{#each a}}{{else}}{{/each}}', {})).toThrow('{{else}} outside {{#if}}');
    expect(() => renderTemplate('{{#if a}}{{/each}}', {})).toThrow('{{/each}} closes {{#if}}');
  });
});

it('reads a tag that is never closed as text, and does so at once', () => {
  const source = `Hello {{${' '.repeat(400)}`;
  const start = performance.now();
  expect(renderTemplate(source, {})).toBe(source);
  expect(performance.now() - start).toBeLessThan(500);
});

it('reads a tag the same with and without spaces around its parts', () => {
  expect(renderTemplate('{{ # if shown }}{{  name  }}{{{  name  }}}{{ else }}no{{ / if }}', { shown: true, name: '<a>' })).toBe('&lt;a&gt;<a>');
});
