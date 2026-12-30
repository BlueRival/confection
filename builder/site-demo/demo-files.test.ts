// Which files of a built library a demo page needs: the elements it names, and every file those load.
import { describe, expect, it } from 'vitest';
import { elementsMadeBy, elementsOf, importsOf, filesNeeded } from './demo-files.ts';

describe('the elements a page names', () => {
  it('lists each tag with the prefix once, in order of name, those in a template included', () => {
    const page = '<cf-tabs label="x"><cf-tabs-panel></cf-tabs-panel></cf-tabs><template><cf-callout></cf-callout></template><cf-tabs>';
    expect(elementsOf(page, 'cf')).toEqual(['cf-callout', 'cf-tabs', 'cf-tabs-panel']);
  });

  it('takes no tag of another prefix, and no class name that starts with the prefix', () => {
    expect(elementsOf('<acme-button></acme-button><div class="cf-stack"></div><cf-card>', 'cf')).toEqual(['cf-card']);
  });
});

describe('the files a script loads', () => {
  it('reads static, bare and dynamic imports of files in the same folder', () => {
    const code = 'import{C as o}from"./p-A.js";import"./p-B.js";const x=()=>import("./p-C.js");export{o};';
    expect(importsOf(code)).toEqual(['p-A.js', 'p-B.js', 'p-C.js']);
  });

  it('reads an import written with spaces and single quotes', () => {
    expect(importsOf("import { a } from './p-D.js';")).toEqual(['p-D.js']);
  });

  it('does not take a sentence of a template for an import', () => {
    expect(importsOf('`The link from "${e.from}" to "${e.to}"`')).toEqual([]);
  });

  it('refuses an import from outside the folder, which a demo could not serve', () => {
    expect(() => importsOf('import"../x.js";')).toThrow('../x.js');
  });

  it('ignores the comment that names a source map', () => {
    expect(
      importsOf('({copyFrom:[1,"copy-from"],copyState:[1537,"copy-state"],start:[1,"Choose from"],colorFormat:[1,"from"],end:[1,"to"]})'),
    ).toEqual([]);
    expect(importsOf('export{};\n//# sourceMappingURL=cf-button.js.map')).toEqual([]);
  });
});

describe('the files a page needs', () => {
  const library: Record<string, string> = {
    'cf-a.js': 'import"./p-1.js";',
    'cf-b.js': 'import"./p-1.js";import"./p-2.js";',
    'p-1.js': 'import"./p-3.js";',
    'p-2.js': 'import("./p-1.js");',
    'p-3.js': '',
    'p-unused.js': '',
  };
  const read = (name: string): string => {
    const code = library[name];
    if (code === undefined) {
      throw new Error(`no file ${name}`);
    }
    return code;
  };

  it('follows every import from the elements, each file once, and leaves the rest out', () => {
    expect(filesNeeded(['cf-a', 'cf-b'], read)).toEqual(['cf-a.js', 'cf-b.js', 'p-1.js', 'p-2.js', 'p-3.js']);
  });

  it('fails on an element that the library does not have', () => {
    expect(() => filesNeeded(['cf-missing'], read)).toThrow('no file cf-missing.js');
  });
});

describe('the elements that a script of the sample app makes', () => {
  it('are the ones its function el makes, on one line or several, each once', () => {
    const code = "el('cf-tabs', { on: { 'cf-close': stop } }, el(\n  'cf-card', { class: 'cf-stack' }), el('cf-card'), el('div'))";
    expect(elementsMadeBy(code, 'cf')).toEqual(['cf-card', 'cf-tabs']);
  });
});
