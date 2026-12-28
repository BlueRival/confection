import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mount, ready, rendered } from '../../../../spec-support/mount.ts';
import { inside, textsOf } from '../../../../spec-support/user.ts';
import './section.tsx';
import '../../actions/link/link.tsx';
import { samples } from './section.samples.ts';

const section = (heading: string, content = '', settings = ''): string => `<cf-section heading="${heading}" ${settings}>${content}</cf-section>`;

async function page(html: string): Promise<HTMLElement> {
  const host = await mount(`<div>${html}</div>`);
  await Promise.all([...host.querySelectorAll<HTMLElement>('cf-section, cf-link')].map(ready));
  await rendered();
  return host;
}
const all = (host: Element): HTMLElement[] => [...host.querySelectorAll<HTMLElement>('cf-section')];
const headings = (host: Element): string[] => all(host).flatMap((one) => textsOf(one, '.cf-section__heading'));
const find = (host: Element, id: string): HTMLElement => {
  const found = host.querySelector<HTMLElement>(`#${id}`);
  if (found === null) {
    throw new Error(`No element ${id}`);
  }
  return found;
};

describe('section', () => {
  it('numbers itself at three levels, over the whole page', async () => {
    const host = await page(section('One', section('Two', section('Three') + section('Four')) + section('Five')) + `<div>${section('Six')}</div>`);
    expect(headings(host)).toEqual(['1 One', '1.1 Two', '1.1.1 Three', '1.1.2 Four', '1.2 Five', '2 Six']);
  });

  it('gives each heading the level below the section around it, or the one it is given', async () => {
    const host = await page(section('One', section('Two')) + section('Three', section('Four'), 'heading-level="1"'));
    expect(all(host).map((one) => inside(one, '.cf-section__heading').localName)).toEqual(['h2', 'h3', 'h1', 'h2']);
  });

  it('numbers again when a section is moved, removed or added', async () => {
    const host = await page(section('One', section('Two')) + section('Three', '', 'id="three"'));
    host.prepend(find(host, 'three'));
    await rendered();
    expect(headings(host)).toEqual(['1 Three', '2 One', '2.1 Two']);
    find(host, 'three').remove();
    await rendered();
    expect(headings(host)).toEqual(['1 One', '1.1 Two']);
  });

  it('counts each style by itself, with a word before the number', async () => {
    const letters = 'numbering="letters" number-label="Appendix"';
    const host = await page(section('One') + section('Two', section('Three'), letters) + section('Four', '', letters) + section('Five'));
    expect(headings(host)).toEqual(['1 One', 'Appendix A Two', 'A.1 Three', 'Appendix B Four', '2 Five']);
  });

  it('has no number without numbering, and neither have the sections in it', async () => {
    const host = await page(section('One', section('Two') + section('Three', '', 'numbering="roman"'), 'numbering="none"') + section('Four'));
    expect(headings(host)).toEqual(['One', 'Two', 'I Three', '1 Four']);
  });

  it('counts on from the start it is given', async () => {
    const host = await page(section('One', '', 'start="4"') + section('Two'));
    expect(headings(host)).toEqual(['4 One', '5 Two']);
  });

  it('takes an id from its heading, and keeps one that it has', async () => {
    const host = await page(section('Label values') + section('Label values') + section('Own', '', 'id="mine"') + section('目录 1') + section('?'));
    expect(all(host).map((one) => one.id)).toEqual(['label-values', 'label-values-2', 'mine', '目录-1', 'section']);
  });
});

const link = (text: string, says: string, href = '#costs'): string => `<cf-link href="${href}" section-text="${says}">${text}</cf-link>`;
const textOf = (host: Element): string | null | undefined =>
  host.querySelector('cf-link')?.shadowRoot?.querySelector('[part="section-text"]')?.textContent;

describe('a link to a section', () => {
  it('says the number, the heading, or both', async () => {
    const said: (string | null | undefined)[] = [];
    for (const says of ['number', 'heading', 'both']) {
      const host = await page(link('', says) + section('First') + section('Costs'));
      said.push(textOf(host));
    }
    expect(said).toEqual(['2', 'Costs', '2 Costs']);
  });

  it('shows the new number after its own text when the section moves', async () => {
    const host = await page(link('section', 'number') + section('First') + section('Costs'));
    expect(textOf(host)).toBe(' 2');
    host.prepend(find(host, 'costs'));
    await rendered();
    expect(textOf(host)).toBe(' 1');
  });

  it('says nothing about an address that names no section, and nothing without the setting', async () => {
    expect(textOf(await page(link('Costs', 'number', '/costs') + section('Costs')))).toBeUndefined();
    expect(textOf(await page(link('Costs', 'number', '#other') + section('Costs')))).toBeUndefined();
    expect(textOf(await page(`<cf-link href="#costs">Costs</cf-link>${section('Costs')}`))).toBeUndefined();
  });
});

// Only the section of the sample itself is rendered there; the tests above show the levels.
checkContract(import.meta.dirname, samples, { classes: ['cf-section--depth-2', 'cf-section--depth-3'] });
