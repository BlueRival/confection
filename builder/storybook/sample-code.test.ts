// The code that the browser of a library shows for a sample.
import { describe, expect, it } from 'vitest';
import { sampleCode } from './sample-code.ts';
import type { ShownSample } from './sample-code.ts';

const KNOWN = {
  attributes: { label: 'label', sortKey: 'sort-key', open: 'open', closable: 'closable', size: 'size' },
  defaults: { closable: true, size: 'md' },
};
const code = (sample: Partial<ShownSample>): string => sampleCode({ tag: 'x-table', settings: {}, html: '', inner: {}, ...sample }, KNOWN);

describe('the code of a sample', () => {
  it('sets a setting with the attribute that has its own name in HTML', () => {
    expect(code({ settings: { sortKey: 'name', open: true }, html: 'Text' })).toBe('<x-table sort-key="name" open>Text</x-table>');
  });

  it('leaves out a setting that has its default and one that is not set', () => {
    expect(code({ settings: { closable: true, size: 'md', label: undefined } })).toBe('<x-table></x-table>');
  });

  it('turns off a switch that is on by default', () => {
    expect(code({ settings: { closable: false } })).toBe('<x-table closable="false"></x-table>');
  });

  it('writes the signs of HTML in a value so that it stays one value', () => {
    expect(code({ settings: { label: 'A "big" & small' } })).toBe('<x-table label="A &quot;big&quot; &amp; small"></x-table>');
  });

  it('sets a list in a script, because an attribute cannot hold it', () => {
    expect(code({ settings: { rows: [1] } })).toBe(
      ['<x-table></x-table>', '', '<script type="module">', `  document.querySelector('x-table').rows = [\n    1\n  ];`, '</script>'].join('\n'),
    );
  });

  it('has a line for each element, with every change of a setting', () => {
    const html = '<p>One</p><p>Two</p>';
    expect(code({ html })).toBe('<x-table>\n  <p>One</p>\n  <p>Two</p>\n</x-table>');
    expect(code({ html, settings: { open: true } })).toBe('<x-table open>\n  <p>One</p>\n  <p>Two</p>\n</x-table>');
  });

  it('is the HTML itself when the sample has no component, with the data of the components in it', () => {
    expect(code({ tag: undefined, html: '<p>One</p>' })).toBe('<p>One</p>');
    expect(code({ tag: undefined, html: '<x-list data-inner="a"></x-list>', inner: { a: { max: 2 } } })).toContain(
      `document.querySelector('[data-inner="a"]').max = 2;`,
    );
  });

  it('has the script that lets one part open and close another', () => {
    const actions = [
      { from: 'add', on: 'click', does: 'show', to: 'dialog' },
      { from: 'form', on: 'submit', does: 'close', to: 'dialog' },
    ] as const;
    const text = code({ tag: undefined, html: '<p>One</p>', actions });
    expect(text).toContain(
      `  document.querySelector('#add').addEventListener('click', () => {\n    document.querySelector('#dialog').show();\n  });`,
    );
    expect(text).toContain(`'submit', (event) => {\n    event.preventDefault();\n    document.querySelector('#dialog').close();\n  });`);
  });
});
