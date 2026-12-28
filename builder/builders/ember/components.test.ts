import { describe, expect, it } from 'vitest';
import { stencilDocsSchema } from '../../boundaries/stencil-docs.ts';
import { emberFiles } from './components.ts';

const BLANK = { filePath: '', docs: '', props: [], slots: [], events: [], methods: [], parts: [], dependencies: [] };
const { components } = stencilDocsSchema.parse({ components: ['ec-card', 'ec-data-table'].map((tag) => ({ ...BLANK, tag })), typeLibrary: {} });

describe('the entry for Ember', () => {
  const files = emberFiles(components, 'acme-ui');
  const file = (name: string): string => files.get(name) ?? expect.fail(`${name} is not written`);

  it('has a component for each tag, under the same name as in the other frameworks', () => {
    expect(file('index.js')).toBe(
      "export { EcCard } from './components/ec-card.js';\nexport { EcDataTable } from './components/ec-data-table.js';\n",
    );
    expect(file('index.d.ts')).toContain("export declare const EcDataTable: Component<JSX.EcDataTable, 'ec-data-table'>;");
  });

  it('tells the tool of Ember the name of the package', () => {
    expect(file('addon-main.cjs')).toBe('module.exports = { name: "acme-ui" };\n');
  });

  it('has a file for each component, which registers only that one and hands on the attributes and the content', () => {
    const card = file('components/ec-card.js');
    expect(card).toContain("import { defineCustomElement } from '../../html/ec-card.js';");
    expect(card).toContain("'<ec-card ...attributes {{settings this}}>{{yield}}</ec-card>'");
    expect(card).not.toContain('ec-data-table');
  });
});
