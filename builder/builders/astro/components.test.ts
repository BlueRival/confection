import { describe, expect, it } from 'vitest';
import { stencilDocsSchema } from '../../boundaries/stencil-docs.ts';
import { astroFiles } from './components.ts';

const setting = (name: string, attr?: string) => ({
  name,
  attr,
  type: 'string',
  docs: '',
  values: [],
  complexType: { original: 'string', references: {} },
});
const slot = (name: string) => ({ name, docs: '' });
const BLANK = { filePath: '', docs: '', events: [], methods: [], parts: [], dependencies: [] };
const { components } = stencilDocsSchema.parse({
  components: [
    { ...BLANK, tag: 'ec-card', props: [setting('headingLevel', 'heading-level'), setting('metaLinks')], slots: [slot(''), slot('footer')] },
    { ...BLANK, tag: 'ec-divider', props: [], slots: [] },
  ],
  typeLibrary: {},
});

describe('the entry for Astro', () => {
  const files = astroFiles(components);
  const file = (name: string): string => files.get(name) ?? expect.fail(`${name} is not written`);

  it('has a component for each tag, under the same name as in the other frameworks', () => {
    expect([...files.keys()].filter((name) => name.endsWith('.astro'))).toEqual(['components/EcCard.astro', 'components/EcDivider.astro']);
    expect(file('components/index.js')).toContain("export { default as EcCard } from './EcCard.astro';");
    expect(file('components/index.d.ts')).toContain('export declare const EcCard: Component<JSX.EcCard>;');
  });

  it('gives a component the attribute of each setting, also of one that holds only data', () => {
    expect(file('components/EcCard.astro')).toContain('{"headingLevel":"heading-level","metaLinks":"meta-links"}');
  });

  it('hands on the content and each named slot, and registers only this component', () => {
    const card = file('components/EcCard.astro');
    expect(card).toContain('<slot />{Astro.slots.has(\'footer\') && <astro-slot-content name="footer"><slot name="footer" />');
    expect(card).toContain("import { defineCustomElement } from '../../html/ec-card.js';");
    expect(file('components/EcDivider.astro')).not.toContain('Astro.slots.has');
  });
});
