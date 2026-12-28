import { describe, expect, it, vi } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { allInside, inside } from '../../../../spec-support/user.ts';
import './sequence-diagram.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './sequence-diagram.samples.ts';

const PEOPLE = '<i id="a"></i><i id="b" color="3"></i>';
const message = (from: string, to: string, more = ''): string => `<cf-connector from="${from}" to="${to}" ${more}></cf-connector>`;
const diagram = (content: string): Promise<HTMLElement> => mount(`<cf-sequence-diagram>${content}</cf-sequence-diagram>`);
const levels = (host: HTMLElement): string[] =>
  [...host.querySelectorAll<HTMLElement>('cf-connector')].map((one) => one.style.getPropertyValue('--cf-connector-level'));

describe('sequence-diagram', () => {
  it('has a line for each participant, in its color', async () => {
    const lines = allInside(await diagram(PEOPLE), '[part="lifeline"]');
    expect(lines.map((line) => line.style.getPropertyValue('--_color'))).toEqual(['', 'var(--cf-color-dataviz-categorical-3)']);
  });

  it('gives each message a level below the one before it', async () => {
    const host = await diagram(PEOPLE + message('a', 'b') + message('b', 'a', 'line="dashed"'));
    expect(levels(host)).toEqual(['88 0 5 0', '44 5 0 0']);
  });

  it('shows a participant as busy from a message to its reply', async () => {
    const host = await diagram(PEOPLE + message('a', 'b') + message('b', 'a', 'line="dashed"'));
    expect(allInside(host, '[part="busy"]').map(({ style }) => [style.top, style.height])).toEqual([['22px', '44px']]);
  });

  it('gives no level to a message to nobody', async () => {
    expect(levels(await diagram(PEOPLE + message('a', 'nobody')))).toEqual(['']);
  });

  it('draws again when a message is added or changes', async () => {
    const host = await diagram(PEOPLE + message('a', 'b'));
    host.insertAdjacentHTML('beforeend', message('b', 'a'));
    await vi.waitFor(() => expect(levels(host)).toHaveLength(2));
    expect(allInside(host, '[part="busy"]')).toEqual([]);
    host.lastElementChild?.setAttribute('line', 'dashed');
    await vi.waitFor(() => expect(allInside(host, '[part="busy"]')).toHaveLength(1));
  });

  it('is a stop of the Tab key only while it scrolls', async () => {
    const host = await diagram(PEOPLE);
    const base = inside(host, '[part="base"]');
    expect(base.hasAttribute('tabindex')).toBe(false);
    Object.defineProperty(base, 'scrollWidth', { value: 5000, configurable: true });
    host.setAttribute('label', 'Wide');
    await vi.waitFor(() => expect(base.getAttribute('tabindex')).toBe('0'));
  });
});

checkContract(import.meta.dirname, samples);
