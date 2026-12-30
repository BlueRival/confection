import { describe, expect, it, vi } from 'vitest';
import type { DiagramData, DiagramLink, DiagramNode } from '../../../shared/diagram/diagram-data.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { rendered } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import { allInside, inside } from '../../../../spec-support/user.ts';
import './diagram-canvas.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './diagram-canvas.samples.ts';

const nodes = (...ids: string[]): DiagramNode[] => ids.map((id) => ({ id, label: id }));
const links = (...ways: string[]): DiagramLink[] => ways.map((way) => ({ from: way.charAt(0), to: way.charAt(1) }));
const group = (id: string, ...inner: string[]): DiagramNode => ({ id, label: id, nodes: nodes(...inner) });
type Canvas = HTMLElement & { data: DiagramData };
const canvas = async (data: DiagramData, settings: Readonly<Record<string, SettingValue>> = {}, html = ''): Promise<Canvas> => {
  const host = await mountElement<Canvas>('cf-diagram-canvas', settings, html);
  host.data = data;
  await rendered();
  return host;
};
const styleOf = (host: HTMLElement, selector: string, name: string): string => inside(host, selector).style.getPropertyValue(name);
const places = (host: HTMLElement, ...ids: string[]): string[] => ids.map((id) => styleOf(host, `#${id}`, '--cf-place'));

describe('diagram-canvas', () => {
  it('places each node after the one that leads to it, across or down', async () => {
    const data = { nodes: nodes('a', 'b', 'c'), links: links('ab', 'ac') };
    expect(places(await canvas(data), 'a', 'b', 'c')).toEqual(['1 / 1 / 3 / auto', '1 / 2 / 2 / auto', '2 / 2 / 3 / auto']);
    const down = await canvas(data, { direction: 'down', align: 'start' });
    expect(places(down, 'a', 'b', 'c')).toEqual(['1 / 1 / auto / 2', '2 / 1 / auto / 2', '2 / 2 / auto / 3']);
  });

  it('places what lies in a group in the group, and the group by the links of its content', async () => {
    const host = await canvas({ nodes: [group('x', 'a', 'b'), group('y', 'c')], links: links('ab', 'bc') });
    expect(places(host, 'x', 'y')).toEqual(['1 / 1 / 2 / auto', '1 / 2 / 2 / auto']);
    expect(places(host, 'a', 'b', 'c')).toEqual(['1 / 1 / 2 / auto', '1 / 2 / 2 / auto', '1 / 1 / 2 / auto']);
    expect(allInside(host, '#y > #c')).toHaveLength(1);
  });

  it('gives all lanes the same columns', async () => {
    const host = await canvas({ nodes: [group('x', 'a', 'c'), group('y', 'b')], links: links('ab', 'bc') }, { lanes: true });
    expect(places(host, 'a', 'b', 'c')).toEqual(['1 / 1 / 2 / auto', '1 / 2 / 2 / auto', '1 / 3 / 2 / auto']);
    expect(styleOf(host, '[part="drawing"]', '--_columns')).toBe('3');
  });

  it('puts a node at its row and its column where the data has them', async () => {
    const host = await canvas({
      nodes: [
        { id: 'a', label: 'A', row: 2, column: 3 },
        { id: 'b', label: 'B', column: 1 },
      ],
    });
    expect(places(host, 'a', 'b')).toEqual(['2 / 3', 'auto / 1']);
  });

  it('lets a link that leads on leave at the end, and one that leads back pick its sides', async () => {
    const host = await canvas({ nodes: nodes('a', 'b'), links: links('ab', 'ba') });
    const sides = allInside(host, '[part="connector"]').map(({ style }) => style.getPropertyValue('--cf-connector-sides'));
    expect(sides).toEqual(['end start', '']);
  });

  it('draws again with new data', async () => {
    const host = await canvas({ nodes: nodes('a', 'b') });
    expect(places(host, 'b')).toEqual(['2 / 1 / 3 / auto']);
    host.data = { nodes: nodes('a', 'b', 'c'), links: links('ab', 'bc') };
    await rendered();
    expect(places(host, 'b', 'c')).toEqual(['1 / 2 / 2 / auto', '1 / 3 / 2 / auto']);
  });

  it('shows what the page gives for a node in its place', async () => {
    const host = await canvas({ nodes: nodes('a', 'b'), links: links('ab') }, {}, '<b slot="b">A card</b>');
    expect(allInside(host, '[part="node"]').map(({ id }) => id)).toEqual(['a']);
    expect(inside(host, '#b').getAttribute('aria-label')).toBe('b');
    expect(allInside(host, '#b slot[name="b"]')).toHaveLength(1);
  });

  it('is empty without data', async () => {
    expect(allInside(await mountElement('cf-diagram-canvas', { data: undefined }), '[part="drawing"] > *')).toEqual([]);
  });

  it('says once what is wrong in the data, and draws the rest', async () => {
    const said = vi.spyOn(console, 'error').mockImplementation(() => {});
    const host = await canvas({ nodes: nodes('a', 'b'), links: links('ab', 'az') });
    host.setAttribute('label', 'Again');
    await rendered();
    expect(said.mock.calls.map(([text]) => String(text))).toEqual([
      'cf-diagram-canvas: The link from "a" to "z" needs a node with the id "z". The ids are "a", "b".',
    ]);
    expect(allInside(host, '[part="connector"]')).toHaveLength(1);
    said.mockRestore();
  });

  it('is a stop of the Tab key only while it scrolls', async () => {
    const host = await canvas({ nodes: nodes('a') });
    const base = inside(host, '[part="base"]');
    expect(base.hasAttribute('tabindex')).toBe(false);
    Object.defineProperty(base, 'scrollWidth', { value: 5000, configurable: true });
    host.setAttribute('label', 'Wide');
    await vi.waitFor(() => expect(base.getAttribute('tabindex')).toBe('0'));
  });
});

// The setting align shows in a diagram that branches, so the organization comes first.
checkContract(import.meta.dirname, [...samples.slice(1), ...samples.slice(0, 1)], { slots: ['<id>'] });
