import { describe, expect, it } from 'vitest';
import { stencilDocsSchema } from '../../boundaries/stencil-docs.ts';
import { solidFiles } from './components.ts';

const BLANK = { filePath: '', docs: '', props: [], slots: [], events: [], methods: [], parts: [], dependencies: [] };
const { components } = stencilDocsSchema.parse({ components: ['ec-card', 'ec-data-table'].map((tag) => ({ ...BLANK, tag })), typeLibrary: {} });

describe('the entry for SolidJS', () => {
  const files = solidFiles(components);

  it('has a component for each tag that registers it on its first use, so a build can leave out the rest', () => {
    expect(files.get('index.js')).toContain("import { defineCustomElement as defineEcDataTable } from '../html/ec-data-table.js';");
    expect(files.get('index.js')).toContain("export const EcDataTable = /* @__PURE__ */ component('ec-data-table', defineEcDataTable);");
  });

  it('gives each component the types of its settings and of its element', () => {
    expect(files.get('index.d.ts')).toContain("export declare const EcCard: Component<JSX.EcCard, 'ec-card'>;");
  });
});
