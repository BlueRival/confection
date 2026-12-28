import { describe, expect, it, vi } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { inside } from '../../../../spec-support/user.ts';
import './diagram-canvas.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './diagram-canvas.samples.ts';

const node = (id: string): string => `<i id="${id}"></i>`;
const link = (from: string, to: string, more = ''): string => `<cf-connector from="${from}" to="${to}" ${more}></cf-connector>`;
const canvas = (content: string, settings = ''): Promise<HTMLElement> => mount(`<cf-diagram-canvas ${settings}>${content}</cf-diagram-canvas>`);
const styleOf = (id: string, name: string): string => document.getElementById(id)?.style.getPropertyValue(name) ?? '';
const places = (...ids: string[]): string[] => ids.map((id) => styleOf(id, '--cf-place'));
const group = (id: string, content: string): string => `<cf-diagram-group id="${id}">${content}</cf-diagram-group>`;
const lane = (content: string): string => `<cf-diagram-group>${content}</cf-diagram-group>`;

describe('diagram-canvas', () => {
  it('places each node after the one that leads to it, across or down', async () => {
    const content = node('a') + node('b') + node('c') + link('a', 'b') + link('a', 'c');
    await canvas(content);
    expect(places('a', 'b', 'c')).toEqual(['1 / 1 / 3 / auto', '1 / 2 / 2 / auto', '2 / 2 / 3 / auto']);
    await canvas(content, 'direction="down" align="start"');
    expect(places('a', 'b', 'c')).toEqual(['1 / 1 / auto / 2', '2 / 1 / auto / 2', '2 / 2 / auto / 3']);
  });

  it('places what lies in a group in the group, and the group by the connectors of its content', async () => {
    await canvas(group('one', node('a') + node('b')) + group('two', node('c')) + link('a', 'b') + link('b', 'c'));
    expect(places('one', 'two')).toEqual(['1 / 1 / 2 / auto', '1 / 2 / 2 / auto']);
    expect(places('a', 'b', 'c')).toEqual(['1 / 1 / 2 / auto', '1 / 2 / 2 / auto', '1 / 1 / 2 / auto']);
  });

  it('gives all lanes the same columns', async () => {
    const host = await canvas(lane(node('a') + node('c')) + lane(node('b')) + link('a', 'b') + link('b', 'c'), 'lanes');
    expect(places('a', 'b', 'c')).toEqual(['1 / 1 / 2 / auto', '1 / 2 / 2 / auto', '1 / 3 / 2 / auto']);
    expect(host.style.getPropertyValue('--_columns')).toBe('3');
  });

  it('lets a connector that leads on leave at the end, and one that leads back pick its sides', async () => {
    await canvas(node('a') + node('b') + link('a', 'b', 'id="on"') + link('b', 'a', 'id="back"'));
    expect(styleOf('on', '--cf-connector-sides')).toBe('end start');
    expect(styleOf('back', '--cf-connector-sides')).toBe('');
  });

  it('places everything again when a connector changes or a node is added', async () => {
    const host = await canvas(node('a') + node('b') + link('a', 'nothing', 'id="way"'));
    expect(places('b')).toEqual(['2 / 1 / 3 / auto']);
    document.getElementById('way')?.setAttribute('to', 'b');
    await vi.waitFor(() => expect(places('b')).toEqual(['1 / 2 / 2 / auto']));
    host.insertAdjacentHTML('beforeend', node('c') + link('b', 'c'));
    await vi.waitFor(() => expect(places('c')).toEqual(['1 / 3 / 2 / auto']));
  });

  it('is a stop of the Tab key only while it scrolls', async () => {
    const host = await canvas(node('a'));
    const base = inside(host, '[part="base"]');
    expect(base.hasAttribute('tabindex')).toBe(false);
    Object.defineProperty(base, 'scrollWidth', { value: 5000, configurable: true });
    host.setAttribute('label', 'Wide');
    await vi.waitFor(() => expect(base.getAttribute('tabindex')).toBe('0'));
  });
});

// The setting align shows in a diagram that branches, so the organization comes first.
checkContract(import.meta.dirname, [...samples.slice(1), ...samples.slice(0, 1)], {});
