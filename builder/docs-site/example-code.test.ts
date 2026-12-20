import { describe, expect, it } from 'vitest';
import type { Component, Property } from '../boundaries/library-description.ts';
import type { Sample } from '../../spec-support/sample.ts';
import { exampleCode } from './example-code.ts';
import type { Framework } from './example-code.ts';

const setting = (name: string, type: string, attribute?: string): Property => ({
  name,
  type,
  description: '',
  ...(attribute === undefined ? {} : { attribute }),
});
const component = (tag: string, properties: readonly Property[]): Component => ({
  tag,
  description: '',
  properties: [...properties],
  events: [],
  methods: [],
  slots: [],
  parts: [],
  types: [],
  uses: [],
});
const COMPONENTS = new Map(
  [
    component('cf-button', [
      setting('iconOnly', 'boolean', 'icon-only'),
      setting('label', 'string', 'label'),
      setting('maxLines', 'number', 'max-lines'),
    ]),
    component('cf-data-table', [setting('rows', 'Row[]'), setting('caption', 'string', 'caption'), setting('page', 'number | null', 'page')]),
  ].map((one) => [one.tag, one]),
);

const codeOf = (sample: Partial<Sample>, framework: Framework): string => {
  const files = exampleCode({ name: 'A sample', html: '', ...sample }, COMPONENTS)[framework];
  return files.map((file) => `${file.name}\n${file.code}`).join('\n\n');
};
const TABLE: Partial<Sample> = { tag: 'cf-data-table', settings: { caption: 'The "best"', rows: [{ id: 'a' }], page: null } };
const TWO_TABLES: Partial<Sample> = {
  html: '<cf-data-table data-inner="one"></cf-data-table><cf-data-table data-inner="two"></cf-data-table>',
  inner: { one: { rows: [{ id: 'a' }] }, two: { rows: [{ id: 'b' }] } },
};

describe('the code of a sample', () => {
  it('in HTML sets a list and an empty value in a script, and the rest as attributes', () => {
    expect(codeOf(TABLE, 'HTML')).toBe(
      [
        'index.html',
        '<cf-data-table caption="The &quot;best&quot;"></cf-data-table>',
        '',
        'main.js',
        "const dataTable = document.querySelector('cf-data-table');",
        "dataTable.rows = [{ id: 'a' }];",
        'dataTable.page = null;',
      ].join('\n'),
    );
  });

  it('in HTML gives a tag an id when the sample has two of it', () => {
    const code = codeOf(TWO_TABLES, 'HTML');
    expect(code).toContain('<cf-data-table id="data-table-2"></cf-data-table>');
    expect(code).toContain("const dataTable2 = document.querySelector('#data-table-2');\ndataTable2.rows = [{ id: 'b' }];");
  });

  it('in HTML finds a tag by the id that the sample gives it', () => {
    const html = '<cf-data-table id="first" data-inner="one"></cf-data-table><cf-data-table data-inner="two"></cf-data-table>';
    const code = codeOf({ ...TWO_TABLES, html }, 'HTML');
    expect(code).toContain('<cf-data-table id="first"></cf-data-table>');
    expect(code).toContain("document.querySelector('#first');\ndataTable1.rows = [{ id: 'a' }];");
  });

  it('in React holds the data in a constant, and returns one element as it is', () => {
    const code = codeOf(TABLE, 'React');
    expect(code).toContain("const rows = [{ id: 'a' }];");
    expect(code).toMatch(/return \(\n {4}<CfDataTable [^\n]*rows=\{rows\} page=\{null\}><\/CfDataTable>\n {2}\);/);
  });

  it('in React puts a text that has no element around it in a fragment, and keeps the names with aria- and data-', () => {
    expect(codeOf({ html: 'Go <b aria-label="Now" data-place="top">now</b>' }, 'React')).toMatch(
      /<>\n\s*Go <b aria-label="Now" data-place="top">now<\/b>\n\s*<\/>/,
    );
    expect(codeOf({ html: 'Go' }, 'React')).toMatch(/<>\n\s*Go\n\s*<\/>/);
  });

  it('in React names everything as React does', () => {
    const html =
      '<p class="lead" style="--gap: 4px; background-color: rgb(0 0 0)">Use {name}<br></p><cf-button icon-only label="Go" max-lines="2" slot="actions"></cf-button>';
    expect(codeOf({ html }, 'React')).toBe(
      [
        'Example.jsx',
        "import { CfButton } from 'design-system/react';",
        '',
        'export function Example() {',
        '  return (',
        '    <>',
        "      <p className=\"lead\" style={{ '--gap': '4px', backgroundColor: 'rgb(0 0 0)' }}>Use {'{'}name{'}'}<br /></p>",
        '      <CfButton iconOnly label="Go" maxLines={2} slot="actions"></CfButton>',
        '    </>',
        '  );',
        '}',
      ].join('\n'),
    );
  });

  it('in React lets a person change a field that starts with a value', () => {
    expect(codeOf({ html: '<input type="checkbox" value="a" checked>' }, 'React')).toContain(
      '<input type="checkbox" defaultValue="a" defaultChecked />',
    );
  });

  it('in Vue holds the data in the script and binds it', () => {
    expect(codeOf(TABLE, 'Vue')).toBe(
      [
        'Example.vue',
        '<script setup>',
        "import { CfDataTable } from 'design-system/vue';",
        '',
        "const rows = [{ id: 'a' }];",
        '</script>',
        '',
        '<template>',
        '  <cf-data-table caption="The &quot;best&quot;" :rows="rows" :page="null"></cf-data-table>',
        '</template>',
      ].join('\n'),
    );
  });

  it('in Angular gives each field the type of the setting', () => {
    const code = codeOf(TABLE, 'Angular');
    expect(code).toContain('<cf-data-table caption="The &quot;best&quot;" [rows]="rows" [page]="null"></cf-data-table>');
    expect(code).toContain(
      "  imports: [CfDataTable],\n  templateUrl: './example.component.html',\n})\nexport class ExampleComponent {\n  rows: CfDataTable['rows'] = [{ id: 'a' }];\n}",
    );
  });

  it('in Angular keeps the letters that start a command as text', () => {
    expect(codeOf({ html: '<p>a@b {c}</p>' }, 'Angular')).toContain('<p>a&#64;b &#123;c&#125;</p>');
  });

  it('gives two values of one setting two names, and one value one name', () => {
    expect(codeOf(TWO_TABLES, 'Vue')).toContain("const rows = [{ id: 'a' }];\nconst rows2 = [{ id: 'b' }];");
    expect(codeOf({ ...TWO_TABLES, inner: { one: { rows: [1] }, two: { rows: [1] } } }, 'Vue')).not.toContain('rows2');
  });

  it('reads an attribute as a value of the type of its setting', () => {
    expect(codeOf({ html: '<cf-button icon-only="false" label="2" max-lines="2"></cf-button>' }, 'Vue')).toContain(
      '<cf-button :icon-only="false" label="2" :max-lines="2">',
    );
  });

  it('stops at a setting that the component does not have', () => {
    expect(() => codeOf({ html: '<cf-button lable="Go"></cf-button>' }, 'HTML')).toThrow('cf-button has no attribute lable');
    expect(() => codeOf({ tag: 'cf-button', settings: { lable: 'Go' } }, 'HTML')).toThrow('cf-button has no setting lable');
    expect(() => codeOf({ tag: 'cf-buton' }, 'HTML')).toThrow('no component cf-buton');
  });
});
