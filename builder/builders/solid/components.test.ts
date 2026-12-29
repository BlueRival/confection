import { describe, expect, it } from 'vitest';
import { stencilDocsSchema } from '../../boundaries/stencil-docs.ts';
import { solid1Files, solidFiles } from './components.ts';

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

  // SolidJS 2 has no createDynamic and no solid-js/web: the element of a fixed tag comes from dynamic() of @solidjs/web.
  it('draws the tag with what SolidJS 2 has, and names nothing that only SolidJS 1 has', () => {
    expect(files.get('index.js')).toContain("import { dynamic } from '@solidjs/web';");
    expect(files.get('index.js')).toContain('dynamic(() => tag, { static: true })');
    expect([...files.values()].join('')).not.toMatch(/solid-js\/web|createDynamic/u);
  });

  it('takes the types of an element from @solidjs/web, where SolidJS 2 has them', () => {
    expect(files.get('index.d.ts')).toContain("import type { JSX as Solid } from '@solidjs/web';");
    expect(files.get('index.d.ts')).toContain("import type { Component as ComponentOf } from 'solid-js';");
  });
});

describe('the entry for SolidJS 1', () => {
  const files = solid1Files(components);

  it('has the same components, drawn with what SolidJS 1 has', () => {
    expect(files.get('index.js')).toContain("import { createDynamic } from 'solid-js/web';");
    expect(files.get('index.js')).toContain("export const EcDataTable = /* @__PURE__ */ component('ec-data-table', defineEcDataTable);");
    expect(files.get('index.js')).not.toContain('@solidjs/web');
  });

  it('runs the one file that both entries share, from the folder of the entry for SolidJS 2', () => {
    expect(files.get('index.js')).toContain("import { inSolid1 } from '../solid/runtime.js';");
  });

  it('gives each component the types of its settings and of its element, from solid-js alone', () => {
    expect(files.get('index.d.ts')).toContain("import type { Component as ComponentOf, JSX as Solid } from 'solid-js';");
    expect(files.get('index.d.ts')).toContain("export declare const EcCard: Component<JSX.EcCard, 'ec-card'>;");
  });
});
