import { describe, expect, it, vi } from 'vitest';
import type { DiagramData, DiagramLink } from '../../../shared/diagram/diagram-data.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { rendered } from '../../../../spec-support/mount.ts';
import { allInside, inside, textsOf } from '../../../../spec-support/user.ts';
import './sequence-diagram.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './sequence-diagram.samples.ts';

const ASK: DiagramLink = { from: 'a', to: 'b' };
const REPLY: DiagramLink = { from: 'b', to: 'a', line: 'dashed' };
const dataOf = (...links: DiagramLink[]): DiagramData => ({
  nodes: [
    { id: 'a', label: 'Shop' },
    { id: 'b', label: 'Orders', color: 3 },
  ],
  links,
});
type Diagram = HTMLElement & { data: DiagramData };
const diagram = async (data: DiagramData, html = ''): Promise<Diagram> => {
  const host = await mountElement<Diagram>('cf-sequence-diagram', {}, html);
  host.data = data;
  await rendered();
  return host;
};
const levels = (host: HTMLElement): string[] =>
  allInside(host, '[part="connector"]').map(({ style }) => style.getPropertyValue('--cf-connector-level'));

describe('sequence-diagram', () => {
  it('has a line for each participant, in its color', async () => {
    const lines = allInside(await diagram(dataOf()), '[part="lifeline"]');
    expect(lines.map((line) => line.style.getPropertyValue('--_color'))).toEqual(['', 'var(--cf-color-dataviz-categorical-3)']);
  });

  it('gives each message a level below the one before it', async () => {
    expect(levels(await diagram(dataOf(ASK, REPLY)))).toEqual(['88 0 5 0', '44 5 0 0']);
  });

  it('shows a participant as busy from a message to its reply', async () => {
    const host = await diagram(dataOf(ASK, REPLY));
    expect(allInside(host, '[part="busy"]').map(({ style }) => [style.top, style.height])).toEqual([['22px', '44px']]);
  });

  it('draws again with new data', async () => {
    const host = await diagram(dataOf(ASK));
    expect(allInside(host, '[part="busy"]')).toEqual([]);
    host.data = dataOf(ASK, REPLY);
    await rendered();
    expect(levels(host)).toHaveLength(2);
    expect(allInside(host, '[part="busy"]')).toHaveLength(1);
  });

  it('shows what the page gives for a participant in its place', async () => {
    const host = await diagram(dataOf(), '<b slot="b">A card</b>');
    expect(allInside(host, '#b slot[name="b"]')).toHaveLength(1);
    expect(allInside(host, '[part="node"]').map(({ id }) => id)).toEqual(['a']);
  });

  it('says what is wrong in the data, and draws the rest', async () => {
    const said = vi.spyOn(console, 'error').mockImplementation(() => {});
    const { nodes } = dataOf();
    const host = await diagram({ nodes: [...nodes, { label: 'Zone', nodes: [{ id: 'c', label: 'Stock' }] }], links: [{ from: 'a', to: 'z' }] });
    expect(said.mock.calls.map(([text]) => String(text))).toEqual([
      'cf-sequence-diagram: The link from "a" to "z" needs a node with the id "z". The ids are "a", "b", "c".',
      'cf-sequence-diagram: The node "Zone" holds nodes. A sequence diagram has no groups.',
    ]);
    expect(levels(host)).toEqual([]);
    expect(textsOf(host, '[part="node"]')).toHaveLength(3);
    said.mockRestore();
  });

  it('is empty without data', async () => {
    expect(allInside(await mountElement('cf-sequence-diagram', { data: undefined }), '[part="drawing"] > *')).toEqual([]);
  });

  it('is a stop of the Tab key only while it scrolls', async () => {
    const host = await diagram(dataOf());
    const base = inside(host, '[part="base"]');
    expect(base.hasAttribute('tabindex')).toBe(false);
    Object.defineProperty(base, 'scrollWidth', { value: 5000, configurable: true });
    host.setAttribute('label', 'Wide');
    await vi.waitFor(() => expect(base.getAttribute('tabindex')).toBe('0'));
  });
});

checkContract(import.meta.dirname, samples, { slots: ['<id>'] });
